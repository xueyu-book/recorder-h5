<template>
  <div class="layout">
    <div class="router-view">
      <router-view />
    </div>
  </div>
</template>

<style scoped lang="less">
  @import '~@/assets/styles/var.less';

  .layout {
    height: 100vh;
  }

  .header {
    font-size: @font-size-large;
    z-index: 10;
    &.is-fixed.active {
      + .router-view {
        padding-top: @header-height;
      }
    }
  }

  .router-view {
    position: relative;
    box-sizing: border-box;
    max-width: 100%;
    overflow-x: hidden;
  }
</style>
