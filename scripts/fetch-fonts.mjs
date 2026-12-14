/**
 * Downloads the Google Fonts woff2 files we use and generates
 * public/fonts/fonts.css so the site serves typography from its own origin
 * (no third-party font requests, faster first paint).
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CSS_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=Plus+Jakarta+Sans:wght@400..800&display=swap';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const OUT = path.resolve('public/fonts');

const res = await fetch(CSS_URL, { headers: { 'User-Agent': UA } });
if (!res.ok) throw new Error(`font css ${res.status}`);
const css = await res.text();

const blocks = css.split('@font-face').slice(1);
const out = [];

for (const raw of blocks) {
  const subsetMatch = raw.match(/^\s*\/\*\s*([a-z-]+)\s*\*\//);
  const subset = subsetMatch ? subsetMatch[1] : 'latin';
  const family = (raw.match(/font-family:\s*'([^']+)'/) || [])[1];
  const style = (raw.match(/font-style:\s*([^;]+);/) || [])[1] || 'normal';
  const weight = (raw.match(/font-weight:\s*([^;]+);/) || [])[1] || '400';
  const url = (raw.match(/url\((https:[^)]+\.woff2)\)/) || [])[1];
  const range = (raw.match(/unicode-range:\s*([^;]+);/) || [])[1];
  if (!family || !url) continue;
  // Only the Latin subsets are needed for this site.
  if (!['latin', 'latin-ext'].includes(subset)) continue;

  const slug = family.toLowerCase().replace(/\s+/g, '-');
  const file = `${slug}-${subset}.woff2`;
  const bin = Buffer.from(await (await fetch(url, { headers: { 'User-Agent': UA } })).arrayBuffer());
  await mkdir(OUT, { recursive: true });
  await writeFile(path.join(OUT, file), bin);
  out.push(`@font-face {
  font-family: '${family}';
  font-style: ${style};
  font-weight: ${weight};
  font-display: swap;
  src: url('/fonts/${file}') format('woff2');${range ? `\n  unicode-range: ${range};` : ''}
}`);
  console.log(`saved ${file} (${(bin.length / 1024).toFixed(0)} KB)`);
}

await writeFile(path.join(OUT, 'fonts.css'), `${out.join('\n\n')}\n`);
console.log(`\nGenerated public/fonts/fonts.css with ${out.length} faces.`);
