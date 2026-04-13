<template>
  <div id="app">
    <layout />
  </div>
</template>

<script>
import Layout from '@/layout/Layout';

export default {
  name: 'App',
  metaInfo: {
    title: '',
  },
  components: {
    Layout,
  },
};
</script>

<style lang="less">
  @import '~@/assets/styles/index.less';

  #app {
    height: 100%;
    font-size: @font-size-base;
  }

  .retry-btn {
    margin-top: @size-medium;
    border-radius: 35px;
  }
</style>
