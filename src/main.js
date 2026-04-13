import Vue from 'vue';
import Meta from 'vue-meta';
import 'vant/lib/index.css';
import '@/utils/vant';

import directives from '@/directives';
import store from '@/store';
import router from '@/router';
import * as filters from '@/filters';

import App from '@/App';

// 测试环境启用 vConsole 调试面板
if (process.env.VUE_APP_VCONSOLE === 'true') {
  // eslint-disable-next-line global-require
  const VConsole = require('vconsole');
  new VConsole();
}

// 全局注册 filters
Object.keys(filters).forEach((key) => {
  Vue.filter(key, filters[key]);
});

// 全局注册 directives
Object.keys(directives).forEach((key) => {
  Vue.directive(key, directives[key]);
});

Vue.use(Meta);

const isProduction = process.env.VUE_APP_PACK_MODE === 'production';

Vue.config.debug = !isProduction;
Vue.config.devtools = !isProduction;
Vue.config.productionTip = !isProduction;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount('#app');
