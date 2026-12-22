/**
 * Makes the smaller copies that pages ask for in their srcsets and share
 * tags (lib/responsive-images.mjs, lib/image-variants.mjs).
 *
 * There is no list of pictures to keep up to date. After a build it reads the
 * built pages for copy names, and makes each one from its original in public/
 * straight into dist/: whatever the pages ask for exists, and nothing else is
 * made. On the dev server it makes a copy the first time it is requested.
 *
 * Copies are cached by the original's content, the width and the encoder
 * settings, in node_modules/.cache/image-variants, so a build only makes the
 * copies of pictures that are new or changed. The deploy workflow keeps that
 * folder between runs.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { parseVariant } from '../lib/image-variants.mjs';
import { publicFile } from '../lib/responsive-images.mjs';

/* Change the version when the settings change, so the cache starts over.
   WebP at 86 with sharp's chroma handling keeps text in screenshots clean;
   the JPEG is for link previews, which not every service reads as WebP. */
const ENCODER = {
  version: 1,
  webp: { quality: 86, smartSubsample: true, effort: 4 },
  jpg: { quality: 85, mozjpeg: true },
  jpeg: { quality: 85, mozjpeg: true },
  png: { compressionLevel: 9 },
};
const CACHE = path.join(process.cwd(), 'node_modules', '.cache', 'image-variants');
const TYPES = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
// A copy's address in an attribute or a srcset: a site path, or a full URL
// (the share tags need one). Group 1 is the origin, group 2 the path.
const COPY_NAME = /(https?:\/\/[^/"'\s]+)?(\/[^\s"'(),<>]*?\.w\d+\.(?:webp|jpe?g|png))(?=[\s"',)])/gi;

/** The original a copy is made from: the same name in the copy's format if
    there is one, otherwise in any other still format. */
function originalOf(variant) {
  const exts = [variant.format, 'webp', 'jpg', 'jpeg', 'png'];
  for (const ext of new Set(exts)) {
    const file = publicFile(`${variant.stem}.${ext}`);
    if (fs.existsSync(file)) return file;
  }
  return undefined;
}

async function makeCopy(url) {
  const variant = parseVariant(url);
  if (!variant) return undefined;
  const source = originalOf(variant);
  if (!source) throw new Error(`image-variants: no original in public/ for ${url}`);
  const bytes = await fs.promises.readFile(source);
  const key = crypto
    .createHash('sha1')
    .update(bytes)
    .update(JSON.stringify([variant.width, variant.format, ENCODER.version, ENCODER[variant.format]]))
    .digest('hex');
  const cached = path.join(CACHE, `${key}.${variant.format}`);
  if (fs.existsSync(cached)) return fs.promises.readFile(cached);
  const format = variant.format === 'jpg' ? 'jpeg' : variant.format;
  const out = await sharp(bytes)
    .resize({ width: variant.width, withoutEnlargement: true })
    .toFormat(format, ENCODER[variant.format])
    .toBuffer();
  await fs.promises.mkdir(CACHE, { recursive: true });
  await fs.promises.writeFile(cached, out);
  return out;
}

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

/** Runs `job` over `items`, a few at a time: each one decodes a full-size
    picture, and all of them at once would hold every original in memory. */
async function pool(items, job) {
  const queue = [...items];
  const workers = Array.from({ length: Math.max(1, os.availableParallelism() - 1) }, async () => {
    while (queue.length) await job(queue.shift());
  });
  await Promise.all(workers);
}

export default function imageVariants() {
  let site;
  return {
    name: 'image-variants',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site ? new URL(config.site).origin : undefined;
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const url = decodeURI((req.url ?? '').split('?')[0]);
          if (!parseVariant(url)) return next();
          try {
            const body = await makeCopy(url);
            res.setHeader('Content-Type', TYPES[parseVariant(url).format]);
            res.end(body);
          } catch (error) {
            next(error);
          }
        });
      },
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const wanted = new Set();
        for (const file of htmlFiles(root)) {
          for (const [, origin, url] of fs.readFileSync(file, 'utf8').matchAll(COPY_NAME)) {
            // Another site's picture that happens to share the naming is not ours to make.
            if (!origin || origin === site) wanted.add(decodeURI(url));
          }
        }
        const started = Date.now();
        await pool(wanted, async (url) => {
          const target = path.join(root, url.replace(/^\//, ''));
          await fs.promises.mkdir(path.dirname(target), { recursive: true });
          await fs.promises.writeFile(target, await makeCopy(url));
        });
        logger.info(`${wanted.size} picture copies in ${Date.now() - started}ms`);
      },
    },
  };
}
