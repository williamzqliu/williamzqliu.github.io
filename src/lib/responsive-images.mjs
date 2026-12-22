/**
 * Build-time facts about a picture in public/: its size, and the `srcset` that
 * offers its smaller copies. Used by CoverMedia, the pages that place their
 * own pictures, and the Markdown plugin that does the same for case studies.
 * The copies themselves are made by integrations/image-variants.mjs, from the
 * names these srcsets ask for; the naming rule is in lib/image-variants.mjs.
 *
 * Node only. Reads the file header, not the pixels, and remembers the answer:
 * the same cover comes round on the home page, the work page and its case
 * study.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { MIN_SAVING, VARIANT_WIDTHS, isRaster, variantUrl } from './image-variants.mjs';

/**
 * Every picture is offered against the width of the viewport. That is never
 * less than the width the picture is shown at, so a copy is never chosen that
 * is softer than the original would look, and nothing here has to know the
 * layout: a phone gets a phone-sized copy, and a wide screen gets the original
 * or the largest copy that covers it. The one picture that can be drawn wider
 * than the viewport is a card zoomed 1.1 on hover, and only by about 1.5% just
 * under the desktop breakpoint, where the card spans the column; the copy the
 * browser picks is almost always wider than that anyway.
 */
export const SIZES = '100vw';

const PUBLIC = path.join(process.cwd(), 'public');
const known = new Map();

/** Where a site path lives on disk. */
export function publicFile(src) {
  return path.join(PUBLIC, decodeURI(src).replace(/^\//, ''));
}

/**
 * `{ width, height }` of the file at site path `src`, plus `srcset` and
 * `sizes` when it has copies worth offering. Undefined for a path that is not
 * a local still picture, or not in public/. An animated picture gets its size
 * but no copies.
 */
export function describe(src) {
  if (typeof src !== 'string' || !src.startsWith('/') || !isRaster(src)) return Promise.resolve(undefined);
  let answer = known.get(src);
  if (!answer) {
    answer = measure(src);
    known.set(src, answer);
  }
  return answer;
}

async function measure(src) {
  const file = publicFile(src);
  if (!fs.existsSync(file)) return undefined;
  const meta = await sharp(file).metadata();
  const width = meta.width;
  const height = meta.pageHeight ?? meta.height;
  if (!width || !height) return undefined;
  if ((meta.pages ?? 1) > 1) return { width, height };
  const widths = VARIANT_WIDTHS.filter((w) => w <= width * MIN_SAVING);
  if (!widths.length) return { width, height };
  const srcset = [...widths.map((w) => `${variantUrl(src, w)} ${w}w`), `${src} ${width}w`].join(', ');
  return { width, height, srcset, sizes: SIZES };
}
