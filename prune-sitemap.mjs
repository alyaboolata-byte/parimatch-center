import fs from 'node:fs';

const file = 'public/sitemap.xml';
const xml = fs.readFileSync(file, 'utf8');
const priority = new Set(['ru', 'en']);
const locales = new Set(['ru','pl','en','pt','uk','hi','uz','kk','tg','de','it','es','tr','az','hy','ro-MD','fr']);
const blocks = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
const keep = blocks.filter((block) => {
  const match = block.match(/<loc>([^<]+)<\/loc>/);
  if (!match) return false;
  const parts = new URL(match[1]).pathname.split('/').filter(Boolean);
  if (!parts.length || !locales.has(parts[0])) return false;
  return priority.has(parts[0]) || parts.length === 1;
});
const next = xml.replace(/<url>[\s\S]*?<\/url>/g, '').replace('</urlset>', `${keep.join('\n')}\n</urlset>`);
fs.writeFileSync(file, next);
console.log(`Focused sitemap: ${blocks.length} -> ${keep.length}`);
