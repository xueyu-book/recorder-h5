import Vue from 'vue';
import Router from 'vue-router';

// 同步导入页面组件（单文件模式不需要懒加载）
import Error500 from '@/pages/Error/500';
import Error403 from '@/pages/Error/403';
import Error404 from '@/pages/Error/404';
import Home from '@/pages/home/index';
import Print from '@/pages/print/index';

Vue.use(Router);

const router = new Router({
  mode: 'hash',
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      path: '/home',
      name: 'Home',
      component: Home,
      meta: {
        title: '留声明信片',
      },
    },
    {
      path: '/print',
      name: 'Print',
      component: Print,
      meta: {
        title: '留声明信片',
      },
    },
    {
      path: '/500',
      name: 'Error500',
      component: Error500,
      meta: {
        title: '服务器错误',
      },
    },
    {
      path: '/403',
      name: 'Error403',
      component: Error403,
      meta: {
        title: '无权限',
      },
    },
    {
      path: '/404',
      name: 'Error404',
      component: Error404,
      meta: {
        title: '页面不存在',
      },
    },
    {
      path: '*',
      redirect: '/404',
    },
  ],
});

// 路由守卫 - 设置页面标题
router.beforeEach((to, _from, next) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title;
  }
  next();
});

export default router;
