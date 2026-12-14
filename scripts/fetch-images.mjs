/**
 * Downloads openly licensed photographs of Nigerian dishes from the Openverse
 * aggregator (Wikimedia Commons / Flickr CC) and writes optimised WebP files
 * into public/images. Run once: `node scripts/fetch-images.mjs`.
 *
 * Attribution for every file is written to public/images/CREDITS.json and is
 * surfaced in the site footer.
 */
import { execFile } from 'node:child_process';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';

const run = promisify(execFile);
const OUT_DIR = path.resolve('public/images');
const TMP_DIR = path.resolve('.tmp-images');

const TARGETS = [
  { key: 'hero', query: 'nigerian jollof rice plate', w: 1600, h: 1200, minWidth: 1200 },
  { key: 'story-1', queries: ['nigerian woman cooking', 'african cooking pot fire', 'cooking soup pot africa'], w: 1000, h: 1250, minWidth: 700 },
  { key: 'story-2', query: 'african market spices pepper', w: 1000, h: 1000, minWidth: 800 },
  { key: 'jollof', query: 'jollof rice', w: 900, h: 700, minWidth: 700 },
  { key: 'egusi', query: 'egusi soup pounded yam', w: 900, h: 700, minWidth: 700 },
  { key: 'suya', queries: ['suya', 'barbecue skewers', 'grilled meat skewers', 'kebab skewers grill'], w: 900, h: 700, minWidth: 450 },
  { key: 'peppersoup', query: 'pepper soup goat meat', w: 900, h: 700, minWidth: 700 },
  { key: 'puffpuff', queries: ['puff puff', 'fried dough balls', 'doughnut balls'], w: 900, h: 700, minWidth: 400 },
  { key: 'plantain', query: 'fried plantain dodo', w: 900, h: 700, minWidth: 600 },
  { key: 'eforiro', queries: ['efo riro', 'spinach stew african', 'nigerian vegetable soup'], w: 900, h: 700, minWidth: 450 },
  { key: 'ofada', queries: ['ofada rice', 'rice and stew nigeria', 'local rice plate'], w: 900, h: 700, minWidth: 450 },
  { key: 'moimoi', query: 'moi moi bean pudding', w: 900, h: 700, minWidth: 600 },
  { key: 'akara', queries: ['akara', 'bean fritters', 'acarajé fritters'], w: 900, h: 700, minWidth: 400 },
  { key: 'grilledfish', queries: ['grilled tilapia', 'grilled fish plate', 'roast fish african'], w: 900, h: 700, minWidth: 450 },
  { key: 'zobo', query: 'zobo hibiscus drink', w: 900, h: 700, minWidth: 500 },
  { key: 'chapman', queries: ['fruit punch glass', 'cocktail drink glass', 'hibiscus iced tea glass', 'soda drink glass'], w: 900, h: 700, minWidth: 400 },
  { key: 'amala', query: 'amala ewedu soup', w: 900, h: 700, minWidth: 500 },
  { key: 'smallchops', query: 'small chops samosa spring rolls', w: 900, h: 700, minWidth: 500 },
  { key: 'beer', queries: ['beer bottle glass', 'lager beer bottle', 'cold beer bottles table'], w: 900, h: 700, minWidth: 400 },
  { key: 'stout', queries: ['stout beer glass', 'dark beer glass', 'black beer bottle'], w: 900, h: 700, minWidth: 400 },
  { key: 'palmwine', queries: ['palm wine', 'palm wine calabash', 'toddy palm drink', 'coconut palm wine'], w: 900, h: 700, minWidth: 400 },
  { key: 'wine', queries: ['red wine bottle glass', 'wine bottle table', 'red wine glass'], w: 900, h: 700, minWidth: 400 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function search(query) {
  const url = new URL('https://api.openverse.org/v1/images/');
  url.searchParams.set('q', query);
  url.searchParams.set('page_size', '12');
  url.searchParams.set('license_type', 'commercial');
  url.searchParams.set('mature', 'false');
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'AsaKitchenBuild/1.0' },
  });
  if (!res.ok) throw new Error(`search failed ${res.status}`);
  const json = await res.json();
  return json.results || [];
}

function pick(results, target) {
  const scored = results
    .filter((r) => r.url && /\.(jpe?g|png)$/i.test(r.url))
    .map((r) => {
      const w = r.width || 0;
      const h = r.height || 0;
      const ratio = w && h ? w / h : 1;
      let score = 0;
      if (w >= target.minWidth) score += 40;
      score += Math.min(w / 60, 30);
      score += ratio > 1.15 && ratio < 2.4 ? 25 : ratio >= 0.9 && ratio <= 1.15 ? 12 : 0;
      return { r, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored[0]?.r;
}

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'AsaKitchenBuild/1.0 (image fetch for restaurant site)' },
  });
  if (!res.ok) throw new Error(`download ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(TMP_DIR, { recursive: true });
  let credits = {};
  try {
    credits = JSON.parse(await readFile(path.join(OUT_DIR, 'CREDITS.json'), 'utf8'));
  } catch {
    credits = {};
  }

  // `--only a,b,c` limits the run to specific keys (used to top up images).
  const onlyArg = process.argv.find((arg) => arg.startsWith('--only='));
  const only = onlyArg ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()) : [];
  const targets = only.length ? TARGETS.filter((target) => only.includes(target.key)) : TARGETS;

  for (const target of targets) {
    try {
      let chosen = null;
      let usedQuery = target.query || '';
      for (const query of target.queries || [target.query]) {
        usedQuery = query;
        try {
          const results = await search(query);
          chosen = pick(results, target);
        } catch (err) {
          console.log(`  retry ${target.key} "${query}": ${err.message}`);
          chosen = null;
        }
        if (chosen) break;
        await sleep(350);
      }
      if (!chosen) {
        console.log(`SKIP ${target.key}: no candidate`);
        await sleep(400);
        continue;
      }
      const raw = path.join(TMP_DIR, `${target.key}.img`);
      await download(chosen.url, raw);
      const out = path.join(OUT_DIR, `${target.key}.webp`);
      await run('convert', [
        raw,
        '-auto-orient',
        '-resize',
        `${target.w}x${target.h}^`,
        '-gravity',
        'center',
        '-extent',
        `${target.w}x${target.h}`,
        '-strip',
        '-quality',
        '80',
        out,
      ]);
      credits[target.key] = {
        title: chosen.title || usedQuery,
        creator: chosen.creator || 'Unknown',
        license: `${chosen.license || 'unknown'}${chosen.license_version ? ` ${chosen.license_version}` : ''}`,
        source: chosen.foreign_landing_url || chosen.url,
        file: `/images/${target.key}.webp`,
      };
      console.log(`OK   ${target.key} <- ${chosen.title} (${chosen.width}x${chosen.height})`);
    } catch (err) {
      console.log(`FAIL ${target.key}: ${err.message}`);
    }
    await sleep(400);
  }

  await writeFile(path.join(OUT_DIR, 'CREDITS.json'), JSON.stringify(credits, null, 2));
  console.log(`\nSaved ${Object.keys(credits).length} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
