// Rebuild deploy-time web derivatives; original photography is never overwritten.
// Run from the repository root after npm ci (Next's locked sharp dependency).
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const sharp = require('sharp');
(async () => {
  const source = await fs.readFile('components/AnimatedQuotes.tsx', 'utf8');
  const inputs = [...new Set([...source.matchAll(/src: "(\/images\/[^\"]+)"/g)].map(m => m[1]))];
  if (!inputs.length) throw new Error('No slideshow images found');
  await fs.mkdir('public/images/hero', { recursive: true });
  const manifest = {};
  for (const input of inputs) {
    const original = await fs.readFile('public' + input);
    const meta = await sharp(original).metadata();
    const widths = [...new Set([640, 960, 1440, 1920].map(w => Math.min(w, meta.width)))];
    const variants = [];
    for (const width of widths) {
      const buffer = await sharp(original).rotate().resize({width, withoutEnlargement: true}).webp({quality: 82, effort: 6}).toBuffer();
      const hash = crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 16);
      const name = `${path.parse(input).name}-${width}-${hash}.webp`;
      await fs.writeFile('public/images/hero/' + name, buffer);
      variants.push({src: '/images/hero/' + name, width, bytes: buffer.length});
    }
    manifest[input] = {width: meta.width, height: meta.height, variants};
  }
  await fs.writeFile('lib/hero-images.json', JSON.stringify(manifest, null, 2) + '\n');
  console.log(`${inputs.length} original images, ${Object.values(manifest).reduce((n,v)=>n+v.variants.length,0)} web derivatives`);
})().catch(e => { console.error(e); process.exitCode = 1; });
