import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const families = [
  'Manrope:wght@400;500;600;700;800',
  'DM+Sans:wght@400;500;600;700',
  'Fraunces:opsz,wght@9..144,300..700',
  'Instrument+Serif:ital@0;1',
  'Space+Grotesk:wght@400;500;600;700',
].join('&family=');
const url = `https://fonts.googleapis.com/css2?family=${families}&display=swap`;
const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36' } });
if (!res.ok) throw new Error(`Google Fonts CSS request failed: ${res.status}`);
const css = await res.text();

const outCss = [];
const seen = new Map();
const parts = css.split(/\/\*\s*([^*]+?)\s*\*\//).slice(1);
for (let i = 0; i < parts.length; i += 2) {
  const subset = parts[i].trim();
  const block = parts[i + 1];
  if (subset !== 'latin') continue;
  const family = block.match(/font-family:\s*'([^']+)'/)?.[1];
  const style = block.match(/font-style:\s*([^;]+);/)?.[1].trim();
  const weight = block.match(/font-weight:\s*([^;]+);/)?.[1].trim();
  const fontUrl = block.match(/url\((https:[^)]+)\)/)?.[1];
  if (!family || !fontUrl) continue;
  let file = seen.get(fontUrl);
  if (!file) {
    file = `${family.toLowerCase().replace(/\s+/g, '-')}-${style}.woff2`;
    seen.set(fontUrl, file);
    const fontRes = await fetch(fontUrl);
    if (!fontRes.ok) throw new Error(`Font download failed: ${family} ${fontRes.status}`);
    fs.writeFileSync(path.join(root, 'assets/fonts', file), Buffer.from(await fontRes.arrayBuffer()));
  }
  outCss.push(`@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url('./${file}') format('woff2');}`);
}
fs.writeFileSync(path.join(root, 'assets/fonts/fonts.css'), outCss.join('\n') + '\n');
console.log(`Wrote ${outCss.length} font faces, ${seen.size} files`);
