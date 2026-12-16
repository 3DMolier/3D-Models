// refresh-sitemaps.mjs - пересборка сайтмапов по РЕАЛЬНЫМ файлам на диске (не по каталогу fc-chunk,
// он отстаёт). Идемпотентно, можно гонять после каждого обновления сайта.
//
// Что делает:
//   1. models-1.xml / models-2.xml  - из фактических папок models/*/ (сплит по 50 000)
//   2. sitemap-categories.xml       - из фактических папок categories/*/ (все 25)
//   3. остальным страничным сайтмапам обновляет <lastmod> на сегодня
//      (image-sitemap-* не трогает - картинки не менялись)
//   4. удаляет пустые сайтмапы и выкидывает их из индекса
//   5. пересобирает sitemap-index.xml и корневой sitemap.xml
//
// Запуск: node scripts/refresh-sitemaps.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import { ROOT } from './lib/paths.mjs';
import { createLastmod } from './lib/lastmod.mjs';
const SM = path.join(ROOT, 'sitemaps');
// Preserve the index date unless the image map itself changes.
const imageBefore = new Map(fs.readdirSync(SM).filter(f => /^image-sitemap-\d+\.xml$/.test(f))
  .map(f => [f, fs.readFileSync(path.join(SM, f))]));
const imageChanged = f => !imageBefore.get(f)?.equals(fs.readFileSync(path.join(SM, f)));
const BASE = 'https://3dmolierstudio.com';
/*
 * lastmod - ДАТА, КОГДА СОДЕРЖИМОЕ ДЕЙСТВИТЕЛЬНО МЕНЯЛОСЬ, а не «сегодня».
 *
 * Здесь стояла текущая дата, и каждая сборка сообщала поисковику, что все
 * 54 527 страниц изменились сегодня. Это неправда: пересборка без правок
 * содержимого ничего не меняет. Если так делать раз за разом, Google
 * перестаёт доверять сигналу - а он у нас единственный способ сказать
 * «вот эта страница правда обновилась».
 *
 * Берём ту же дату, что страница показывает в строке «Updated»:
 * data/site-updated.json. Она двигается ОСОЗНАННО, когда содержимое
 * поменялось, и сайтмап говорит ровно то же, что сама страница.
 */
/*
 * Карты изображений собираются В ТОМ ЖЕ ПРОГОНЕ.
 *
 * Их собирал отдельный скрипт, и звать его забывали: модельные карты были от
 * 3 сентября, а картиночные - от 11 августа. Разошлись на 503 новые модели,
 * которых в картиночных не было вовсе, и 53 свёрнутых адреса, которые в них
 * ещё оставались. Теперь один запуск обновляет обе карты - забыть нечего.
 */
try {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-image-sitemaps.mjs')],
    { stdio: 'inherit' });
} catch (e) {
  console.log('карты изображений собрать не удалось: ' + e.message);
}

/*
 * TODAY - дата этой сборки. Она идёт только туда, где речь о самой сборке;
 * адресам в картах дата приходит из lib/lastmod.mjs, по содержимому страницы.
 *
 * В проверке формата не хватало обратных слешей (`d{4}` вместо `\d{4}`), поэтому
 * условие не срабатывало никогда, и дата всегда бралась как «сегодня» - даже
 * когда data/site-updated.json говорил другое.
 */
const TODAY = (() => {
  try {
    const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'site-updated.json'), 'utf8')).updated;
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  } catch (e) { /* файла нет - падать незачем */ }
  return new Date().toISOString().slice(0, 10);
})();
/*
 * Журналу дат TODAY НЕ передаём. 08.10.2026: страница, изменившаяся в этом
 * прогоне, получала дату из site-updated.json (2026-09-04) - то есть ложную
 * дату в прошлом. Незаметно было, пока изменённые карточки до этого скрипта
 * успевал отметить build-model-sitemaps.mjs; карточки под noindex он
 * пропускает, и 23 812 страниц получили 4 сентября. Изменилась - значит сегодня.
 */
const LM = createLastmod(ROOT);
const LIMIT = 50000;

const dirsWithIndex = sub => fs.readdirSync(path.join(ROOT, sub), { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(ROOT, sub, d.name, 'index.html')))
  .map(d => d.name).sort();

const urlEntry = (loc, cf, pr) =>
  `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LM.lastmodFor(loc)}</lastmod>\n    <changefreq>${cf}</changefreq>\n    <priority>${pr}</priority>\n  </url>`;

const writeUrlset = (file, entries) => {
  fs.writeFileSync(path.join(SM, file),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`, 'utf8');
  console.log(`  ${file}: ${entries.length} URL`);
};

// Страница-перенаправление, оставленная на месте свёрнутой карточки.
const isRedirectStub = p => {
  try { return /http-equiv="refresh"/i.test(fs.readFileSync(p, 'utf8').slice(0, 400)); }
  catch { return false; }
};

// Страница, закрытая от индексации. Звать на неё обход сайтмапом - противоречие:
// карта говорит «индексируй», мета-тег говорит «не индексируй». Поисковик такие
// расхождения запоминает, а мы теряем доверие ко всей карте.
const isNoindex = p => {
  try {
    const h = fs.readFileSync(p, 'utf8');
    const m = h.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i);
    return !!m && /noindex/i.test(m[1]);
  } catch { return false; }
};

// ---- 1. модели ----
// Заглушки в сайтмап НЕ идут. Фильтр стоял только на коллекциях и отраслях, а
// моделей после объединений свёрнуто 28 391 из 86 914 — и мы сами звали обход на
// каждый старый адрес. Для Google это заявка «страница жива, индексируй»: дубли
// держались в выдаче именно поэтому, при том что на самой странице стоит canonical
// на главную карточку. В сайтмапе должны быть только живые карточки.
const allModelDirs = dirsWithIndex('models');
// Карточки под noindex (scripts/lib/index-policy.mjs) в карту не зовём, как и заглушки.
const models = allModelDirs.filter(s => {
  const p = path.join(ROOT, 'models', s, 'index.html');
  return !isRedirectStub(p) && !isNoindex(p);
});
const mEntries = models.map(s => urlEntry(`${BASE}/models/${s}/`, 'monthly', '0.7'));
console.log(`Модели на диске: ${allModelDirs.length}, из них живых: ${models.length}`
  + `, заглушек не включено: ${allModelDirs.length - models.length}`);
// Раскладываем по 10 000 адресов в файл, а не по 50 000. Предел формата -
// 50 000, и в него всё влезало двумя файлами, но Search Console показывает
// охват ПОФАЙЛОВО: при двух файлах видно «столько-то из 27 000 не в индексе»
// и непонятно, какой это кусок каталога. При шести файлах сразу видно, в
// каком сегменте проседает индексация.
const MODELS_PER_FILE = 10000;
const modelFiles = [];
for (let i = 0, n = 1; i < mEntries.length; i += MODELS_PER_FILE, n++) {
  const name = 'sitemap-models-' + n + '.xml';
  writeUrlset(name, mEntries.slice(i, i + MODELS_PER_FILE));
  modelFiles.push(name);
}
// Файлы прошлой раскладки удаляем: иначе рядом останутся старые sitemap-models-2
// с адресами, которых в новой нарезке уже нет.
for (const f of fs.readdirSync(SM)) {
  if (/^sitemap-models-\d+\.xml$/.test(f) && !modelFiles.includes(f)) {
    fs.unlinkSync(path.join(SM, f));
    console.log('  удалён лишний ' + f);
  }
}

// ---- 2. категории (страница 1 каждой) ----
// Отбор как у коллекций и отраслей: без заглушек и без закрытых от индексации.
// 26.08.2026 в карту попадала categories/weapons-tools/ - страница-указатель на
// две новых категории, помеченная noindex. Плюс сам корень раздела /categories/
// в карте не значился, хотя страница появилась: та же дыра, что была у
// /industries/ и которую нашёл Ahrefs.
const allCats = dirsWithIndex('categories');
const cats = allCats.filter(c => {
  const p = path.join(ROOT, 'categories', c, 'index.html');
  return !isRedirectStub(p) && !isNoindex(p);
});
console.log(`Категории на диске: ${allCats.length}, в карту идут: ${cats.length}`);
{
  const entries = [];
  if (fs.existsSync(path.join(ROOT, 'categories', 'index.html'))) {
    entries.push(urlEntry(`${BASE}/categories/`, 'weekly', '0.9'));
  } else {
    console.log('  categories/: корневой страницы нет, в сайтмап не добавляю');
  }
  entries.push(...cats.map(c => urlEntry(`${BASE}/categories/${c}/`, 'weekly', '0.9')));
  writeUrlset('sitemap-categories.xml', entries);
}

// ---- 2б. подкатегории ----
// Отдельным файлом, а не вперемешку с категориями: тем 55, страниц с
// пагинацией больше сотни, и держать их отдельно проще и нам, и при разборе
// отчётов Search Console. Список берём из data/subcategories.json, который
// пишет build-subcategories.mjs, но каждую страницу проверяем на диске: файла
// может не быть, если после правки списка сборку не прогоняли.
{
  const subFile = path.join(ROOT, 'data', 'subcategories.json');
  if (fs.existsSync(subFile)) {
    const subs = JSON.parse(fs.readFileSync(subFile, 'utf8'));
    const entries = [];
    let missing = 0;
    for (const s of subs) {
      for (let p = 1; p <= 1; p++) { // 08.12.2026: /page/N/ под noindex, в карту идёт только первая страница
        const rel = p === 1 ? `categories/${s.cat}/${s.sub}` : `categories/${s.cat}/${s.sub}/page/${p}`;
        if (!fs.existsSync(path.join(ROOT, rel, 'index.html'))) { missing++; continue; }
        entries.push(urlEntry(`${BASE}/${rel}/`, 'weekly', p === 1 ? '0.85' : '0.6'));
      }
    }
    console.log(`Подкатегории: ${subs.length} тем, страниц в карту: ${entries.length}`
      + (missing ? `, не найдено на диске: ${missing}` : ''));
    writeUrlset('sitemap-subcategories.xml', entries);
  } else {
    console.log('Подкатегории: data/subcategories.json нет, пропускаю');
  }
}

// ---- 2а. коллекции и отрасли — тоже из фактических папок ----
// Раньше этим двум файлам правилась только дата, а список URL оставался прежним.
// 06.08.2026 после удаления 23 коллекций-дублей в сайтмапе остались все 20 адресов,
// из которых 17 отдавали 404. Теперь список собирается с диска, как у категорий.
// Страницы-перенаправления в сайтмап не попадают: у 19 старых подборок
// (/collections/best-vehicle-3d-models/ и т.п.) на месте остался только meta
// refresh на новую тему, и звать туда обход незачем. Сама проверка объявлена выше:
// теперь через неё проходят и модели.
for (const [dir, file, freq, prio] of [
  ['collections', 'sitemap-collections.xml', 'weekly', '0.7'],
  ['industries', 'sitemap-industries.xml', 'monthly', '0.6'],
]) {
  const items = dirsWithIndex(dir).filter(x => {
    const p = path.join(ROOT, dir, x, 'index.html');
    return !isRedirectStub(p) && !isNoindex(p);
  });
  // Корень раздела добавляем только если страница действительно есть. У
  // /collections/ она есть, у /industries/ - нет, и до августа 2026 карта звала
  // обход на 404: Ahrefs его там и нашёл.
  const entries = [];
  if (fs.existsSync(path.join(ROOT, dir, 'index.html'))) {
    entries.push(urlEntry(`${BASE}/${dir}/`, freq, prio));
  } else {
    console.log('  ' + dir + '/: корневой страницы нет, в сайтмап не добавляю');
  }
  for (const x of items) {
    entries.push(urlEntry(`${BASE}/${dir}/${x}/`, freq, prio));
    // страницы пагинации темы, если они есть
    const pageDir = path.join(ROOT, dir, x, 'page');
    if (!fs.existsSync(pageDir)) continue;
    for (const n of fs.readdirSync(pageDir).map(Number).filter(n => n > 0).sort((a, b) => a - b)) {
      if (!fs.existsSync(path.join(pageDir, String(n), 'index.html'))) continue;
      // Опустевшие страницы пагинации превращены в перенаправления
      // (redirect-empty-pagination.mjs). Файл на диске есть, но вести на него
      // поисковик нельзя: в сайтмапе должны стоять только конечные адреса.
      if (/http-equiv="refresh"/i.test(fs.readFileSync(path.join(pageDir, String(n), 'index.html'), 'utf8'))) continue;
      continue; // 08.12.2026: /page/N/ под noindex, в карту не идёт
      entries.push(urlEntry(`${BASE}/${dir}/${x}/page/${n}/`, freq, '0.5'));
    }
  }
  writeUrlset(file, entries);
  console.log(`${dir} на диске: ${items.length}  ->  ${file}: ${entries.length} URL`);
}

// ---- 2б. убираем ТЕМАТИЧЕСКИЕ сайтмапы ----
// checkmate/longtail/high-price/top1000 - это ПОДМНОЖЕСТВА models-1/2, они не добавляли
// ни одного нового URL: 174 414 записей на 87 783 уникальных страницы (50% дублей).
// Google URL-ы дедуплицирует, так что краул-бюджет они не жгли, но отчётность в GSC
// путали и размывали сигналы lastmod/priority. Убираем из индекса и с диска.
const OBSOLETE = ['sitemap-models-top1000.xml', 'sitemap-models-checkmate.xml',
  'sitemap-models-high-price.xml', 'sitemap-models-longtail-1.xml', 'sitemap-models-longtail-2.xml'];
for (const f of OBSOLETE) {
  const p = path.join(SM, f);
  if (fs.existsSync(p)) { fs.unlinkSync(p); console.log(`  удалён дублирующий ${f}`); }
}

// ---- 2в. хабы категорий: пересобираем СПИСКОМ С ДИСКА ----
// /categories/<cat>/ уже есть в sitemap-categories.xml - здесь только /page/N/.
//
// Раньше файл собирался один раз и потом лишь фильтровался, поэтому расходился
// с диском в обе стороны: страницы удалённых категорий висели в нём вечно
// (после разделения «Weapons & Tools» - 16 несуществующих URL, то есть 404 для
// обхода), а страницы новых категорий не попадали вовсе (204 URL, включая всю
// пагинацию Weapons и Tools). Теперь список всегда строится заново.
{
  const p = path.join(SM, 'sitemap-category-hubs.xml');
  const CATS_DIR = path.join(ROOT, 'categories');
  const urls = [];
  for (const cat of fs.readdirSync(CATS_DIR).sort()) {
    const pageDir = path.join(CATS_DIR, cat, 'page');
    if (!fs.existsSync(pageDir)) continue;
    const nums = fs.readdirSync(pageDir).map(Number).filter(n => n > 0).sort((a, b) => a - b);
    for (const n of nums) {
      if (!fs.existsSync(path.join(pageDir, String(n), 'index.html'))) continue;
      // Опустевшие страницы пагинации превращены в перенаправления
      // (redirect-empty-pagination.mjs). Файл на диске есть, но вести на него
      // поисковик нельзя: в сайтмапе должны стоять только конечные адреса.
      if (/http-equiv="refresh"/i.test(fs.readFileSync(path.join(pageDir, String(n), 'index.html'), 'utf8'))) continue;
      continue; // 08.12.2026: /page/N/ под noindex, в карту не идёт
      urls.push(`  <url>\n    <loc>${BASE}/categories/${cat}/page/${n}/</loc>\n    <lastmod>${LM.lastmodFor(`/categories/${cat}/page/${n}/`)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.5</priority>\n  </url>`);
    }
  }
  fs.writeFileSync(p, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, 'utf8');
  console.log(`  sitemap-category-hubs.xml: пересобран с диска -> ${urls.length} URL`);
}

/*
 * ---- 3. даты в уже лежащих картах - по содержимому страниц ----
 *
 * Здесь раньше стояла одна строка, из-за которой всё и поехало: каждому адресу
 * в этих картах проставлялось сегодняшнее число. Сайт ежедневно сообщал Google,
 * что изменились все 76 035 адресов. Теперь дата у каждого адреса своя и
 * меняется только вместе с его страницей.
 */
const touch = ['sitemap-main.xml', 'sitemap-category-hubs.xml'];

/*
 * ---- 3а. страницы под noindex из карт убираем ----
 *
 * Все 77 адресов sitemap-browse.xml закрыты метатегом noindex: мы просили
 * Google их обойти и тут же запрещали индексировать. В отчёте они оседают в
 * «не проиндексировано - исключено тегом noindex» и съедают обход. Карту
 * удаляем целиком; сами страницы остаются на месте и доступны по ссылкам.
 */
const browseMap = path.join(SM, 'sitemap-browse.xml');
if (fs.existsSync(browseMap)) {
  fs.unlinkSync(browseMap);
  console.log('  sitemap-browse.xml удалён: все его адреса под noindex');
}
for (const f of touch) {
  const p = path.join(SM, f);
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8');
  let moved = 0;
  const out = s.replace(/<loc>([^<]+)<\/loc>(\s*)<lastmod>[^<]*<\/lastmod>/g, (m, loc, gap) => {
    const d = LM.lastmodFor(loc);
    moved++;
    return `<loc>${loc}</loc>${gap}<lastmod>${d}</lastmod>`;
  });
  fs.writeFileSync(p, out, 'utf8');
  console.log(`  ${f}: дата проставлена по странице, адресов ${moved}`);
}

// ---- 4. чистим пустые сайтмапы ----
for (const f of fs.readdirSync(SM).filter(f => f.endsWith('.xml'))) {
  const s = fs.readFileSync(path.join(SM, f), 'utf8');
  if (!/<loc>/.test(s)) { fs.unlinkSync(path.join(SM, f)); console.log(`  удалён пустой ${f}`); }
}

// ---- 5. индекс ----
// sitemap-priority.xml идёт сразу за главной: это страницы, ради которых
// обход и нужен (рукописный текст или реальные продажи).
const ORDER = ['sitemap-main.xml', 'sitemap-priority.xml', 'sitemap-categories.xml', 'sitemap-subcategories.xml', 'sitemap-category-hubs.xml', 'sitemap-browse.xml',
  'sitemap-collections.xml', 'sitemap-industries.xml', ...modelFiles,
  'image-sitemap-1.xml', 'image-sitemap-2.xml'];
const present = ORDER.filter(f => fs.existsSync(path.join(SM, f)));
const isImg = f => f.startsWith('image-sitemap');
const oldIdx = fs.existsSync(path.join(ROOT, 'sitemap-index.xml')) ? fs.readFileSync(path.join(ROOT, 'sitemap-index.xml'), 'utf8') : '';
const oldLm = f => (oldIdx.match(new RegExp(`${f}</loc>\\s*<lastmod>([^<]+)</lastmod>`)) || [, TODAY])[1];

// Дата карты - самая свежая дата внутри неё, а не дата прогона: если за сутки
// не изменилась ни одна страница, карта честно остаётся вчерашней.
const newestIn = f => {
  try {
    const dates = (fs.readFileSync(path.join(SM, f), 'utf8').match(/<lastmod>(\d{4}-\d{2}-\d{2})/g) || [])
      .map(s => s.slice(9));
    return dates.length ? dates.sort().pop() : TODAY;
  } catch { return TODAY; }
};

const idx = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  present.map(f => `  <sitemap>\n    <loc>${BASE}/sitemaps/${f}</loc>\n    <lastmod>${isImg(f) ? (imageChanged(f) ? TODAY : oldLm(f)) : [oldLm(f), newestIn(f)].sort().pop()}</lastmod>\n  </sitemap>`).join('\n') +
  `\n</sitemapindex>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap-index.xml'), idx, 'utf8');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), idx, 'utf8');
const lmStats = LM.save();
console.log(`\nдаты страниц: без изменений ${lmStats.unchanged}, обновлено ${lmStats.changed}, впервые ${lmStats.seeded}, файла нет ${lmStats.missing}`);
console.log(`sitemap-index.xml + sitemap.xml: ${present.length} сайтмапов`);
