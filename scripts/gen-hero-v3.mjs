import fs from 'node:fs';
import sharp from 'sharp';

async function main() {
  const heroSrc =
    'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\f7f19e50-e9df-4cf3-9c01-012631b46166\\.user_uploaded\\media_1797346948938_9f876cda.jpg';

  const meta = await sharp(heroSrc).metadata();
  const w = meta.width || 1024;
  const h = meta.height || 402;
  console.log(`REAL_HERO_DIMENSIONS: ${w} x ${h} (format: ${meta.format})`);

  fs.mkdirSync('public/images/hero', { recursive: true });

  const widths = [1024, 1440, 2001].filter((targetW) => targetW <= w);
  if (widths.length === 0) widths.push(w);

  for (const targetW of widths) {
    await sharp(heroSrc)
      .resize(targetW)
      .webp({ quality: 92 })
      .toFile(`public/images/hero/hero-${targetW}.webp`);
    await sharp(heroSrc)
      .resize(targetW)
      .avif({ quality: 82 })
      .toFile(`public/images/hero/hero-${targetW}.avif`);
  }

  // Always also write hero-desktop.webp/avif at native max width without upscaling
  await sharp(heroSrc).webp({ quality: 92 }).toFile('public/images/hero/hero-native.webp');
  await sharp(heroSrc).avif({ quality: 82 }).toFile('public/images/hero/hero-native.avif');

  // Mobile crop: focus on right 66% where lens, globe, and handle sit with breathing room
  const cropLeft = Math.round(w * 0.34);
  const cropWidth = w - cropLeft;
  await sharp(heroSrc)
    .extract({ left: cropLeft, top: 0, width: cropWidth, height: h })
    .webp({ quality: 92 })
    .toFile('public/images/hero/hero-mobile.webp');
  await sharp(heroSrc)
    .extract({ left: cropLeft, top: 0, width: cropWidth, height: h })
    .avif({ quality: 82 })
    .toFile('public/images/hero/hero-mobile.avif');

  console.log('Generated hero variants for widths:', widths, 'plus native and mobile.');
}

main();
