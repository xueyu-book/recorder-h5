# Vue Mobile Template

Vue 2 移动端脚手架模板，支持普通打包和单文件内联打包两种模式。

## 特性

- 🚀 **Vue 2.7** - Vue 2 最新版本，支持 Composition API
- 📦 **Vant 2** - 轻量、可靠的移动端组件库
- 🛠 **Vue CLI 5** - 最新的构建工具链
- 📱 **rem 适配** - 基于 750px 设计稿，使用 postcss-pxtorem 自动转换
- 🎨 **Less** - CSS 预处理器
- 📄 **双打包模式** - 支持普通打包和单文件内联打包

## 环境要求

- **Node.js**: `>= 18.18.0`（推荐使用 v18 或 v20）
- **包管理器**: yarn 或 npm

### 使用 nvm 管理 Node 版本

如果你安装了 [nvm](https://github.com/nvm-sh/nvm)，可以使用以下命令切换 Node 版本：

```bash
# 查看已安装的 Node 版本
nvm ls

# 切换到 Node v18（推荐）
nvm use v18.18.0

# 或者切换到 Node v20
nvm use v20.15.1

# 设置默认版本
nvm alias default v18.18.0
```

## 目录结构

```
├── build/                  # 构建脚本
│   └── inline-build.js     # 单文件内联打包脚本
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 资源文件
│   ├── common/            # 公共配置
│   ├── components/        # 公共组件
│   ├── directives/        # 自定义指令
│   ├── filters/           # 过滤器
│   ├── layout/            # 布局组件
│   ├── mixins/            # 混入
│   ├── pages/             # 页面组件
│   ├── plugins/           # 插件
│   ├── router/            # 路由配置
│   ├── services/          # API 接口服务
│   ├── store/             # Vuex 状态管理
│   ├── utils/             # 工具函数
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── .env                   # 环境变量
├── .env.inline            # 单文件打包环境变量
└── vue.config.js          # Vue CLI 配置
```

## 快速开始

### 安装依赖

```bash
# 切换到正确的 Node 版本
nvm use v18.18.0

# 安装依赖
yarn install
```

### 开发模式

```bash
yarn serve
```

### 打包

**普通打包：**
```bash
yarn build
```

**单文件内联打包（两种模式）：**

```bash
# 标准模式：保留静态资源（favicon、manifest、robots）
yarn build:inline

# 纯单文件模式：只保留 index.html
yarn build:inline:single
```

单文件打包会将所有资源（JS、CSS、图片等）内联到 HTML 文件中：

| 命令 | 输出文件 | 适用场景 |
|------|----------|----------|
| `yarn build:inline` | index.html + favicon.ico + manifest.json + robots.txt | 需要 PWA 功能、SEO 优化 |
| `yarn build:inline:single` | 仅 index.html | 纯单文件部署、离线应用 |

## 环境配置

- `.env` - 基础环境变量
- `.env.inline` - 单文件打包模式配置

## 技术栈

| 依赖 | 版本 | 说明 |
|------|------|------|
| Vue | ^2.7.16 | 渐进式 JavaScript 框架 |
| Vue Router | ^3.6.5 | 路由管理 |
| Vuex | ^3.6.2 | 状态管理 |
| Vant | ^2.12.54 | 移动端 UI 组件库 |
| Axios | ^1.6.8 | HTTP 请求库 |
| dayjs | ^1.11.10 | 日期处理 |
| Vue CLI | ^5.0.8 | 构建工具 |

## 网络请求

项目采用**三层架构**进行API管理，职责分离清晰：

```
┌─────────────────┐
│   Vue 组件       │  调用 services 方法
└────────┬────────┘
         │
┌────────▼────────┐
│   services/     │  定义 API 接口
└────────┬────────┘
         │
┌────────▼────────┐
│ utils/request   │  axios 封装
└─────────────────┘
```

### 目录结构

```
src/
├── utils/
│   └── request.js        # axios 底层封装
├── services/
│   ├── index.js          # 统一导出
│   ├── common.js         # 公共 API
│   └── home/
│       └── index.js      # 首页相关 API
└── pages/
    └── home/
        └── index.vue     # 调用 services
```

### 使用方式

**1. 在 services 中定义 API：**

```javascript
// src/services/home/index.js
import { getRequest } from '@/utils/request';

const request = getRequest();

export function getBanners() {
  return request.get('/api/banners');
}

export function getRecommendList(params) {
  return request.get('/api/recommend', params);
}
```

**2. 在 Vue 组件中调用：**

```javascript
// src/pages/home/index.vue
import { getBanners, getRecommendList } from '@/services/home';

export default {
  methods: {
    async loadData() {
      try {
        const banners = await getBanners();
        const recommend = await getRecommendList({ page: 1 });
        console.log(banners, recommend);
      } catch (error) {
        this.$toast.fail(error.message);
      }
    },
  },
};
```

### 底层封装（utils/request.js）

| 方法 | 说明 |
|------|------|
| `get(url, params, config)` | GET 请求 |
| `post(url, data, config)` | POST 请求 |
| `put(url, data, config)` | PUT 请求 |
| `delete(url, params, config)` | DELETE 请求 |
| `cancel(token)` | 取消请求 |

### 配置说明

| 配置项 | 环境变量 | 说明 |
|--------|----------|------|
| baseURL | `VUE_APP_BASE_URL` | API 基础地址 |

### 直接访问完整 URL

```javascript
// 使用 baseURL
request.get('/users'); // → VUE_APP_BASE_URL/users

// 直接访问完整 URL
request.get('https://api.example.com/users');
```

### 高级用法

```javascript
// 创建自定义实例
import { createRequest } from '@/utils/request';

const customRequest = createRequest({
  baseURL: 'https://custom-api.example.com',
  timeout: 5000,
});

customRequest.get('/data');
```

## CSS 适配规范

本项目基于 **750px 设计稿** 进行开发，使用 `postcss-pxtorem` 自动将 px 转换为 rem。

### 设计稿规范

| 项目 | 值 |
|------|-----|
| 设计稿宽度 | 750px |
| rootValue | 75（750 ÷ 10） |
| 最小转换值 | 2px（小于此值不转换） |

### 使用方式

开发时直接按照设计稿标注的像素值编写 CSS：

```css
/* 设计稿标注: 100px */
.box {
  width: 100px;   /* 编译后: 1.333rem (100 ÷ 75) */
  height: 50px;   /* 编译后: 0.667rem (50 ÷ 75) */
  font-size: 28px; /* 编译后: 0.373rem (28 ÷ 75) */
}
```

### 不转换的场景

以下 CSS 属性**不会**被转换为 rem：

- `border` 相关属性（border、border-width、border-radius 等）
- Vant 组件样式（选择器包含 `van-` 前缀）
- 小于 2px 的值

### 配置文件

相关配置在 `postcss.config.js`：

```js
'postcss-pxtorem': {
  rootValue: 75,          // 750px 设计稿
  propList: ['*', '!border*'],
  minPixelValue: 2,
  selectorBlackList: ['van-'],
}
```

## 路由配置规范

### 路由懒加载

本项目支持**双打包模式**（普通打包 + 单文件内联打包），因此路由配置有特殊要求：

#### ⚠️ 重要说明

| 打包模式 | 路由懒加载 | 说明 |
|----------|------------|------|
| 普通打包 (`yarn build`) | ✅ 支持 | 生成多个 chunk，按需加载 |
| 单文件打包 (`yarn build:inline`) | ❌ 不支持 | 动态 `import()` 在内联模式下可能失效 |

#### 推荐做法

**当前项目需要支持双模式，请使用同步导入：**

```javascript
// ✅ 推荐：同步导入（兼容双模式）
import Home from '@/pages/home/index';
import Error404 from '@/pages/Error/404';

const router = new Router({
  routes: [
    {
      path: '/home',
      component: Home,
    },
    {
      path: '/404',
      component: Error404,
    },
  ],
});
```

**如果只需要普通打包模式，可以使用懒加载：**

```javascript
// ⚠️ 仅适用于普通打包模式
const Home = () => import('@/pages/home/index');
const Error404 = () => import('@/pages/Error/404');
```

#### 总结

- 需要支持 `yarn build:inline` → **使用同步导入**
- 只需要 `yarn build` → 可以使用懒加载优化首屏加载

## 常见问题

### Node 版本不兼容

如果遇到类似 `The engine "node" is incompatible` 的错误，说明 Node 版本过低。Vue CLI 5 需要 Node 12+，但本项目推荐使用 Node 18+。

```bash
# 切换到 Node 18
nvm use v18.18.0

# 重新安装依赖
rm -rf node_modules yarn.lock
yarn install
```

### ESLint 报错

运行 `yarn lint` 检查代码风格，自动修复可修复的问题：

```bash
yarn lint
```

## License

MIT
