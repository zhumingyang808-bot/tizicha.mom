import fs from 'node:fs';

const slugs = [
  'kuaili', 'jilianyun', 'guangnianti', 'dalaoyun', 'guangsuyun', 'muguang',
  'edgenova', 'sujie', 'liulianyun', 'xingdaomeng', 'weituyun', 'weifeng',
  'feimao', 'u1s1', 'ermaoyun', 'shanyue', 'zhuguangyun', 'wuyoulianjie',
  'lingmao', 'kuajie', 'feiv', 'laddercloud', 'wavenet', 'lingdongyun',
  'yinxingren', 'shenxing', 'huanqiuti', 'shandianshu', 'yunjiexian', 'quanqiuyun',
];

const customIcons = {
  kuaili: `<path d="M5 12C10 7 17 7 22 12C25 15 27 14.5 28.5 12.5" stroke="#155EEF" stroke-width="2.6" stroke-linecap="round"/><path d="M5 20C10 15 17 15 22 20C25 23 27 22.5 28.5 20.5" stroke="#0D9488" stroke-width="2.6" stroke-linecap="round"/>`,
  jilianyun: `<path d="M9 22H23C25.5 22 27.5 20 27.5 17.5C27.5 15.2 25.8 13.4 23.6 13C22.8 9.4 19.6 7 15.8 7C11.7 7 8.4 10.1 8 14.1C6 14.7 4.5 16.5 4.5 18.8C4.5 20.6 6 22 7.8 22" stroke="#155EEF" stroke-width="2.2" stroke-linecap="round"/><path d="M11 17H20M13 25H19" stroke="#0D9488" stroke-width="2.2" stroke-linecap="round"/>`,
  guangnianti: `<ellipse cx="16" cy="16" rx="11.5" ry="5.5" transform="rotate(-24 16 16)" stroke="#155EEF" stroke-width="2.2"/><circle cx="16" cy="16" r="2.6" fill="#0D9488"/><circle cx="25" cy="10" r="1.8" fill="#3684FF"/>`,
  dalaoyun: `<polygon points="16,4 27,10.5 27,21.5 16,28 5,21.5 5,10.5" stroke="#0839A6" stroke-width="2.2" fill="#EDF5FF"/><path d="M11 16L14.5 19.5L21.5 12.5" stroke="#155EEF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  guangsuyun: `<path d="M18 4L8 17H16L14 28L24 15H16L18 4Z" stroke="#155EEF" stroke-width="2.2" stroke-linejoin="round" fill="#EDF5FF"/>`,
  muguang: `<path d="M21 7.5A9.5 9.5 0 1 0 24.5 21A7.8 7.8 0 1 1 21 7.5Z" stroke="#0839A6" stroke-width="2.2" fill="#EDF5FF"/><circle cx="22" cy="10" r="1.8" fill="#0D9488"/>`,
};

fs.mkdirSync('public/icons/brands', { recursive: true });

slugs.forEach((slug, idx) => {
  let body = customIcons[slug];
  if (!body) {
    // Generate 24 distinct geometric SVG emblems (never repeating the same shape+accent)
    const primary = idx % 2 === 0 ? '#155EEF' : '#0839A6';
    const accent = idx % 3 === 0 ? '#0D9488' : '#3684FF';
    const mode = idx % 8;
    const rot = (idx * 17) % 45;
    if (mode === 0) {
      body = `<circle cx="16" cy="16" r="10.5" stroke="${primary}" stroke-width="2.2"/><path d="M10 16H22M16 10V22" stroke="${accent}" stroke-width="2" stroke-linecap="round" transform="rotate(${rot} 16 16)"/>`;
    } else if (mode === 1) {
      body = `<rect x="6" y="6" width="20" height="20" rx="5" stroke="${primary}" stroke-width="2.2"/><circle cx="16" cy="16" r="4" fill="${accent}"/>`;
    } else if (mode === 2) {
      body = `<polygon points="16,5 27,25 5,25" stroke="${primary}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="19" r="2.3" fill="${accent}"/>`;
    } else if (mode === 3) {
      body = `<path d="M6 21L13 13L18 18L26 9" stroke="${primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="9" r="2.2" fill="${accent}"/>`;
    } else if (mode === 4) {
      body = `<rect x="5" y="9" width="22" height="14" rx="7" stroke="${primary}" stroke-width="2.2"/><circle cx="${11 + (idx % 10)}" cy="16" r="3" fill="${accent}"/>`;
    } else if (mode === 5) {
      body = `<polygon points="16,4 28,16 16,28 4,16" stroke="${primary}" stroke-width="2.2" stroke-linejoin="round"/><rect x="13" y="13" width="6" height="6" rx="1.5" fill="${accent}"/>`;
    } else if (mode === 6) {
      body = `<path d="M7 11H25M7 16H21M7 21H17" stroke="${primary}" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="21" r="2.4" fill="${accent}"/>`;
    } else {
      body = `<circle cx="12" cy="16" r="6" stroke="${primary}" stroke-width="2.2"/><circle cx="20" cy="16" r="6" stroke="${accent}" stroke-width="2.2"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none">${body}</svg>\n`;
  fs.writeFileSync(`public/icons/brands/${slug}.svg`, svg);
});

console.log(`Generated ${slugs.length} distinct brand SVG icons in public/icons/brands/`);
