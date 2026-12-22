/**
 * Smaller copies of the site's pictures, and how they are named.
 *
 * Every raster file under public/media/ is the full-resolution original, and
 * it stays the only file anyone edits or commits. The build makes narrower
 * copies of it (see integrations/image-variants.mjs) and pages offer them in a
 * `srcset`, so a phone downloads a picture its own size instead of the
 * original. A copy is named after its original with its width in front of the
 * extension: `poster.webp` at 800 pixels is `poster.w800.webp`. A copy may
 * change format (the share picture is a JPEG made from a WebP), and its name
 * says so: `cover.w1200.jpg`.
 *
 * This module is the naming rule and nothing else, so the browser can use it
 * too: the lightbox maps the copy on screen back to its original.
 */

/** The widths copies are made at. A copy is made only where it is smaller
    than the original by enough to be worth a request. */
export const VARIANT_WIDTHS = [800, 1280, 1920];

/** Below this share of the original's width a copy is worth having; above it
    the original is offered instead. */
export const MIN_SAVING = 0.85;

/** The width and format of the picture link previews show. */
export const SHARE_WIDTH = 1200;
export const SHARE_FORMAT = 'jpg';

const RASTER = /\.(webp|jpe?g|png)$/i;
const VARIANT = /\.w(\d+)\.(webp|jpe?g|png)$/i;

/** True for a path the build can make copies of. */
export function isRaster(src) {
  return RASTER.test(src) && !VARIANT.test(src);
}

/** The copy of `src` at `width`, in `format` (default: the original's). */
export function variantUrl(src, width, format) {
  return src.replace(RASTER, (ext) => `.w${width}${format ? `.${format}` : ext}`);
}

/** A copy's width and the original's path without its extension, or null for
    a path that is not a copy. */
export function parseVariant(url) {
  const match = url.match(VARIANT);
  if (!match) return null;
  return { stem: url.slice(0, match.index), width: Number(match[1]), format: match[2].toLowerCase() };
}

/** A video's phone copy. Made ahead of time rather than by the build, since
    encoding takes minutes, and committed beside the original under this name
    (see lib/responsive-images.mjs, `videoSources`). */
export const PHONE_VIDEO_WIDTH = 1280;

export function phoneVideoUrl(src) {
  return src.replace(/\.(mp4|webm)$/i, `.w${PHONE_VIDEO_WIDTH}.$1`);
}

/** The original a same-format copy was made from; any other path unchanged. */
export function originalUrl(url) {
  return url.replace(VARIANT, '.$2');
}
