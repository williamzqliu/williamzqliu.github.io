// Custom media queries for every stylesheet, components included.
//
// The conditions live in src/lib/media-queries.mjs, shared with the scripts.
// The first plugin writes them into each stylesheet as `@custom-media` rules
// (so a component's <style> block can use `@media (--phone)` without
// importing anything); postcss-custom-media then replaces each name with its
// query and drops the definitions, so the CSS that ships is plain media
// queries, the same as if they had been typed out.
import postcssCustomMedia from 'postcss-custom-media';
import { MEDIA, customMediaName } from './src/lib/media-queries.mjs';

const defineCustomMedia = {
  postcssPlugin: 'define-custom-media',
  Once(root, { AtRule }) {
    for (const [key, query] of Object.entries(MEDIA).reverse()) {
      root.prepend(new AtRule({ name: 'custom-media', params: `--${customMediaName(key)} ${query}` }));
    }
  },
};

export default {
  plugins: [defineCustomMedia, postcssCustomMedia()],
};
