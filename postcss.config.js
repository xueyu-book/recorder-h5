module.exports = {
  plugins: {
    // 'postcss-aspect-ratio-mini': {},
    // 'postcss-px-to-viewport': {
    //   unitToConvert: 'px',
    //   viewportWidth: 750,
    //   unitPrecision: 5,
    // propList: ['*', '!border', '!border-radius'],
    // viewportUnit: 'vw',
    // fontViewportUnit: 'vw',
    // selectorBlackList: [],
    // minPixelValue: 1,
    // mediaQuery: false,
    // replace: true,
    // exclude: [],
    // landscape: false,
    // landscapeUnit: 'vw',
    // landscapeWidth: 568,
    // },
    'postcss-viewport-units': {},
    autoprefixer: {
      overrideBrowserslist: ['Android >= 4.0', 'iOS >= 8'],
    },
    'postcss-pxtorem': {
      rootValue: 75,
      propList: ['*', '!border', '!border-top', '!border-right', '!border-bottom', '!border-left', '!border-width', '!border-top-width', '!border-right-width', '!border-bottom-width', '!border-left-width', '!border-radius', '!border-top-left-radius', '!border-top-right-radius', '!border-bottom-left-radius', '!border-bottom-right-radius', '!box-shadow'],
      minPixelValue: 2,
      selectorBlackList: [
        'van-',
      ],
    },
  },
};
