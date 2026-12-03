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
 * Запуск:  node scripts/build-topic-page.mjs            -> preview/military-3d-models/ (вне git)
 *          node scripts/build-topic-page.mjs --live     -> industries/military-defense/ (только по слову основателя)
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/paths.mjs';
import { isEditorial } from './lib/ts-licence.mjs';

const LIVE = process.argv.includes('--live');
const BASE = 'https://3dmolierstudio.com';
const URL_PATH = '/industries/military-defense/';
const SRC = path.join(ROOT, 'industries', 'military-defense', 'index.html');
const OUT_DIR = LIVE ? path.join(ROOT, 'industries', 'military-defense') : path.join(ROOT, 'preview', 'military-3d-models');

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
const GROUPS = [
  { id: 'combat-aircraft', h: 'Fighter jets and bombers',
    more: ['/categories/aircraft/fighter-jets/', 'All fighter jets'],
    text: 'Fixed-wing combat aircraft are the models people zoom in on, so the things to check are panel lines, landing gear bays and the cockpit. Our fighters are modelled with the gear, canopy and control surfaces as separate objects with pivots in the right place, which is what you need for a take-off shot or a walk-around in a trainer. Texture sets are 4K or 8K. Polygon counts run from about 95,000 for the Gripen to 1.6 million for the B-2, so check the figure under each picture before you plan a real-time scene.',
    slugs: ['stealth-multirole-fighter-f-35-lightning-ii-1211595', 'fighter-f-16-fighting-falcon-us-air-force-1046102', 'f-22-raptor-3d-model-1066396', 'stealth-bomber-b-2-spirit-1127231', 'attack-aircraft-a-10-thunderbolt-ii-1112752', 'fighter-eurofighter-typhoon-1084737', 'fighter-aircraft-saab-jas-39-gripen-1078094', 'boeing-b52-stratofortress-strategic-bomber-1610999'] },
  { id: 'helicopters-transport', h: 'Helicopters and transport aircraft',
    more: ['/categories/aircraft/helicopters/', 'All helicopters'],
    text: 'Utility and attack helicopters, tiltrotors and airlifters. These are the workhorses of training scenes: troop insertion, medevac, cargo drops, refuelling. Rotor hubs and blades are separate so they can be spun or folded, and cargo doors and ramps open on the models that say so in the name, such as the C-17 with its cargo door open.',
    slugs: ['sikorsky-uh-60-black-hawk-us-military-utility-helicopter-1085902', 'ah-64d-apache-longbow-1091351', 'us-army-transport-helicopter-ch-47-chinook-1214635', 'military-transport-aircraft-v-22-osprey-1093058', 'lockheed-c-130-hercules-us-military-transport-aircraft-1121545', 'airbus-a400m-atlas-turboprop-military-transport-aircraft-1605777', 'boeing-c17-globemaster-iii-cargo-door-open-1892082', 'attack-helicopter-bell-ah-1z-viper-929526'] },
  { id: 'armor', h: 'Tanks and armored vehicles',
    more: ['/categories/military-vehicles/', 'All military vehicles'],
    text: 'Main battle tanks, infantry carriers, rocket artillery and trucks. Tracked vehicles are heavy by nature: every track link and road wheel is real geometry, which is why the T-72B3 passes 1.3 million polygons. If you need the turret to traverse and the suspension to work without building the rig yourself, look for "Rigged" in the model name. Most vehicles exist in several paint schemes (desert, woodland camo, plain green) as separate listings.',
    slugs: ['m1-abrams-3d-model-1031832', 't-72b3-soviet-main-battle-tank-1123019', 'interim-armored-vehicle-stryker-m1126-1107927', 'amphibious-armoured-personnel-carrier-btr-80-1043061', 'humvee-m1151-desert-1106487', 'm142-himars-multiple-rocket-launcher-desert-1848575', 'mpv-4x4-bushmaster-camo-1305577', 'us-military-cargo-truck-m35a2-camo-1062741'] },
  { id: 'naval', h: 'Warships and submarines',
    more: ['/categories/ships/naval-ships/', 'All naval ships'],
    text: 'Destroyers, amphibious ships, cutters, landing craft and submarines, built from open-source references to real-world length and beam. Surface ships include deck equipment, radar masts and weapon mounts as separate objects. Submarines are exterior models: hull, sail, planes and propulsor. For a fleet scene, the collections section has multi-ship sets sold as one product.',
    slugs: ['arleigh-burke-destroyer-porter-ddg-78-1157592', 'zumwalt-class-destroyer-us-stealth-ship-1098036', 'uss-america-lha-6-1574355', 'san-antonio-class-amphibious-transport-dock-1652261', 'coast-guard-cutter-jacob-poroo-sentinel-class-ship-1329543', 'virginia-class-submarine-ssn-774-1105313', 'us-nuclear-submarine-ohio-class-1174270', 'landing-craft-utility-class-1627-2-1033497'] },
  { id: 'missiles-air-defense', h: 'Missiles, artillery and air defense',
    more: ['/categories/weapons/missiles-rockets/', 'All missiles and rockets'],
    text: 'Shoulder-fired launchers, anti-ship missiles, towed howitzers and complete air defense batteries. The "battle position" and "set" models include the launcher, the round and the support equipment arranged as deployed, which saves scene-building time for explainer animations and news graphics.',
    slugs: ['anti-tank-missile-fgm-148-javelin-set-1125497', 'fim-92-stinger-set-1116334', 'terminal-high-altitude-area-defense-thaad-battle-position-1232884', 'nasams-missile-system-ready-to-attack-1965702', 'russian-s-400-triumf-air-defense-system-vehicle-1238168', 'battle-position-howitzer-m777-155mm-desert-3d-model-1311902', 'agm-84-harpoon-missile-1393841', 'hypersonic-missile-agm-183a-arrw-1918598'] },
  { id: 'unmanned', h: 'Drones and unmanned systems',
    more: ['/categories/aircraft/drones/', 'All drones and UAVs'],
    text: 'Unmanned aircraft, from the MQ-9 Reaper and the RQ-4 Global Hawk to small tactical reconnaissance drones. These models are lighter than crewed aircraft (the Reaper is under 40,000 polygons), which makes them the easiest military assets to drop into a real-time scene or a large synthetic-data batch.',
    slugs: ['unmanned-combat-air-vehicle-mq-9-reaper-uav-961845', 'rq-4-global-hawk-uav-997299', 'combat-drone-tai-anka-s-1912204', 'aai-rq-7-shadow-uav-969532'] },
];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const kPoly = n => !n ? '' : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : Math.round(n / 1000) + 'k';
const texOf = r => { const t = (r.specs?.textureSizes || [])[0] || ''; const m = /^(\d+)x/.exec(t); return m ? (Number(m[1]) >= 8192 ? '8K' : Number(m[1]) >= 4096 ? '4K' : Number(m[1]) >= 2048 ? '2K' : m[1] + 'px') : ''; };
const nameOf = r => String(r.name).replace(/\s+3D Model$/i, '');
const lic = r => (isEditorial(r.id, r.brand) ? 'Editorial' : 'Royalty Free');

const missing = [];
for (const g of GROUPS) g.items = g.slugs.map(s => { const r = bySlug.get(s); if (!r) missing.push(s); return r; }).filter(Boolean);
if (missing.length) { console.error('нет в данных:\n' + missing.join('\n')); process.exit(1); }
const picked = GROUPS.flatMap(g => g.items);

// Главный кадр карточки иногда крупный план. Здесь - ручная замена на кадр, где модель видна целиком.
const SHOT = {
  "fighter-eurofighter-typhoon-1084737": "/assets/img/topic/military/1084737.webp",
  "fighter-aircraft-saab-jas-39-gripen-1078094": "/assets/img/topic/military/1078094.webp",
  "fighter-f-16-fighting-falcon-us-air-force-1046102": "/assets/img/topic/military/1046102.webp",
  "sikorsky-uh-60-black-hawk-us-military-utility-helicopter-1085902": "/assets/img/topic/military/1085902.webp",
  "ah-64d-apache-longbow-1091351": "/assets/img/topic/military/1091351.webp",
  "military-transport-aircraft-v-22-osprey-1093058": "/assets/img/topic/military/1093058.webp",
  "attack-helicopter-bell-ah-1z-viper-929526": "/assets/img/topic/military/929526.webp",
  "boeing-b52-stratofortress-strategic-bomber-1610999": "/assets/img/topic/military/1610999.webp",
  "boeing-c17-globemaster-iii-cargo-door-open-1892082": "/assets/img/topic/military/1892082.webp",
  "zumwalt-class-destroyer-us-stealth-ship-1098036": "/assets/img/topic/military/1098036.webp",
  "virginia-class-submarine-ssn-774-1105313": "/assets/img/topic/military/1105313.webp"
};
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
const FACTS = [
  [floor10(cnt(/helicopter/i, ['aircraft'])) + '+', 'helicopters'],
  [floor10(cnt(/submarine/i, ['ships'])) + '+', 'submarines'],
  [floor10(cnt(/missile|rocket/i, ['weapons', 'military-vehicles', 'vehicles'])) + '+', 'missiles and launchers'],
  [floor10(cnt(/\btanks?\b/i, ['military-vehicles', 'weapons', 'collections-sets'])) + '+', 'tanks and tank sets'],
];

const TITLE = 'Military 3D Models: Aircraft, Tanks, Warships and Missiles | 3D Molier';
const DESC = 'Hand-picked military 3D models from the 3D Molier studio: fighter jets, helicopters, tanks, warships, submarines, missiles and drones. Real-world scale, with polygon counts and licence for each.';
const H1 = 'Military 3D Models';

const table = `<div class="tp-table-wrap"><table class="tp-table">
<thead><tr><th>Model</th><th>Polygons</th><th>Textures</th><th>Certification</th><th>Licence</th><th>Price</th></tr></thead>
<tbody>
${picked.map(r => `<tr><td><a href="/models/${r.slug}/">${esc(nameOf(r))}</a></td><td>${r.specs?.polygons ? r.specs.polygons.toLocaleString('en-US') : '-'}</td><td>${texOf(r) || '-'}</td><td>${/checkmate|stemcell/i.test(r.cert || '') ? esc(r.cert) : '-'}</td><td>${lic(r)}</td><td>$${r.price}</td></tr>`).join('\n')}
</tbody></table></div>`;

const FAQ = [
  ['Are these models game-ready?', `Not out of the box, and we would rather say so. They are built as high-detail hero assets: the lightest model on this page is ${polys[0].toLocaleString('en-US')} polygons and the heaviest is ${polys[polys.length - 1].toLocaleString('en-US')}. For a real-time engine, plan to reduce the mesh or build LODs. The geometry is clean quads and triangles, so decimation and retopology behave predictably.`],
  ['Can I use a model of a real aircraft or tank in a commercial project?', `Check the licence first. ${edCount} of the ${picked.length} models on this page are listed as Editorial Uses Only, because they show real hardware made by a named manufacturer. Editorial covers news, documentary, education and training material. It does not cover advertising or products for sale. The <a href="/license/">licence page</a> explains both licences with examples.`],
  ['Are the models built to real-world scale?', 'Yes. Scenes are set up in centimetres and the model matches the dimensions of the real object, so a tank parked next to a helicopter is the right size without rescaling. That is the main reason simulation teams use them.'],
  ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
  ['Can you build a vehicle or system that is not in the catalog?', 'Yes. The studio takes custom orders, including variants of an existing model: a different paint scheme, an opened hatch, a simplified version for real time. Use the <a href="/custom-order/">custom order form</a> and name the model you want to start from.'],
];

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
      <div class="section-label">Military &amp; Defense</div>
      <h1 class="cat-page-h1 ind-h1-mb">${H1}</h1>
      <div class="tp-prose">
        <p>This page is a hand-picked selection of ${picked.length} military models from the 3D Molier studio catalog: combat aircraft, helicopters, armor, warships, missile systems and drones. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>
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
        <div class="tp-use"><h3>Training and simulation</h3><p>Scale and hierarchy matter most. Every model is in centimetres at real size, and moving parts (turrets, rotors, ramps, control surfaces) are separate objects with pivots set. See <a href="/industries/simulation/">simulation models</a>.</p></div>
        <div class="tp-use"><h3>Film, broadcast and news graphics</h3><p>Use the models as they are. 4K textures and full exterior detail hold up in close shots. For news and documentary, an Editorial licence is enough.</p></div>
        <div class="tp-use"><h3>Games and real-time</h3><p>Budget time for optimisation. Start with the lighter assets (drones, missiles, the Gripen) or ask us for a reduced version of the model you need.</p></div>
        <div class="tp-use"><h3>Synthetic data for computer vision</h3><p>Accurate silhouettes and real proportions are what detection models learn from. For dataset-scale use, see <a href="/data-licensing/">data licensing</a>, which covers terms a marketplace licence does not.</p></div>
      </div>
    </div>
  </section>

  <section class="page-section" id="licence">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-h2 section-h2--mb24">Licence: read this before a commercial project</h2>
      <div class="tp-prose">
        <p>Military hardware is almost always a real product from a real manufacturer, and marketplaces list such models as <b>Editorial Uses Only</b>. On this page that applies to ${edCount} of the ${picked.length} models. Editorial use covers news, commentary, documentary, education, training material and portfolio work. It does not cover advertising, merchandise or anything offered for sale.</p>
        <p>Models that do not show a branded product are <b>Royalty Free</b>: buy once and use in commercial work. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>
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

  <section class="page-section">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-h2 section-h2--mb24">Browse the rest of the military catalog</h2>
      <div class="ind-cat-list"><a href="/categories/military-vehicles/" class="ind-cat-link">Military vehicles</a><br><a href="/categories/aircraft/fighter-jets/" class="ind-cat-link">Fighter jets</a><br><a href="/categories/aircraft/helicopters/" class="ind-cat-link">Helicopters</a><br><a href="/categories/aircraft/drones/" class="ind-cat-link">Drones and UAVs</a><br><a href="/categories/ships/naval-ships/" class="ind-cat-link">Naval ships</a><br><a href="/categories/ships/submarines/" class="ind-cat-link">Submarines</a><br><a href="/categories/weapons/missiles-rockets/" class="ind-cat-link">Missiles and rockets</a><br><a href="/collections/military/" class="ind-cat-link">Military collections (multi-model sets)</a></div>
      <div class="flex gap-3 flex-wrap" style="margin-top:20px">
        <a href="/custom-order/" class="btn-primary">Request a custom model</a>
        <a href="/contact/" class="btn-ghost">Contact the studio</a>
      </div>
    </div>
  </section>
</main>`;

// ── сборка из живой страницы как из образца (шапка, подвал, стили) ──
let h = fs.readFileSync(SRC, 'utf8');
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
