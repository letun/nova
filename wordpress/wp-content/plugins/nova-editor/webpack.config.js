import defaultConfig from '@wordpress/scripts/config/webpack.config.js';
import path from 'path';

const getPath = relativePath => {
  return path.resolve(new URL('.', import.meta.url).pathname, relativePath);
};

const config = {
  ...defaultConfig,
  entry: {
    ...defaultConfig.entry,
    index: './src/blocks/index.ts',
    'nova-script': './src/blocks/app/script.js',
    'nova-frontend': './src/scss/frontend.scss',
    'nova-editor': './src/scss/editor.scss',
  },
  output: {
    ...defaultConfig.output,
    path: getPath('/build'),
    filename: '[name].js',
  },
  resolve: {
    ...defaultConfig.resolve,
    alias: {
      ...defaultConfig.resolve.alias,
      '@': getPath('src/blocks'),
      '@app': getPath('src/blocks/app'),
      '@widgets': getPath('src/blocks/widgets'),
      '@shared': getPath('src/blocks/shared'),
    },
  },
};

export default config;
