const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  css: {
    loaderOptions: {
      stylus: {
        import: ["~@/common/stylus/mixins.styl"],
      },
    },
  },
});
