import fs from 'node:fs';
import sharp from 'sharp';

async function main() {
  fs.mkdirSync('public/images', { recursive: true });
  fs.mkdirSync('public/icons', { recursive: true });
  fs.copyFileSync('public/icons/favicon.svg', 'public/favicon.svg');

  const heroSrc =
    'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\f7f19e50-e9df-4cf3-9c01-012631b46166\\hero_lens_1797343187867.jpg';
  await sharp(heroSrc)
    .resize(1200, 900, { fit: 'inside' })
    .webp({ quality: 88 })
    .toFile('public/images/hero-lens.webp');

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

  const ogHomeSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#F6F8FA"/>
    <rect x="48" y="48" width="1104" height="534" rx="24" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
    <circle cx="960" cy="315" r="160" fill="#DBEAFE" fill-opacity="0.65" stroke="#2563EB" stroke-width="4"/>
    <path d="M890 365H935V320H980V275H1025" stroke="#0B1424" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M1070 425L1140 495" stroke="#0B1424" stroke-width="12" stroke-linecap="round"/>
    <text x="96" y="180" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="28" font-weight="600" fill="#2563EB">2026–2027 梯子选购指南 · tizicha.mom</text>
    <text x="96" y="280" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="64" font-weight="700" fill="#111820">梯子查</text>
    <text x="96" y="355" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="34" font-weight="500" fill="#475569">买梯子之前，先查一查。</text>
    <text x="96" y="440" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="24" fill="#64748B">机场品牌查询 · 套餐价格对比 · 客户端兼容 · 在线计算工具</text>
  </svg>`);
  await sharp(ogHomeSvg).webp({ quality: 90 }).toFile('public/images/og-home.webp');

  const ogDefaultSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#0B1424"/>
    <rect x="48" y="48" width="1104" height="534" rx="24" fill="#111C30" stroke="#334155" stroke-width="2"/>
    <text x="96" y="210" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="28" font-weight="600" fill="#12B8A6">tizicha.mom · 精密网络查询实验室</text>
    <text x="96" y="310" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="64" font-weight="700" fill="#F8FAFC">梯子查</text>
    <text x="96" y="390" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="30" fill="#CBD5E1">机场推荐、品牌档案、套餐核算与客户端百科</text>
  </svg>`);
  await sharp(ogDefaultSvg).webp({ quality: 90 }).toFile('public/images/og-default.webp');
  console.log('All visual assets generated successfully.');
}
main();
