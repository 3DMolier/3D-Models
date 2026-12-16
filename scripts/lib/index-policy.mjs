/*
 * index-policy.mjs - какие карточки просим Google индексировать, и чья дата
 * изменения стоит в разметке. Обе правки сидят за выключателем
 * data/index-policy.json: ежедневная публикация в 11:30 не должна выкатить их
 * сама, пока основатель не увидел примеры.
 *
 * ПОЧЕМУ NOINDEX. 08.10.2026 разобрали провал выдачи: страницы в индексе есть
 * (из 20 случайных карточек 14 «Submitted and indexed»), но сайт целиком то
 * показывают, то нет - 04.08 выключили, 26-30.09 включили на позиции ~10,
 * 01.10 опять выключили, в дни спам-апдейта Google. Ручной меры нет. Профиль
 * сайта - 37 683 карточки, у 2 733 рукописный текст, остальные собраны из
 * шаблона с уникальностью ~26%, показы когда-либо получали 5 209. Под такой
 * профиль и пишется политика против массового контента. Шаблонные карточки без
 * спроса закрываем от индекса, страницы остаются для людей и ссылок.
 *
 * ПРАВИЛО. Карточка индексируется, если есть хоть одно доказательство ценности:
 *   - рукописное описание (hand_desc в записи);
 *   - показы в Google когда-либо (data/search-evidence.json - только растёт);
 *   - продаж на TurboSquid не меньше min_sales.
 * Напишет ночная смена текст - карточка вернётся в индекс сама.
 *
 * ДАТА ИЗМЕНЕНИЯ. До этой правки dateModified и строка «Updated ...» на всех
 * карточках были одной константой из data/site-updated.json, а карта сайта
 * говорила другое. С page_dates дата берётся из data/page-lastmod.json - того же
 * журнала, что и <lastmod>, подробности в scripts/lib/lastmod.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './paths.mjs';

const read = (f, dflt) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8')); } catch { return dflt; } };

/*
 * ПРАВИЛО С 30.11.2026 (аудит reports/3dmolierstudio.com-audit). Ночная смена
 * дописала текст почти всем карточкам, и условие «есть hand_desc» открыло весь
 * каталог - 38 077 из 38 077. Google при этом держит в индексе ~1 тыс.: массовый
 * текст ценности не доказывает. Поэтому hand_desc_counts: false, и открыты только
 * карточки с внешним доказательством:
 *   - сейчас в индексе Google (data/gsc-indexed.json - выгрузка Search Console);
 *   - показы в Google когда-либо (data/search-evidence.json);
 *   - ролик (model-video-page.json, video-card-links.json);
 *   - своя галерея со студии, которой нет на TurboSquid (model-gallery.json);
 *   - продаж на TurboSquid не меньше min_sales.
 */
/*
 * ПРАВИЛО С 08.12.2026 (разбор reports/site-audit-2026-12-08.md, добро основателя «сжимай индекс»).
 * 6 015 открытых карточек - всё ещё много для домена без ссылок: в индексе Google 739, а по выборке у
 * большинства открытых продаж 0-2. Сжимаем до карточек с сильным доказательством:
 *   - сейчас в индексе Google; ведут внешние ссылки; ролик; продаж не меньше min_sales (30);
 *   - ручной отбор тематической страницы (data/topic-featured.json) - на карточку ведёт наша сильная страница.
 * Выключатели в data/index-policy.json:
 *   evidence_counts  - «показы когда-либо» открывают карточку (теперь false: показ в 2026 году ничего не доказывает);
 *   gallery_counts   - своя галерея открывает карточку (теперь false: кадры студии те же, что на TurboSquid);
 *   featured_counts  - ручной отбор темы открывает карточку (true);
 *   broken_image_closes - карточка с неработающей главной картинкой (data/broken-images.json) закрыта до починки.
 * Откат к правилу 30.11: evidence_counts и gallery_counts true, featured_counts и broken_image_closes false, min_sales 20.
 */
export const POLICY = Object.assign({ enabled: false, min_sales: 3, page_dates: false, hand_desc_counts: true,
  evidence_counts: true, gallery_counts: true, featured_counts: false, broken_image_closes: false }, read('index-policy.json', {}));
const evidence = new Set(read('search-evidence.json', { slugs: [] }).slugs || []);
const keysOf = o => new Set(Object.keys((o && o.links) || o || {}));
// Проверенный список существующих карточек с поисковым спросом.
const keep = new Set(read('index-keep.json', []));
const indexedNow = new Set(read('gsc-indexed.json', { slugs: [] }).slugs || []);
const withVideo = new Set([...keysOf(read('model-video-page.json', {})), ...keysOf(read('video-card-links.json', {}))]);
const ownGallery = keysOf(read('model-gallery.json', {}));
// Карточки, на которые ведут наши внешние ссылки (старый сайт github.io и др.) - фаза 3 аудита 30.11.2026.
const linkedFrom = new Set(read('external-links.json', { slugs: [] }).slugs || []);

const featured = keysOf(read('topic-featured.json', {}));
const brokenImage = new Set(read('broken-images.json', { slugs: [] }).slugs || []);

export function isIndexable(r) {
  if (!POLICY.enabled) return true;
  if (POLICY.hand_desc_counts && (Array.isArray(r.hand_desc) ? r.hand_desc.length : r.hand_desc)) return true;
  if (POLICY.broken_image_closes && brokenImage.has(r.slug)) return false;
  if (keep.has(r.slug) || indexedNow.has(r.slug) || (POLICY.evidence_counts && evidence.has(r.slug))) return true;
  if (withVideo.has(r.slug) || (POLICY.gallery_counts && ownGallery.has(r.slug)) || linkedFrom.has(r.slug)) return true;
  if (POLICY.featured_counts && featured.has(r.slug)) return true;
  return Number(r.sales || 0) >= POLICY.min_sales;
}

/* Дата из журнала lastmod для карточки, или null, если журнала нет/выключено. */
let lm = null;
export function pageDate(slug) {
  if (!POLICY.page_dates) return null;
  if (!lm) lm = read('page-lastmod.json', {});
  const v = lm['models/' + slug + '/index.html'];
  return v ? (Array.isArray(v) ? v[0] : v.date) : null;
}

/* Отметка в начале страницы - её ищут сборщики карт сайта (читают первые байты). */
export const NOINDEX_META = '<meta name="robots" content="noindex, follow">';
export const isNoindexHead = h => h.includes('name="robots" content="noindex');
