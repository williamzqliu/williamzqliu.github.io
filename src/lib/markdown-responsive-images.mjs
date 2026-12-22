/**
 * Case-study pictures get their smaller copies the way covers do, and a video
 * with a phone copy beside it offers that copy to phones. A plugin for
 * the Markdown processor (Sätteri, Astro's default), run on every project:
 * each `<img>` whose file is in public/ and has copies gains a `srcset` and
 * `sizes`, and one written without a size gains its `width` and `height`, so
 * the page holds its place while it loads. Anything already set by hand is
 * left as it is. See lib/responsive-images.mjs.
 *
 * Most pictures in the prose are written as HTML, and the processor keeps
 * HTML as it was written rather than parsing it, so those are edited as text:
 * the new attributes go in after `src`, and nothing else in the tag changes.
 * A picture written in Markdown syntax arrives as an element and is edited as
 * one.
 */
import { describe, videoSources } from './responsive-images.mjs';

const IMG_TAG = /<img\b[^>]*>/gi;
const VIDEO_TAG = /<video\b[^>]*>/gi;
const has = (tag, name) => new RegExp(`\\s${name}\\s*=`, 'i').test(tag);
const srcOf = (tag) => tag.match(/\ssrc\s*=\s*"([^"]*)"/i)?.[1];

async function addCopies(tag) {
  if (has(tag, 'srcset')) return tag;
  const facts = await describe(srcOf(tag));
  if (!facts) return tag;
  const extra = [];
  if (!has(tag, 'width') && !has(tag, 'height')) extra.push(`width="${facts.width}"`, `height="${facts.height}"`);
  if (facts.srcset) extra.push(`srcset="${facts.srcset}"`, `sizes="${facts.sizes}"`);
  if (!extra.length) return tag;
  return tag.replace(/(\ssrc\s*=\s*"[^"]*")/i, `$1 ${extra.join(' ')}`);
}

/* A video with a phone copy loses its `src` and gains the two sources
   `videoSources` lists, straight after its opening tag; every other attribute
   stays where it was. */
function addPhoneCopy(tag) {
  const sources = videoSources(srcOf(tag));
  if (!sources) return tag;
  const children = sources
    .map((s) => `<source src="${s.src}"${s.media ? ` media="${s.media}"` : ''} type="${s.type}" />`)
    .join('');
  return tag.replace(/\s+src\s*=\s*"[^"]*"/i, '') + children;
}

export default {
  name: 'responsive-images',
  async raw(node, ctx) {
    let value = node.value.replace(VIDEO_TAG, addPhoneCopy);
    const tags = value.match(IMG_TAG);
    if (tags) {
      const edited = await Promise.all(tags.map(addCopies));
      let i = 0;
      value = value.replace(IMG_TAG, () => edited[i++]);
    }
    if (value !== node.value) ctx.replaceNode(node, { type: 'raw', value });
  },
  element: {
    filter: ['img'],
    async visit(node, ctx) {
      const props = node.properties ?? {};
      if (props.srcSet) return;
      const facts = await describe(props.src);
      if (!facts) return;
      if (props.width == null && props.height == null) {
        ctx.setProperty(node, 'width', facts.width);
        ctx.setProperty(node, 'height', facts.height);
      }
      if (facts.srcset) {
        ctx.setProperty(node, 'srcSet', facts.srcset);
        ctx.setProperty(node, 'sizes', facts.sizes);
      }
    },
  },
};
