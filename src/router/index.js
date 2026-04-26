// 引入vue
import Vue from "vue";
// 引入路由插件
import VueRouter from "vue-router";
// 安装路由插件
Vue.use(VueRouter);

// 引入路由组件
import HomePage from "@/pages/HomePage/HomePage.vue";
import SearchPage from "@/pages/Search/SearchPage.vue";
import OrderPage from "@/pages/Order/OrderPage.vue";
import PersonalPage from "@/pages/Personal/PersonalPage.vue";
import LoginPage from "@/pages/Login/LoginPage.vue";

export default new VueRouter({
  // 所有路由
  routes: [
    {
      // 默认展示HomePage
      path: "/",
      redirect: "/home", // 重定向到/home
      meta: { showFooter: true },
    },
    {
      path: "/home",
      component: HomePage,
      meta: { showFooter: true },
    },
    {
      path: "/search",
      component: SearchPage,
      meta: { showFooter: true },
    },
    {
      path: "/order",
      component: OrderPage,
      meta: { showFooter: true },
    },
    {
      path: "/personal",
      component: PersonalPage,
      meta: { showFooter: true },
    },
    {
      path: "/login",
      component: LoginPage,
      meta: { showFooter: false },
    },
  ],
});
