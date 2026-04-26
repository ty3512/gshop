<template>
  <footer class="footer_nav">
    <!-- 外卖 -->
    <!-- :class="{ on: $route.path === '/home' }"  根据路由路径判断是否添加类名on -->

    <!-- <a
      href="javascript:;"
      class="nav_item"
      :class="{ on: $route.path === '/home' }"
    >
      <span class="item_icon">
        <i class="iconfont icon-waimai"></i>
      </span>
      <span>外卖</span>
    </a> -->
    <router-link to="/home" class="nav_item" active-class="on">
      <span class="item_icon">
        <i class="iconfont icon-waimai"></i>
      </span>
      <span>外卖</span>
    </router-link>

    <!-- 搜索 -->
    <!-- <a
      href="javascript:;"
      class="nav_item"
      :class="{ on: $route.path === '/search' }"
    >
      <span class="item_icon">
        <i class="iconfont icon-sousuo_huaban1"></i>
      </span>
      <span>搜索</span>
    </a> -->

    <router-link to="/search" class="nav_item" active-class="on">
      <span class="item_icon">
        <i class="iconfont icon-sousuo_huaban1"></i>
      </span>
      <span>搜索</span>
    </router-link>

    <!-- 订单 -->
    <a
      href="javascript:;"
      class="nav_item"
      :class="{ on: $route.path === '/order' }"
      @click="toggleRoutePage('/order')"
    >
      <span class="item_icon">
        <i class="iconfont icon-shouye"></i>
      </span>
      <span>订单</span>
    </a>
    <!-- 我的 -->
    <a
      href="javascript:;"
      class="nav_item"
      :class="{ on: $route.path === '/personal' }"
      @click="toggleRoutePage('/personal')"
    >
      <span class="item_icon">
        <i class="iconfont icon-icon-test"></i>
      </span>
      <span>我的</span>
    </a>
  </footer>
</template>

<script>
export default {
  name: "FooterNav",
  methods: {
    toggleRoutePage(path) {
      // replace方法不会添加路由记录到历史记录, 会替换当前路由
      // push方法会添加路由记录到历史记录，追加路由
      // 先检查当前路由是否已经是目标路由，避免重复导航错误
      if (path !== this.$route.path) {
        this.$router.push(path);
      }
    },
  },
};
</script>

<style lang="stylus">
.footer_nav  //footer导航栏样式
  top-border-1px(#e4e4e4)
  position fixed
  z-index 100
  left 0
  right 0
  bottom 0
  background-color #fff
  width 100%
  height 50px
  display flex
  .nav_item
    display flex
    flex 1
    text-align center
    flex-direction column
    align-items center
    margin 5px
    color #999999
    &.on
      color #02a774
    span
      font-size 12px
      margin-top 2px
      margin-bottom 2px
      .iconfont
        font-size 22px
</style>
