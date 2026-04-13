#!/usr/bin/env node

/**
 * 将打包后的资源内联到HTML文件中
 * 用法:
 *   node build/inline-build.js              # 保留 index.html + 静态资源
 *   node build/inline-build.js --clean-all  # 只保留 index.html
 */

const fs = require('fs');
const path = require('path');

const distPath = path.resolve(__dirname, '../dist');
const indexPath = path.join(distPath, 'index.html');

// 检查是否需要清理所有文件（只保留 index.html）
const cleanAll = process.argv.includes('--clean-all');

console.log('开始内联资源到 HTML...');

/**
 * 将图片文件转换为 base64 data URL
 */
function imageToBase64(imagePath) {
  const fullPath = path.join(distPath, imagePath);

  // 检查文件是否存在且是文件（不是目录）
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const stats = fs.statSync(fullPath);
  if (!stats.isFile()) {
    return null;
  }

  const ext = path.extname(imagePath).toLowerCase();
  const mimeTypes = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
  };

  const mimeType = mimeTypes[ext] || 'application/octet-stream';
  const fileData = fs.readFileSync(fullPath);
  const base64 = fileData.toString('base64');

  return `data:${mimeType};base64,${base64}`;
}

/**
 * 内联 CSS 中的图片引用
 */
function inlineCssImages(cssContent) {
  // 匹配 url(./img/xxx.png)、url(img/xxx.png)、url(../img/xxx.png) 等格式
  const urlRegex = /url\((['"]?)((?:\.\.\/)*(?:\.\/)?img\/[^'")\s]+)\1\)/g;

  return cssContent.replace(urlRegex, (match, quote, imgUrl) => {
    const normalizedPath = imgUrl.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
    const base64 = imageToBase64(normalizedPath);
    if (base64) {
      console.log(`内联图片: ${imgUrl} -> base64`);
      return `url(${base64})`;
    }
    return match;
  });
}

/**
 * 内联 JS 中的图片引用
 */
function inlineJsImages(jsContent) {
  // 匹配 "img/xxx.png" 或 'img/xxx.png' 格式的字符串
  // 同时处理 webpack 的 n.p+"img/xxx.png" 格式
  // 替换成直接使用 base64，不要拼接 n.p

  // 1. 处理 n.p+"img/xxx.png" 或 n.p+'img/xxx.png' 格式（webpack 的 publicPath 拼接）
  const webpackImgRegex = /n\.p\+(["'])(img\/[^"']+\.(png|jpg|jpeg|gif|webp|svg))\1/g;
  jsContent = jsContent.replace(webpackImgRegex, (match, quote, imgPath) => {
    const base64 = imageToBase64(imgPath);
    if (base64) {
      console.log(`内联图片 (webpack): ${imgPath} -> base64`);
      return `"${base64}"`;
    }
    return match;
  });

  // 2. 处理普通 "img/xxx.png" 格式
  const imgRegex = /(["'])(img\/[^"']+\.(png|jpg|jpeg|gif|webp|svg))\1/g;
  jsContent = jsContent.replace(imgRegex, (match, quote, imgPath) => {
    const base64 = imageToBase64(imgPath);
    if (base64) {
      console.log(`内联图片: ${imgPath} -> base64`);
      return `"${base64}"`;
    }
    return match;
  });

  return jsContent;
}

// 读取 index.html
let html = fs.readFileSync(indexPath, 'utf-8');

// 内联 CSS（支持有引号和无引号的属性，包括 preload/prefetch）
const cssLinkRegex = /<link[^>]*href=(["']?)([^"'\s>]+\.css)\1[^>]*>/g;
html = html.replace(cssLinkRegex, (match, quote, cssPath) => {
  const fullPath = path.join(distPath, cssPath);
  if (fs.existsSync(fullPath)) {
    let cssContent = fs.readFileSync(fullPath, 'utf-8');
    cssContent = inlineCssImages(cssContent);
    console.log(`内联 CSS: ${cssPath}`);
    return `<style>${cssContent}</style>`;
  }
  return match;
});

// 内联 JS - 处理 type="module" 的脚本
const moduleScriptRegex = /<script[^>]*src=(["']?)([^"'\s>]+\.js)\1[^>]*type=(["']?)module\3[^>]*>\s*<\/script>/g;
html = html.replace(moduleScriptRegex, (match, quote, jsPath) => {
  const fullPath = path.join(distPath, jsPath);
  if (fs.existsSync(fullPath)) {
    let jsContent = fs.readFileSync(fullPath, 'utf-8');
    jsContent = inlineJsImages(jsContent);
    console.log(`内联 JS (module): ${jsPath}`);
    return `<script type="module">${jsContent}</script>`;
  }
  return match;
});

// 内联 JS - 处理 nomodule 的脚本
const nomoduleScriptRegex = /<script[^>]*src=(["']?)([^"'\s>]+\.js)\1[^>]*nomodule[^>]*>\s*<\/script>/g;
html = html.replace(nomoduleScriptRegex, (match, quote, jsPath) => {
  const fullPath = path.join(distPath, jsPath);
  if (fs.existsSync(fullPath)) {
    let jsContent = fs.readFileSync(fullPath, 'utf-8');
    jsContent = inlineJsImages(jsContent);
    console.log(`内联 JS (nomodule): ${jsPath}`);
    return `<script nomodule>${jsContent}</script>`;
  }
  return match;
});

// 内联普通 JS 脚本
const scriptRegex = /<script[^>]*src=(["']?)([^"'\s>]+\.js)\1[^>]*>\s*<\/script>/g;
html = html.replace(scriptRegex, (match, quote, jsPath) => {
  const fullPath = path.join(distPath, jsPath);
  if (fs.existsSync(fullPath)) {
    let jsContent = fs.readFileSync(fullPath, 'utf-8');
    jsContent = inlineJsImages(jsContent);
    console.log(`内联 JS: ${jsPath}`);
    return `<script>${jsContent}</script>`;
  }
  return match;
});

// 移除 preload/prefetch link 标签
html = html.replace(/<link[^>]*rel=(["']?)(?:prefetch|preload|modulepreload)\1[^>]*>/g, '');

// 写回 index.html
fs.writeFileSync(indexPath, html);

console.log('资源内联完成！');

/**
 * 递归删除文件夹
 */
function deleteFolderRecursive(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.readdirSync(dirPath).forEach((file) => {
      const curPath = path.join(dirPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        deleteFolderRecursive(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(dirPath);
  }
}

/**
 * 清理 dist 目录
 */
function cleanDistFolder(cleanAllFiles) {
  const keepFilesOnlyIndex = ['index.html'];
  const keepFilesWithAssets = ['index.html', 'favicon.ico', 'manifest.json', 'robots.txt'];
  const keepFiles = cleanAllFiles ? keepFilesOnlyIndex : keepFilesWithAssets;

  fs.readdirSync(distPath).forEach((file) => {
    if (!keepFiles.includes(file)) {
      const curPath = path.join(distPath, file);
      try {
        if (fs.lstatSync(curPath).isDirectory()) {
          deleteFolderRecursive(curPath);
          console.log(`删除目录: ${file}`);
        } else {
          fs.unlinkSync(curPath);
          console.log(`删除文件: ${file}`);
        }
      } catch (err) {
        console.log(`删除 ${file} 失败: ${err.message}`);
      }
    }
  });
}

// 清理 dist 目录
cleanDistFolder(cleanAll);

// 显示最终结果
console.log('');
console.log('✅ 单文件打包完成！');
console.log(`📄 输出文件: ${indexPath}`);

if (cleanAll) {
  console.log('📋 模式: 纯单文件（仅 index.html）');
} else {
  console.log('📋 模式: 标准模式（保留静态资源）');
}

const stats = fs.statSync(indexPath);
const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
console.log(`📦 HTML 大小: ${fileSizeInMB} MB`);
