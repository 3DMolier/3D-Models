/*
 * build-topic-featured.mjs - карта «карточка -> тематические страницы, где она отобрана вручную».
 *
 * ЗАЧЕМ. Тематические страницы /industries/<тема>/ собраны из ручного отбора (scripts/topics/*.mjs).
 * Карточка, попавшая в отбор, должна вести обратно на свою тему строкой «Featured In».
 * Четыре новые темы (drones, maritime, synthetic-data, industrial-equipment) не входят в 13 отраслей
 * чипов «Used In», поэтому без этой карты карточки на них не ссылались вовсе.
 *
 * Пишет data/topic-featured.json: { "<slug>": [{ "dir": "drones", "label": "Drones" }] }.
 * Запуск: node scripts/build-topic-featured.mjs   (после правки любого файла в scripts/topics)
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/paths.mjs';

const dir = path.join(ROOT, 'scripts', 'topics');
const map = {};
let topics = 0;
for (const f of fs.readdirSync(dir).sort()) {
  if (!f.endsWith('.mjs') || f.startsWith('_')) continue;
  const T = (await import(pathToFileURL(path.join(dir, f)).href)).default;
  if (!T?.dir || !fs.existsSync(path.join(ROOT, 'industries', T.dir, 'index.html'))) continue;
  topics++;
  for (const g of T.groups) for (const s of g.slugs) {
    (map[s] ||= []);
    if (!map[s].some(x => x.dir === T.dir)) map[s].push({ dir: T.dir, label: T.label });
  }
}
const sorted = Object.fromEntries(Object.keys(map).sort().map(k => [k, map[k]]));
fs.writeFileSync(path.join(ROOT, 'data', 'topic-featured.json'), JSON.stringify(sorted, null, 1) + '\n');
const per = {};
for (const v of Object.values(sorted)) for (const x of v) per[x.dir] = (per[x.dir] || 0) + 1;
console.log(`тем: ${topics}, карточек в отборе: ${Object.keys(sorted).length}`);
console.log(Object.entries(per).map(([k, n]) => `${k} ${n}`).join(', '));
