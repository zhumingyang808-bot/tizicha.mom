import fs from 'node:fs';
import sharp from 'sharp';

async function main() {
  fs.mkdirSync('public/images', { recursive: true });
  fs.mkdirSync('public/icons', { recursive: true });

  const heroSrc =
    'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\f7f19e50-e9df-4cf3-9c01-012631b46166\\.user_uploaded\\media_1797345137027_61f11ce2.jpg';

  const meta = await sharp(heroSrc).metadata();
  console.log('Uploaded hero original dimensions:', meta.width, 'x', meta.height);

  // Desktop hero: preserve original aspect ratio without upscaling
  await sharp(heroSrc)
    .webp({ quality: 90 })
    .toFile('public/images/hero-desktop.webp');

  await sharp(heroSrc)
    .avif({ quality: 80 })
    .toFile('public/images/hero-desktop.avif');

  // Mobile hero: crop right ~65% where the magnifying lens, globe, and handle sit cleanly
  const w = meta.width || 1000;
  const h = meta.height || 400;
  const cropLeft = Math.round(w * 0.34);
  const cropWidth = w - cropLeft;

  await sharp(heroSrc)
    .extract({ left: cropLeft, top: 0, width: cropWidth, height: h })
    .webp({ quality: 90 })
    .toFile('public/images/hero-mobile.webp');

  await sharp(heroSrc)
    .extract({ left: cropLeft, top: 0, width: cropWidth, height: h })
    .avif({ quality: 80 })
    .toFile('public/images/hero-mobile.avif');

  // Favicon & apple-touch-icon from new boxless logo-mark.svg
  const favSvg = fs.readFileSync('public/icons/favicon.svg');
  await sharp(favSvg).resize(180, 180).png().toFile('public/icons/apple-touch-icon.png');

  const icoPng = await sharp(favSvg).resize(32, 32).png().toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(32, 6);
  header.writeUInt8(32, 7);
  header.writeUInt8(0, 8);
  header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(icoPng.length, 14);
  header.writeUInt32LE(22, 18);
  const icoBuf = Buffer.concat([header, icoPng]);
  fs.writeFileSync('public/icons/favicon.ico', icoBuf);
  fs.writeFileSync('public/favicon.ico', icoBuf);
  fs.copyFileSync('public/icons/favicon.svg', 'public/favicon.svg');

  console.log('V2.0 hero responsive images and icons generated.');
}

main();
