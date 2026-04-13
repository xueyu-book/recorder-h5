module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    'plugin:vue/essential',
    '@vue/airbnb',
  ],
  settings: {
    'import/resolver': {
      alias: {
        map: [['@', './src']],
        extensions: ['.js', '.vue', '.json'],
      },
    },
  },
  rules: {
    'no-console': 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],
    'import/extensions': ['error', 'always', {
      js: 'never',
      vue: 'never',
    }],
    'import/no-unresolved': ['error', {
      ignore: [
        '^@/',
        '^vue',
        '^vant',
        '^ym-mint-ui',
        '^register-service-worker',
        '^html2canvas',
        '^imagesloaded',
        '^recorder-core',
        '^interactjs$',
        '^compressorjs$',
      ],
    }],
    'no-param-reassign': ['error', { props: false }],
    'import/no-extraneous-dependencies': ['error', {
      devDependencies: true,
    }],
    'no-underscore-dangle': ['error', {
      allowAfterThis: true,
    }],
    'vue/multi-word-component-names': 'off',
    'vuejs-accessibility/form-control-has-label': 'off',
    'vuejs-accessibility/click-events-have-key-events': 'off',
    'no-new': 'off',
    'no-async-promise-executor': 'off',
    'no-promise-executor-return': 'off',
    'no-mixed-operators': 'off',
    'implicit-arrow-linebreak': 'off',
  },
  parserOptions: {
    parser: '@babel/eslint-parser',
    requireConfigFile: false,
  },
};
