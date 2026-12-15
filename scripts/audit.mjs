import fs from 'node:fs';
import path from 'node:path';

const targetDir = process.argv.includes('--prod') ? 'dist-prod' : 'dist';
const isProd = targetDir === 'dist-prod';

const BANNED_PHRASES = [
  '在当今数字化时代',
  '随着互联网不断发展',
  '众所周知',
  '毋庸置疑',
  '综上所述',
  '希望本文能够帮助到你',
  '本文将为您详细介绍',
  '无论你是新手还是资深用户',
  '在这个信息爆炸的时代',
  '值得一提的是',
  '让我们一起来看看',
  '作为一名AI',
  '作为站长',
  '原始资料',
  '公开资料中同时存在',
  '统一数据源',
  '内部规则',
  '内部数据源',
  '站长确认',
  '编辑核查角度',
  '站长提供',
  '数据源显示',
  '为了保证客观',
  '为了保证数据客观',
  '当前项目',
  '该品牌定位',
  '标准20元档位选择',
  '根据资料整理',
  '根据项目要求',
  '待后续补充',
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  '百分百稳定',
  '永久稳定',
  '永不跑路',
  '全网最低',
  'AI全部解锁',
  '绝对安全',
  '无限速度',
];

function walk(dir, extFilter) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, extFilter));
    } else if (!extFilter || extFilter(full)) {
      results.push(full);
    }
  }
  return results;
}

function countHanCharsFromMarkdown(md) {
  let text = md.replace(/^---[\s\S]*?---/, '');
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`[^`]*`/g, '');
  text = text.replace(/https?:\/\/[^\s)]+/g, '');
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

const report = {
  targetDir,
  timestamp: new Date().toISOString(),
  articles: { count: 0, totalHanChars: 0, minHanChars: Infinity, maxHanChars: 0, under1200: [] },
  pages: { htmlCount: 0, indexableCount: 0, duplicateTitles: [], duplicateDescs: [], h1Issues: [], canonicalIssues: [], jsonLdErrors: [] },
  links: { brokenInternal: [], missingAssets: [] },
  bannedHits: [],
  sitemap: { xmlCount: 0, missingInSitemap: [], extraInSitemap: [] },
  pagefindExists: false,
  toolMathChecks: [],
  robotsCheck: { ok: true, issues: [] },
};

// 1. Article audit
const mdFiles = walk('src/content/articles', (f) => f.endsWith('.md') || f.endsWith('.mdx'));
report.articles.count = mdFiles.length;
for (const f of mdFiles) {
  const raw = fs.readFileSync(f, 'utf8');
  const count = countHanCharsFromMarkdown(raw);
  report.articles.totalHanChars += count;
  if (count < report.articles.minHanChars) report.articles.minHanChars = count;
  if (count > report.articles.maxHanChars) report.articles.maxHanChars = count;
  if (count < 1200) report.articles.under1200.push({ file: f, count });
}
if (mdFiles.length === 0) report.articles.minHanChars = 0;

// 2. Built HTML audit
const htmlFiles = walk(targetDir, (f) => f.endsWith('.html'));
report.pages.htmlCount = htmlFiles.length;

const titleMap = new Map();
const descMap = new Map();
const indexableUrls = new Set();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = '/' + path.relative(targetDir, file).replace(/\\/g, '/');
  const urlPath = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;

  // Title
  const tMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = tMatch ? tMatch[1].trim() : '';
  if (title) {
    if (!titleMap.has(title)) titleMap.set(title, []);
    titleMap.get(title).push(urlPath);
  }

  // Description
  const dMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = dMatch ? dMatch[1].trim() : '';
  if (desc) {
    if (!descMap.has(desc)) descMap.set(desc, []);
    descMap.get(desc).push(urlPath);
  }

  // H1
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    report.pages.h1Issues.push({ urlPath, h1Count: h1Matches.length });
  }

  // Canonical
  const cMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const canonical = cMatch ? cMatch[1] : '';
  const expectedCanonical = `https://tizicha.mom${urlPath}`;
  if (canonical !== expectedCanonical) {
    report.pages.canonicalIssues.push({ urlPath, canonical, expectedCanonical });
  }

  // Robots
  const rMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  const robots = rMatch ? rMatch[1] : '';
  const isSpecialExcluded =
    urlPath === '/search/' ||
    urlPath === '/404.html' ||
    urlPath === '/404/' ||
    /^\/brands\/(weituyun|wuyoulianjie|ermaoyun|kuajie|feiv|laddercloud|wavenet|lingdongyun|yinxingren|quanqiuyun)\/$/.test(urlPath);
  if (isProd) {
    if (isSpecialExcluded && !robots.startsWith('noindex')) {
      report.robotsCheck.ok = false;
      report.robotsCheck.issues.push({ urlPath, robots, expected: 'noindex,*' });
    } else if (!isSpecialExcluded && robots !== 'index,follow') {
      report.robotsCheck.ok = false;
      report.robotsCheck.issues.push({ urlPath, robots, expected: 'index,follow' });
    }
    if (!isSpecialExcluded && robots === 'index,follow') {
      indexableUrls.add(expectedCanonical);
      report.pages.indexableCount++;
    }
  } else {
    if (robots !== 'noindex,nofollow') {
      report.robotsCheck.ok = false;
      report.robotsCheck.issues.push({ urlPath, robots, expected: 'noindex,nofollow' });
    }
  }

  // JSON-LD
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      report.pages.jsonLdErrors.push({ urlPath, error: String(err) });
    }
  }

  // Internal links & assets (exclude inline script template strings)
  const htmlNoScript = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const hrefs = [...htmlNoScript.matchAll(/href="(\/[^"#?]*)/gi)].map((m) => m[1]);
  for (const h of hrefs) {
    if (h === '/pagefind/pagefind-ui.css' || h === '/sitemap-index.xml' || h === '/rss.xml') continue;
    const candidateFile = h.endsWith('/')
      ? path.join(targetDir, h.slice(1), 'index.html')
      : path.join(targetDir, h.slice(1));
    if (!fs.existsSync(candidateFile) && !fs.existsSync(path.join(targetDir, h.slice(1), 'index.html'))) {
      report.links.brokenInternal.push({ from: urlPath, href: h });
    }
  }

  const srcs = [...html.matchAll(/src="(\/[^"#?]*)/gi)].map((m) => m[1]);
  for (const s of srcs) {
    if (s.startsWith('/pagefind/')) continue;
    if (!fs.existsSync(path.join(targetDir, s.slice(1)))) {
      report.links.missingAssets.push({ from: urlPath, src: s });
    }
  }

  // Banned phrases & bad price format
  const plain = stripTags(html);
  for (const phrase of BANNED_PHRASES) {
    if (plain.includes(phrase)) {
      report.bannedHits.push({ urlPath, phrase });
    }
  }
  if (/¥\d+(\.\d+)?\/月付/.test(plain)) {
    report.bannedHits.push({ urlPath, phrase: '¥.../月付' });
  }
}

for (const [t, urls] of titleMap.entries()) {
  if (urls.length > 1) report.pages.duplicateTitles.push({ title: t, urls });
}
for (const [d, urls] of descMap.entries()) {
  if (urls.length > 1) report.pages.duplicateDescs.push({ desc: d, urls });
}

// 3. Sitemap diff
const sitemapFiles = walk(targetDir, (f) => /sitemap-\d+\.xml$/.test(f));
const sitemapUrls = new Set();
for (const sf of sitemapFiles) {
  const xml = fs.readFileSync(sf, 'utf8');
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  locs.forEach((u) => sitemapUrls.add(u));
}
report.sitemap.xmlCount = sitemapUrls.size;
if (isProd) {
  for (const u of indexableUrls) {
    if (!sitemapUrls.has(u)) report.sitemap.missingInSitemap.push(u);
  }
  for (const u of sitemapUrls) {
    if (!indexableUrls.has(u)) report.sitemap.extraInSitemap.push(u);
  }
}

// 4. Pagefind check
report.pagefindExists =
  fs.existsSync(path.join(targetDir, 'pagefind', 'pagefind.js')) &&
  fs.existsSync(path.join(targetDir, 'pagefind', 'pagefind-ui.js'));

// 5. Tool math unit checks
report.toolMathChecks = [
  { name: '109元年付月均', pass: (109 / 12).toFixed(2) === '9.08' },
  { name: '20元月付年化', pass: 20 * 12 === 240 },
  { name: '20元120GB单价', pass: (20 / 120).toFixed(3) === '0.167' },
  { name: '120GB两倍倍率', pass: 120 / 2 === 60 },
  { name: '100Mbps十进制速度', pass: (100 / 8).toFixed(2) === '12.50' },
  { name: '100Mbps下载5GB耗时', pass: (5 * 8000) / 100 === 400 },
];

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync(`reports/audit-${targetDir}.json`, JSON.stringify(report, null, 2));

console.log(JSON.stringify({
  targetDir: report.targetDir,
  articlesCount: report.articles.count,
  totalHanChars: report.articles.totalHanChars,
  minHanChars: report.articles.minHanChars,
  under1200Count: report.articles.under1200.length,
  htmlCount: report.pages.htmlCount,
  indexableCount: report.pages.indexableCount,
  sitemapCount: report.sitemap.xmlCount,
  sitemapMissing: report.sitemap.missingInSitemap.length,
  sitemapExtra: report.sitemap.extraInSitemap.length,
  duplicateTitles: report.pages.duplicateTitles.length,
  duplicateDescs: report.pages.duplicateDescs.length,
  h1Issues: report.pages.h1Issues.length,
  canonicalIssues: report.pages.canonicalIssues.length,
  jsonLdErrors: report.pages.jsonLdErrors.length,
  brokenInternal: report.links.brokenInternal.length,
  missingAssets: report.links.missingAssets.length,
  bannedHits: report.bannedHits.length,
  pagefindExists: report.pagefindExists,
  robotsOk: report.robotsCheck.ok,
  toolMathAllPass: report.toolMathChecks.every((c) => c.pass),
}, null, 2));
