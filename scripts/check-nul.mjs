/*
 * check-nul.mjs - защита от обнулённых файлов перед выкладкой (08.12.2026).
 *
 * ЗАЧЕМ. 07.12 и 08.12.2026 компьютер аварийно выключался. После второго сбоя 4 144 файла models/<slug>/index.html
 * на диске остались забиты нулевыми байтами: ежедневная сборка писала карточки в момент сбоя. Если бы публикация
 * ушла, на сайте было бы 4 тыс. пустых страниц. Проверка читает первые байты каждого .html/.xml/.json и падает,
 * если файл пуст или начинается с нулевого байта.
 *
 * Запуск: node scripts/check-nul.mjs   (код выхода 1 - есть повреждённые файлы; восстановить: git checkout HEAD -- <файл>)
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/paths.mjs';

const SKIP = new Set(['node_modules', 'preview']);
let n = 0; const bad = [];
const walk = d => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(html|xml|json)$/.test(e.name)) continue;
    const fd = fs.openSync(p, 'r'); const b = Buffer.alloc(4); const k = fs.readSync(fd, b, 0, 4, 0); fs.closeSync(fd);
    n++;
    if (k === 0 || b[0] === 0) bad.push(path.relative(ROOT, p));
  }
};
walk(ROOT);
console.log(`файлов проверено: ${n}, пустых или с нулями в начале: ${bad.length}`);
for (const f of bad.slice(0, 20)) console.log('  ' + f);
if (bad.length) { console.log('ОСТАНОВЛЕНО: повреждённые файлы. Восстановить из репозитория: git checkout HEAD -- <файл>'); process.exit(1); }
