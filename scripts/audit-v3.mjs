import fs from 'node:fs';
import path from 'node:path';

// 1. Sync 暂未公布 and rel="sponsored noopener noreferrer"
function walk(dir, extFilter) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full, extFilter));
    else if (!extFilter || extFilter(full)) results.push(full);
  }
  return results;
}

for (const f of walk('src', (p) => /\.(astro|ts|tsx)$/.test(p))) {
  let s = fs.readFileSync(f, 'utf8');
  const next = s
    .replace(/未公开/g, '暂未公布')
    .replace(/rel="noopener noreferrer sponsored"/g, 'rel="sponsored noopener noreferrer"');
  if (next !== s) fs.writeFileSync(f, next);
}

// 2. Verify all 30 affiliate links in brands.ts
const brandsSrc = fs.readFileSync('src/data/brands.ts', 'utf8');
const urlMatches = [...brandsSrc.matchAll(/registerUrl:\s*'([^']+)'/g)].map((m) => m[1]);
const uniqueUrls = new Set(urlMatches);
const badEncoding = urlMatches.filter((u) => /%25|==/.test(u) || !/^https?:\/\/.+code=[A-Za-z0-9]+/.test(u));

console.log('Affiliate URLs checked:', urlMatches.length, '| Unique:', uniqueUrls.size, '| Bad encoding/format:', badEncoding.length);
if (badEncoding.length > 0) console.log('Bad URLs:', badEncoding);

// 3. Pairwise 6-char Han shingle similarity across 48 articles (1,128 pairs)
const mdFiles = walk('src/content/articles', (p) => p.endsWith('.md'));
const docs = mdFiles.map((f) => {
  const raw = fs.readFileSync(f, 'utf8');
  const body = raw
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/[^\s)]+/g, '');
  const hanOnly = (body.match(/[\u4e00-\u9fff]/g) || []).join('');
  const shingles = new Set();
  for (let i = 0; i <= hanOnly.length - 6; i++) {
    shingles.add(hanOnly.slice(i, i + 6));
  }
  return { file: path.relative('src/content/articles', f).replace(/\\/g, '/'), len: hanOnly.length, shingles };
});

const pairs = [];
for (let i = 0; i < docs.length; i++) {
  for (let j = i + 1; j < docs.length; j++) {
    const a = docs[i].shingles;
    const b = docs[j].shingles;
    let inter = 0;
    for (const s of a) if (b.has(s)) inter++;
    const union = a.size + b.size - inter;
    const jaccard = union > 0 ? inter / union : 0;
    pairs.push({ a: docs[i].file, b: docs[j].file, jaccard: Number(jaccard.toFixed(4)) });
  }
}
pairs.sort((x, y) => y.jaccard - x.jaccard);
console.log('Total article pairs checked:', pairs.length);
console.log('Top 5 highest Jaccard similarity pairs:', pairs.slice(0, 5));

// 4. Scan all V3.0 internal-work-language phrases across src/
const V3_BANNED = [
  '原始资料', '原始品牌资料', '原始数据库', '统一数据源', '统一读取', '内部规则',
  '站长提供', '站长确认', '当前项目', '当前版本', '本轮优化', '按照要求', '开发阶段',
  '待核实字段', '待站长补充', '数据源显示', '资料存在冲突', '为了保证数据客观',
  '站在编辑核查角度', '根据用户提供', '本次收录', '自动生成', '占位内容', '开发说明',
  '示例数据', 'TODO', '永久稳定', '百分百可用', '绝对安全', '全网最低', '永不跑路',
  '无限速度', '全部解锁', '在当今数字化时代', '随着互联网不断发展', '众所周知',
  '毋庸置疑', '值得一提的是', '本文将为您详细介绍', '无论你是新手还是资深用户',
  '希望本文能够帮助到你',
];

const hits = [];
for (const f of walk('src', (p) => /\.(md|mdx|astro|ts)$/.test(p))) {
  if (f.endsWith('audit-v3.mjs')) continue;
  const txt = fs.readFileSync(f, 'utf8');
  for (const w of V3_BANNED) {
    if (txt.includes(w)) hits.push({ file: f, word: w });
  }
}
console.log('V3.0 banned/internal wording hits in src/:', hits.length);
if (hits.length > 0) console.log(hits.slice(0, 20));
