/*
 * import-ts-licence.mjs - кладёт собранный список моделей без Editorial в data/ts-licence.json
 * (его читает scripts/lib/ts-licence.mjs). Сбор: D:/Clode_Work_Folder/tools/turbosquid/ts-licence-collect.browser.js
 *
 *   node scripts/import-ts-licence.mjs <ts-licence-raw.json>
 *
 * Принимает только ПОЛНЫЙ сбор (все страницы): неполный список объявил бы Editorial всё, что не успели
 * пройти. Проверка - число номеров против числа «Non-editorial» в поиске TurboSquid (передать --expect N).
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/paths.mjs';

const file = process.argv[2];
const expect = (() => { const i = process.argv.indexOf('--expect'); return i > 0 ? +process.argv[i + 1] : 0; })();
if (!file) { console.log('нужно: node scripts/import-ts-licence.mjs <ts-licence-raw.json> [--expect N]'); process.exit(1); }
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
const ids = [...new Set((raw.rf_ids || []).map(String))].sort((a, b) => a - b);
if (raw.pages < raw.total_pages) { console.log(`сбор неполный: ${raw.pages} из ${raw.total_pages} страниц - не импортирую`); process.exit(1); }
if (expect && ids.length < expect * 0.98) { console.log(`номеров ${ids.length}, ожидалось ~${expect} - не импортирую`); process.exit(1); }
const out = {
  why: 'номера моделей студии с лицензией Royalty Free на TurboSquid (поиск с фильтром Non-editorial); нет в списке - Editorial. Читает scripts/lib/ts-licence.mjs',
  collected: raw.collected, max_id: Math.max(...ids.map(Number)), count: ids.length, rf_ids: ids,
};
fs.writeFileSync(path.join(ROOT, 'data', 'ts-licence.json'), JSON.stringify(out));
console.log(`data/ts-licence.json: ${ids.length} номеров Royalty Free, max_id ${out.max_id}`);
