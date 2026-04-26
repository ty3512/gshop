<template>
  <div id="app">
    <!-- 路由出口，显示路由组件 -->
    <router-view></router-view>
    <!-- 底部导航栏 -->
    <FooterNav v-show="$route.meta.showFooter" />
  </div>
</template>
<script>
import FooterNav from "./components/FooterNav/FooterNav.vue";

export default {
  name: "App",
  components: { FooterNav },
};
</script>

<style lang="stylus">
#app
  width 100%
  height 100%
  background #f5f5f5
</style>
