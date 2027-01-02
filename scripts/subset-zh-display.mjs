// Rebuilds the small Noto Serif SC file used for large Chinese headings.
// Run after `npm run build` whenever a Chinese heading or demo line changes:
//   node scripts/subset-zh-display.mjs          fetch a new subset
//   node scripts/subset-zh-display.mjs --check  report missing characters
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'parse5';

const font = 'src/assets/fonts/noto-serif-sc-display.woff2';
const glyphs = 'src/assets/fonts/noto-serif-sc-display.txt';
// Lines the demos write into display type after the page has loaded.
const dynamic = [
  'src/lib/content-agent.ts', 'src/lib/price-review.ts',
  'src/components/home/YuyeDemo.astro', 'src/components/home/PriceCheck.astro',
];
const wanted = new Set();
const collect = (text) => {
  for (const character of text) if (/[\p{Script=Han}\u2018-\u201d\u2026\u3001-\u301f\uff01-\uff5e]/u.test(character)) wanted.add(character);
};
const textOf = (node) => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(textOf).join('');
const visit = (node) => {
  const classes = node.attrs?.find(({ name }) => name === 'class')?.value.split(/\s+/) ?? [];
  if (['h1', 'h2', 'h3'].includes(node.nodeName) || classes.includes('display-line')) collect(textOf(node));
  for (const child of node.childNodes ?? []) visit(child);
};
for (const entry of await readdir('dist/zh', { recursive: true })) {
  if (entry.endsWith('.html')) visit(parse(await readFile(join('dist/zh', entry), 'utf8')));
}
for (const file of dynamic) collect(await readFile(file, 'utf8'));

const text = [...wanted].sort().join('');
if (process.argv.includes('--check')) {
  const present = new Set(await readFile(glyphs, 'utf8'));
  const missing = [...wanted].filter((character) => !present.has(character));
  if (missing.length) {
    console.error(`Chinese heading font is missing: ${missing.join('')}\nRun node scripts/subset-zh-display.mjs.`);
    process.exit(1);
  }
  console.log(`Chinese heading font covers all ${wanted.size} characters.`);
} else {
  const sheet = new URL('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500');
  sheet.searchParams.set('text', text);
  // The stylesheet lists woff2 only for a browser that supports it.
  const css = await (await fetch(sheet, { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' } })).text();
  const sources = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('woff2'\)/g)];
  if (sources.length !== 1) throw new Error(`Expected one woff2 file, found ${sources.length}.`);
  const file = Buffer.from(await (await fetch(sources[0][1])).arrayBuffer());
  if (file.toString('latin1', 0, 4) !== 'wOF2') throw new Error('The download is not a woff2 font.');
  await writeFile(font, file);
  await writeFile(glyphs, text);
  console.log(`${wanted.size} characters, ${Math.round(file.length / 1024)} KB.`);
}
