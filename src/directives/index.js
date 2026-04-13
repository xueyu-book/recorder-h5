export default {
  focus: {
    inserted(el, { value }) {
      if (value) {
        el.focus();
      }
    },
    componentUpdated(el, { value }) {
      if (value) {
        el.focus();
      }
    },
  },
};
