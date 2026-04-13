export default {
  install(Vue) {
    function changeHeader() {
      if (this._hasMetaInfo) { // eslint-disable-line no-underscore-dangle
        const { name } = this.$options;
        const { metaInfo } = this.$options;
        if (this.$metaInfo && name !== 'App') {
          this.$store.dispatch('changeTitle', '');
          this.$watch('$metaInfo', (val) => {
            const { title } = val;
            this.$store.dispatch('toggleShowHeader', true);
            this.$store.dispatch('changeTitle', title);
          });
          return;
        }
        const { title } = metaInfo;
        if (title === undefined) {
          this.$store.dispatch('toggleShowHeader', false);
          return;
        }
        if (metaInfo && name !== 'App') {
          this.$store.dispatch('toggleShowHeader', true);
          this.$store.dispatch('changeTitle', title);
        }
      }
    }

    Vue.mixin({
      mounted() {
        changeHeader.call(this);
      },
      activated() {
        changeHeader.call(this);
      },
      beforeRouteUpdate(to, from, next) {
        changeHeader.call(this);
        next();
      },
    });
  },
};
