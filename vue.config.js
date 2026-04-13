/* eslint-disable import/no-dynamic-require */
const CompressionPlugin = require('compression-webpack-plugin');

const API_REQUEST_PREFIX = '/api';

// API 代理目标配置（根据实际情况修改）
const apiProxyTargetMap = {
  dev: 'http://localhost:3000',
  test: 'http://test.example.com',
  prod: 'https://api.example.com',
};

// 图片上传接口代理目标
const PHOTO_UPLOAD_PROXY_TARGET = 'https://v3.ysdpho.com';

// 解析命令行参数
let apiTarget;
process.argv.forEach((value) => {
  const match = value.match(/^--mode=(.+)$/);
  if (match) {
    [, apiTarget] = match;
  }
});

const API_PROXY_TARGET = apiProxyTargetMap[apiTarget || 'dev'];

// 是否为单文件打包模式
const IS_INLINE_MODE = process.env.VUE_APP_INLINE_MODE === 'true';

module.exports = {
  publicPath: './',

  // 生产环境禁用 no-console 规则
  lintOnSave: process.env.NODE_ENV === 'production' ? 'warning' : 'default',

  devServer: {
    host: '0.0.0.0',
    port: process.env.VUE_APP_DEV_SERVER_PORT || 8080,
    https: true, // 开启 HTTPS，解决手机 Safari 录音需要 HTTPS 的问题
    proxy: {
      [API_REQUEST_PREFIX]: {
        target: API_PROXY_TARGET,
        changeOrigin: true,
        pathRewrite: {
          [`^${API_REQUEST_PREFIX}`]: '',
        },
      },
      // 图片上传接口代理（解决跨域问题）
      '/photo-api': {
        target: PHOTO_UPLOAD_PROXY_TARGET,
        changeOrigin: true,
        secure: true,
        pathRewrite: {
          '^/photo-api': '',
        },
      },
    },
  },

  configureWebpack: () => {
    const plugins = [
      new CompressionPlugin(),
    ];

    const result = {
      plugins,
    };

    // 单文件模式下禁用代码分割
    if (IS_INLINE_MODE) {
      result.optimization = {
        splitChunks: false,
      };
    }

    return result;
  },

  chainWebpack: (config) => {
    // 单文件模式配置
    if (IS_INLINE_MODE) {
      // 禁用代码分割
      config.optimization.splitChunks(false);

      // 图片不特殊处理，保持默认行为（输出到 img/ 目录）
      // 后续由 inline-build.js 处理内联
    }
  },

  pwa: {
    name: '留声明信片',
    themeColor: '#667eea',
  },
};
