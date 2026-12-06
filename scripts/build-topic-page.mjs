/*
 * build-topic-page.mjs - сильная тематическая страница (образец: Military 3D Models).
 *
 * ЗАЧЕМ. Разбор 03.12.2026: старый сайт github.io из ~120 страниц с написанными
 * разделами получает из Google больше показов, чем студия с 38 тыс. карточек.
 * Нынешняя /industries/military-defense/ - 158 слов и шесть «лучших моделей»,
 * среди которых стрела викинга, робот-курьер и перочинный нож.
 * Эта страница - ручной отбор моделей по группам, свой текст и таблица
 * характеристик из данных карточек (того, чего нет на TurboSquid одной страницей).
 *
 * Тема - файл scripts/topics/<имя>.mjs (отбор моделей, тексты, свои кадры).
 *
 * Запуск:  node scripts/build-topic-page.mjs --topic military          -> preview/<preview>/ (вне git)
 *          node scripts/build-topic-page.mjs --topic military --live   -> industries/<dir>/ (только по слову основателя)
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/paths.mjs';
import { isEditorial } from './lib/ts-licence.mjs';

const LIVE = process.argv.includes('--live');
const ti = process.argv.indexOf('--topic');
const TOPIC = ti > 0 ? process.argv[ti + 1] : 'military';
const T = (await import('./topics/' + TOPIC + '.mjs')).default;
const BASE = 'https://3dmolierstudio.com';
const URL_PATH = '/industries/' + T.dir + '/';
const OWN = path.join(ROOT, 'industries', T.dir, 'index.html');
// Новая страница (адреса ещё нет): шапку, подвал и стили берём у страницы T.template и меняем адреса на свои.
const NEW_PAGE = !fs.existsSync(OWN);
const SRC = NEW_PAGE ? path.join(ROOT, 'industries', T.template, 'index.html') : OWN;
const OUT_DIR = LIVE ? path.join(ROOT, 'industries', T.dir) : path.join(ROOT, 'preview', T.preview);

// ── данные ──
const dir = path.join(ROOT, 'data', 'records');
let all = [];
for (const f of fs.readdirSync(dir)) {
  if (!/^records-\d+\.json$/.test(f)) continue;
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  all = all.concat(Array.isArray(j) ? j : Object.values(j));
}
const bySlug = new Map(all.map(r => [r.slug, r]));

// ── ручной отбор ──
const GROUPS = T.groups;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const kPoly = n => !n ? '' : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : Math.round(n / 1000) + 'k';
const texOf = r => { const t = (r.specs?.textureSizes || [])[0] || ''; const m = /^(\d+)x/.exec(t); return m ? (Number(m[1]) >= 8192 ? '8K' : Number(m[1]) >= 4096 ? '4K' : Number(m[1]) >= 2048 ? '2K' : Number(m[1]) >= 1000 ? '1K' : m[1] + 'px') : ''; };
const nameOf = r => String(r.name).replace(/\s+3D Model$/i, '');
const lic = r => (isEditorial(r.id, r.brand) ? 'Editorial' : 'Royalty Free');

const missing = [];
for (const g of GROUPS) g.items = g.slugs.map(s => { const r = bySlug.get(s); if (!r) missing.push(s); return r; }).filter(Boolean);
if (missing.length) { console.error('нет в данных:\n' + missing.join('\n')); process.exit(1); }
const picked = GROUPS.flatMap(g => g.items);

// Главный кадр карточки иногда крупный план. Здесь - ручная замена на кадр, где модель видна целиком.
const SHOT = T.shot || {};
function mainShot(r) { return SHOT[r.slug] || r.image; }
function img(r, alt) {
  const o = mainShot(r);
  if (o.startsWith('/')) return `<img src="${esc(o)}" alt="${esc(alt)}" width="800" height="450" decoding="async" loading="lazy">`;
  const p = 'https://wsrv.nl/?url=' + o.replace(/^https?:\/\//, '');
  const u = w => esc(p + '&w=' + w + '&output=webp&q=75');
  return `<img src="${u(400)}" srcset="${u(400)} 400w, ${u(800)} 800w" sizes="(max-width: 640px) 90vw, 400px" data-orig="${esc(o)}" onerror="var o=this.getAttribute('data-orig');if(o&&this.src!=o){this.removeAttribute('srcset');this.src=o}else if(window.handleImageError)handleImageError(this)" alt="${esc(alt)}" width="800" height="450" decoding="async" loading="lazy" data-placeholder="/assets/og/3d-molier-og.jpg">`;
}
function card(r) {
  const bits = [kPoly(r.specs?.polygons) && kPoly(r.specs.polygons) + ' polygons', texOf(r) && texOf(r) + ' textures', r.has_rig && 'rigged', lic(r)].filter(Boolean).join(' · ');
  return `<a href="/models/${r.slug}/" class="model-card">
      ${img(r, nameOf(r) + ' 3D model')}
      <div class="model-card-body">
        <div class="model-card-name">${esc(nameOf(r))}</div>
        <div class="tp-spec">${esc(bits)}</div>
        <div class="model-card-price">$${r.price}</div>
      </div>
    </a>`;
}

// ── факты из данных ──
const edCount = picked.filter(r => isEditorial(r.id, r.brand)).length;
const edShare = Math.round(100 * picked.filter(r => isEditorial(r.id, r.brand)).length / picked.length);
const polys = picked.map(r => r.specs?.polygons).filter(Boolean).sort((a, b) => a - b);
const cnt = (re, cats) => all.filter(r => cats.includes(r.category) && re.test(r.name)).length;
const floor10 = n => Math.floor(n / 10) * 10;
const ctx = { picked, polys, edCount, edShare, cnt, floor10, all };
const FACTS = T.facts(ctx);

const TITLE = T.title, DESC = T.desc, H1 = T.h1;


const FAQ = T.faq(ctx);
// Дата обновления: день сборки. Пересобирать страницу только при настоящей правке содержания.
const UPDATED = new Date().toISOString().slice(0, 10);
const UPDATED_TEXT = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const main = `<main class="cat-main" id="main-content">
<style>
.tp-spec{font-size:12px;color:#6b7280;margin:2px 0 4px}
.tp-grid{grid-template-columns:repeat(auto-fill,minmax(290px,1fr))}
.tp-grid .model-card img{height:auto;aspect-ratio:16/9;object-fit:contain;background:#f7f7f7}
.tp-prose{max-width:820px;font-size:16px;line-height:1.7;color:#333}
.tp-prose p{margin:0 0 14px}
.tp-toc{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.tp-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:24px 0 0;max-width:820px}
.tp-fact{background:#fff;border:1px solid #e5e5e5;border-radius:10px;padding:14px 16px}
.tp-fact b{display:block;font-size:24px;color:#111}
.tp-fact span{font-size:13px;color:#6b7280}
.tp-group-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}
.tp-more{font-size:14px;white-space:nowrap}
.tp-table-wrap{overflow-x:auto;border:1px solid #e5e5e5;border-radius:10px;background:#fff}
.tp-table{width:100%;border-collapse:collapse;font-size:14px}
.tp-table th,.tp-table td{padding:9px 12px;text-align:left;border-bottom:1px solid #eee;white-space:nowrap}
.tp-table td:first-child{white-space:normal;min-width:240px}
.tp-table th{background:#f5f5f5;font-weight:600}
.tp-uses{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.tp-use{background:#fff;border:1px solid #e5e5e5;border-radius:10px;padding:18px}
.tp-use h3{margin:0 0 8px;font-size:17px}
.tp-use p{margin:0;font-size:14.5px;line-height:1.6;color:#444}
.tp-faq h3{font-size:17px;margin:22px 0 6px}
.tp-by{font-size:13px;color:#6b7280;margin-top:14px}
</style>

  <section class="page-section page-section--border-bottom">
    <div class="max-w-7xl mx-auto">
      <div class="section-label">${T.label}</div>
      <h1 class="cat-page-h1 ind-h1-mb">${H1}</h1>
      <div class="tp-prose">
${T.intro(ctx)}
      </div>
      <div class="tp-toc">${GROUPS.map(g => `<a class="chip" href="#${g.id}">${esc(g.h)}</a>`).join(' ')} <a class="chip" href="#licence">Licence</a></div>
      <div class="tp-facts">${FACTS.map(([n, l]) => `<div class="tp-fact"><b>${n}</b><span>${l} in the full catalog</span></div>`).join('')}</div>
      <p class="tp-by">By 3D Molier studio · Updated ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
    </div>
  </section>
${GROUPS.map(g => `
  <section class="page-section" id="${g.id}">
    <div class="max-w-7xl mx-auto">
      <div class="tp-group-head"><h2 class="section-h2">${esc(g.h)}</h2><a class="tp-more ind-cat-link" href="${g.more[0]}">${esc(g.more[1])} &rarr;</a></div>
      <div class="tp-prose"><p>${g.text}</p></div>
      <div class="model-grid tp-grid">
${g.items.map(card).join('\n')}
      </div>
    </div>
  </section>`).join('\n')}

  <section class="page-section page-section--border-bottom">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-h2 section-h2--mb24">Which model fits which job</h2>
      <div class="tp-uses">
${T.uses.map(([h3, p]) => `        <div class="tp-use"><h3>${h3}</h3><p>${p}</p></div>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="page-section" id="licence">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-h2 section-h2--mb24">${T.licenceTitle}</h2>
      <div class="tp-prose">
${T.licence(ctx)}
      </div>
    </div>
  </section>

  <section class="page-section page-section--border-bottom">
    <div class="max-w-7xl mx-auto tp-faq">
      <h2 class="section-h2 section-h2--mb24">Questions buyers ask</h2>
      <div class="tp-prose">
${FAQ.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${a}</p>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="page-section page-section--border-bottom" id="studio">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-h2 section-h2--mb24">Who made these models</h2>
      <div class="tp-prose">
        <p>Every model on this page was built by hand at 3D Molier International, a 3D modelling studio founded by Andrey Simonenko. The studio began in architectural visualization in 2003 and has worked only on stock 3D models since 2007. About 1,000 artists work through its production platform to one written standard, and each model passes technical and visual quality control by people before release. No generative AI is used in the geometry, textures or renders. More on the <a href="/about/">about page</a> and in the <a href="/model-standards/">production standard</a>.</p>
        <p>Page updated: <time datetime="${UPDATED}">${UPDATED_TEXT}</time></p>
      </div>
    </div>
  </section>

  <section class="page-section">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-h2 section-h2--mb24">${T.browseTitle}</h2>
      <div class="ind-cat-list">${T.browse.map(([u, t]) => `<a href="${u}" class="ind-cat-link">${t}</a>`).join('<br>')}</div>
      <div class="flex gap-3 flex-wrap" style="margin-top:20px">
        <a href="/custom-order/" class="btn-primary">Request a custom model</a>
        <a href="/contact/" class="btn-ghost">Contact the studio</a>
      </div>
    </div>
  </section>
</main>`;

// ── сборка из живой страницы как из образца (шапка, подвал, стили) ──
let h = fs.readFileSync(SRC, 'utf8');
if (NEW_PAGE) {
  h = h.split('/industries/' + T.template + '/').join('/industries/' + T.dir + '/');
  h = h.replace(/("position": 3, "name": ")[^"]*(")/, (x, p, q) => p + H1 + q);
}
const a = h.indexOf('<main'), b = h.indexOf('</main>') + 7;
h = h.slice(0, a) + main + h.slice(b);
h = h.replace(/<title>[\s\S]*?<\/title>/, () => '<title>' + esc(TITLE) + '</title>');
for (const re of [/(<meta name="description" content=")[^"]*(")/, /(<meta property="og:description" content=")[^"]*(")/, /(<meta name="twitter:description" content=")[^"]*(")/])
  h = h.replace(re, (x, p, q) => p + esc(DESC) + q);
for (const re of [/(<meta property="og:title" content=")[^"]*(")/, /(<meta name="twitter:title" content=")[^"]*(")/])
  h = h.replace(re, (x, p, q) => p + esc(TITLE) + q);
// ItemList -> отобранные модели
const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: H1, url: BASE + URL_PATH, numberOfItems: picked.length,
  itemListElement: picked.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: nameOf(r), url: BASE + '/models/' + r.slug + '/' })) };
let replaced = 0;
h = h.replace(/<script type="application\/ld\+json">\s*(\{[\s\S]*?\})\s*<\/script>/g, (x, j) => {
  if (!/"@type":\s*"ItemList"/.test(j) || /"@graph"/.test(j)) return x;
  replaced++; return '<script type="application/ld+json">' + JSON.stringify(itemList) + '</script>';
});
if (!LIVE) h = h.replace(/<meta name="robots"[^>]*>/, '').replace('</title>', '</title>\n<meta name="robots" content="noindex, nofollow">');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'index.html'), h);
const words = main.replace(/<style[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log(`${LIVE ? 'LIVE' : 'preview'}: ${path.join(OUT_DIR, 'index.html')} | моделей ${picked.length} | слов ${words} | Editorial ${edShare}% | ItemList заменён: ${replaced} | факты: ${FACTS.map(f => f.join(' ')).join(', ')}`);
console.log(picked.filter(r => !r.specs?.polygons || !texOf(r)).map(r => 'нет полигонов/текстур: ' + r.slug).join('\n'));
