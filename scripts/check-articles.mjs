import fs from 'node:fs';
import path from 'node:path';

const targets = {
  guides: 6000,
  reviews: 5000,
  budget: 3500,
  software: 3500,
  knowledge: 3000,
  stability: 3000,
  troubleshooting: 3000,
  'ai-streaming': 3000,
  risk: 3000,
};

let total = 0;
const deficits = [];
for (const [cat, minT] of Object.entries(targets)) {
  const dir = path.join('src/content/articles', cat);
  for (const f of fs.readdirSync(dir)) {
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    let body = raw
      .replace(/^---[\s\S]*?---/, '')
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`[^`]*`/g, '')
      .replace(/https?:\/\/[^\s)]+/g, '');
    const han = (body.match(/[\u4e00-\u9fff]/g) || []).length;
    total += han;
    if (han < minT) {
      deficits.push({ cat, f, han, minT, need: minT - han });
    }
  }
}
console.log('Total Han:', total, 'Deficits count:', deficits.length);
console.log(JSON.stringify(deficits, null, 2));
