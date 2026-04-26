// 入口js文件

import Vue from "vue";

// 引入App组件
import App from "./App.vue";
// 引入路由
import router from "./router";

// 关闭生产提示
Vue.config.productionTip = false;

/* eslint-disable no-new */
new Vue({
  el: "#app",
  router, // 挂载路由
  render: (h) => h(App),
});
