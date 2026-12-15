/*
 * render-card.mjs - СТРАНИЦА КАК ФУНКЦИЯ ОТ ЗАПИСИ.
 *
 * Этап 2 плана «Пересборка страниц из единой записи».
 *
 * ЗАЧЕМ. Сейчас одну карточку рисуют вразнобой: обвязку копирует
 * build-new-cards.mjs, содержимое собирает card-content.mjs, поверх ходит
 * apply-card-upgrade.mjs, а расхождения потом чинят двенадцать правил
 * apply-taxonomy.mjs. Категория в таблице и категория в ответе FAQ - это
 * ДВА разных места, поэтому они и разъезжались.
 *
 * Здесь всё рисуется из одной записи. «В таблице одно, в ответе другое»
 * становится невозможным по построению: значение берётся из одного поля.
 *
 * ЧТО ЭТОТ МОДУЛЬ НЕ ДЕЛАЕТ. Не пишет файлы и не ходит по каталогу models.
 * Он чистый: запись на входе, строка HTML на выходе. Запись файлов - дело
 * этапа 3, где сборка идёт в теневую папку и сравнивается с нынешней.
 *
 * ИСПОЛЬЗУЕТ. card-content.mjs - там выверенные тексты: правила PBR, лицензия
 * по бренду, военные обороты, американское написание. Переписывать их заново
 * значило бы завести второй экземпляр той же логики, то есть ровно ту беду,
 * от которой мы уходим.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  esc, catSlug, description, specTable, faqBlock, dateLine, pageSchema, productSchema, nativeOf,
} from './card-content.mjs';
import { INDUSTRY_NAME, useLabel } from './lib/industries.mjs';
import { brandOf, brandById } from './lib/brands.mjs';
import { isEditorial } from './lib/ts-licence.mjs';

import { ROOT } from './lib/paths.mjs';
import { isIndexable, pageDate, NOINDEX_META } from './lib/index-policy.mjs';
import { versionFacts, mainFacts, factsHtml } from './lib/version-facts.mjs';
import { imgAttrs, preloadHref, isTs, sponsorLinks } from './lib/thumbs.mjs';
const SITE = 'https://3dmolierstudio.com';
/*
 * «Featured In» (07.12.2026): карточка из ручного отбора тематической страницы ведёт обратно на эту страницу.
 * Карту пишет scripts/build-topic-featured.mjs. Файла нет - блока нет, карточка собирается как раньше.
 */
const TOPIC_FEATURED = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'topic-featured.json'), 'utf8')); } catch { return {}; }
})();
/*
 * Главный снимок через прокси шириной 800 (13.11.2026): в рамке он 311 px на телефоне (плотность 2) и 744 px
 * на компьютере. Без srcset: галерея (site.js) меняет кадр через src, а srcset бы его перебивал.
 * Полный кадр 1920 остаётся в data-orig - его берёт просмотр во весь экран.
 */
const HERO_W = 800;

/*
 * Подписи версий из данных (фаза 5, ОК основателя 10.11.2026) выпускаются частями: включение сразу меняет ~17 тыс.
 * карточек, а потолок ежедневной публикации 5 000. Список выпущенных - data/version-facts-released.json
 * ({ all, ids }), пополняет scripts/release-version-facts.mjs из ежедневной публикации. all: true - для всех.
 */
let VF = null;
export const versionFactsOn = id => {
  if (!VF) {
    const f = path.join(ROOT, 'data', 'version-facts-released.json');
    VF = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { all: false, ids: {} };
  }
  return !!(VF.all || (VF.ids && VF.ids[String(id)]));
};

// ── обвязка: шапка и подвал из единственного источника ──────────────────────
// Правило репо: хедер и футер правятся только в partials/. Читаем их оттуда,
// а не копируем из соседней карточки, как делал build-new-cards.mjs.
const HEADER = fs.readFileSync(path.join(ROOT, 'partials', 'header.html'), 'utf8').trim();
const FOOTER = fs.readFileSync(path.join(ROOT, 'partials', 'footer.html'), 'utf8').trim();

// Метка версии стилей - из главной страницы. Зашитое число возвращалось при
// каждой пересборке и отправляло посетителю старые стили; так уже трижды было.
const ASSET_V = (fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
  .match(/styles\.min\.css\?v=(\d+)/) || [, '1'])[1];

/*
 * Дата обновления страниц. Берётся из файла, а не из «сегодня»: иначе каждый
 * прогон переписывал бы все 54 тысячи страниц новой датой, даже если в них
 * ничего не изменилось, - и сборка перестала бы быть воспроизводимой.
 * Двигать её надо осознанно, когда содержимое действительно поменялось.
 * Сейчас на всех живых страницах стоит 2026-08-20 - день последней правки.
 */
const SITE_UPDATED = (() => {
  const f = path.join(ROOT, 'data', 'site-updated.json');
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')).updated;
  return '2026-08-20';
})();
const SITE_UPDATED_HUMAN = new Date(SITE_UPDATED)
  .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
/*
 * Счётчик Google Analytics - тот же, что на главной, в каталоге и в категориях.
 * 02.09.2026 пересборка карточек из единой записи (коммит 381884873a86) его
 * потеряла: старые карточки несли его в разметке, а новый генератор не вписывал.
 * Шесть недель визиты на карточки (с Pinterest, из Google, откуда угодно) не
 * считались вовсе - нашлось 14.10.2026 при разборе Pinterest. Вписывается здесь,
 * в генераторе, иначе следующая пересборка снова его сотрёт.
 * В сравнение содержимого для lastmod он не входит (lib/lastmod.mjs).
 */
export const GA_TAG = `<!-- Google tag (gtag.js) --><script async src="https://www.googletagmanager.com/gtag/js?id=G-GDY5KTLBP1"></script><script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-GDY5KTLBP1');
</script>`;
const humanDate = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
// Дата изменения конкретной страницы: из журнала lastmod, если включено
// page_dates (см. lib/index-policy.mjs), иначе прежняя общая.
const updatedOf = r => pageDate(r.slug) || SITE_UPDATED;

/**
 * Запись -> объект `f`, который понимает card-content.mjs.
 * Это единственное место перевода: дальше по коду поля записи не встречаются.
 */
export function toContentFields(r) {
  const s = r.specs || null;
  return {
    /*
     * Рукописное описание, если оно есть. Его писала ночная смена, и оно
     * ЛУЧШЕ сгенерированного - поэтому идёт первым, а заготовка остаётся
     * запасной. Раньше текст жил только в файле страницы и был затёрт при
     * переходе на сборку из записи; теперь он в записи и переживёт пересборку.
     */
    handDesc: (r.hand_desc && r.hand_desc.length) ? selfLicence(selfPrice(r.hand_desc, r.price), r.brand) : null,
    cert: r.cert || '',
    /*
     * Марка нужна тексту, а не только строке лицензии: у брендовой модели
     * лицензия редакционная, и фраза о применении не имеет права называть
     * рекламу. Без этого поля card-content вынужден был угадывать марку по
     * названию заново.
     */
    brand: r.brand || null,
    editorial: r.editorial !== undefined ? !!r.editorial : !!r.brand,
    days: r.days_in_sales || 0,
    /*
     * Число покупок. Нужно прозе: с 07.10.2026 возраст листинга называется
     * вместе с продажами - «на продаже с 2017, 11 покупателей». Порог 10 продаж
     * стоит в card-content: ниже него число не называется, потому что у
     * медианной модели каталога их две-четыре и фраза работала бы против нас.
     */
    sales: Number(r.sales || r.total_sales || 0),
    // Настоящая дата публикации из отчёта TurboSquid. Ей верят и проза, и
    // разметка, и строка «On sale since» - вместо вычисления по дням в продаже.
    published: r.date || '',
    // Признак анимации: снят со страниц, в источниках данных его нет.
    animated: !!r.animated,
    // Отрасли отдаём СЛАГАМИ - ровно так, как они лежат в записи. Подписи
    // выводит card-content через industriesOf; переводить их здесь значило бы
    // завести второе место, где решается, как называется отрасль.
    industries: r.industries || [],
    /*
     * У брендовой модели лицензия Editorial Uses Only, а в ключевых фразах из
     * листинга встречалось «apple tv for advertising» - чип прямо советовал то,
     * что лицензия запрещает. Найдено основателем 26.10.2026 на Airbus A320
     * (там - в рукописном тексте); в ключах таких карточек было 19.
     */
    keywords: (r.keywords && r.keywords.length ? r.keywords : (r.seo_keywords || []))
      .filter(k => !((r.editorial || r.brand) && /advertis/i.test(k))),
    sub: r.subcategory || '',
    // Назначения выводятся из отраслей и категории, а не из колонки Excel:
    // на карточке это «film & TV VFX», «game assets», а в Excel лежат
    // «visualization», «advertising» - другой словарь и другой смысл.
    uses: (r.industries || []).map(i => useLabel(i, r.category)).filter(Boolean),
    // card-content ищет среди вариантов слово rigged, значит ждёт СПИСОК имён,
    // а не их количество. Отдаём имена членов семьи.
    variants: (r.family || []).map(v => v.name),
    // Есть ли марка у каждой версии семьи - тем же правилом, что ставит лицензию у собственной записи версии
    // (build-model-records: brandOf(имя) || brandById(номер)). Нужно строке License: у склеенной карточки
    // бывают версии с маркой (Editorial) и без неё (Royalty Free) - замечание основателя 10.11.2026.
    // 02.12.2026: признак Editorial версии - по данным TurboSquid, марка - запасное правило.
    variantBrands: (r.family || []).map(v => isEditorial(v.id, brandOf(v.name || '') || brandById(v.id))),
    specs: s ? {
      polygons: s.polygons, vertices: s.vertices, geometry: s.geometry,
      textures: s.textures, textureSizes: s.textureSizes || [],
      unwrappedUVs: s.unwrappedUVs || '', dimensions: s.dimensions || '', formats: s.formats || [],
    } : null,
    // Размер оригинала из Википедии (фаза 3) - отдельно от specs: это не замер модели
    realSize: r.real_size || null,
    /*
     * Риг по данным студии или кабинета TurboSquid (фаза 5). Строки «Current version» и «Rigged versions» смотрели
     * только на слово Rigged в названии, а плитка версии с подписью «rigged» говорила бы обратное. Только у
     * выпущенных карточек - вместе с подписями, иначе таблица сменится сразу на тысячах страниц.
     */
    selfRig: versionFactsOn(r.id) && !!(r.self_spec && r.self_spec.rig),
    variantRig: versionFactsOn(r.id) && (r.family || []).some(v => v.spec && v.spec.rig),
  };
}

/*
 * Показываемый снимок. У новой модели превью может ещё не быть - студийный сайт
 * чинится. Пустой src заставляет браузер запросить саму страницу вместо
 * картинки, а пустой og:image это негодная разметка. Ставим заглушку сайта.
 */
// liveShot переводит просроченные подписанные адреса s3 в студийные и
// выбрасывает мёртвый /uploads/files/ - см. его описание ниже. У 220 карточек
// главный кадр лежал именно подписанной ссылкой и не открывался ни на
// странице, ни в og:image.
export const heroImg = r => liveShot(r.image) || PLACEHOLDER;

/*
 * Уменьшенная копия студийного снимка.
 *
 * ЗАЧЕМ. Студия отдаёт кадр 1200x1200 весом 303 КБ. Им же рисовалась миниатюра
 * галереи размером 108 пикселей - и так двенадцать раз на странице: около
 * 3,9 МБ картинок ради полосы превью. Посетитель на телефоне платит за это
 * трафиком и ожиданием, а видит те же 108 пикселей.
 *
 * У студии есть готовые копии по высоте: h100 (2 КБ), h200 (5 КБ), h400
 * (12 КБ). Больших нет - h500 и выше отдают 404, проверено.
 *
 * ЧТО КУДА:
 *   главный снимок  - ОРИГИНАЛ. Это продающая картинка над сгибом, ей нужна
 *                     резкость, и h400 на экране с двойной плотностью мылит;
 *   миниатюры       - h200: показываются в 108 пикселей, запас двукратный;
 *   плитки соседей
 *   и версий        - h400: показываются около 220x150;
 *   увеличенный вид - ОРИГИНАЛ, он грузится только по щелчку.
 *
 * Чужих адресов (TurboSquid, i.ytimg) не трогаем: у них таких копий нет.
 */
/*
 * УМЕНЬШИТЕЛЬ ВЫКЛЮЧЕН. Один флаг, чтобы вернуть - одной строкой.
 *
 * Сервис копий на студии сломан. Замер 05.09.2026, по одному запросу с
 * повтором:
 *     оригинал /assets/        95-98% отдаётся
 *     копия /images/h400/      18%
 *     копия /images/h200/      30%
 * Отказ приходит не ошибкой, а СРЫВОМ соединения - сервер молчит до
 * таймаута. Поэтому запасной адрес в onerror не спасает: на зависание
 * обработчик не срабатывает, и посетитель видит пустую рамку сколь угодно
 * долго.
 *
 * Решение основателя: пустая рамка хуже медленной картинки, а починка может
 * занять недели. Пока сервис не работает, отдаём оригиналы - они тяжелее, но
 * они видны.
 *
 * ЧТОБЫ ВЕРНУТЬ: поставить RESIZER_WORKS = true, пересобрать записи и
 * карточки. Адреса копий строятся тем же кодом, менять больше нечего.
 * Такой же флаг есть в build-category-hubs.mjs - переключать оба вместе.
 */
const RESIZER_WORKS = false;

const STUDIO = 'https://www.3dmolier-studio.com/assets/';
export const studioSize = (url, tag) => {
  const u = String(url || '');
  if (!u.startsWith(STUDIO)) return u;
  if (!RESIZER_WORKS) return u;
  return 'https://www.3dmolier-studio.com/images/' + tag + '/assets/' + u.slice(STUDIO.length);
};

/*
 * ЖИВОЙ АДРЕС КАДРА. В записях лежат три поколения адресов, и два из них
 * не отдают картинку вовсе:
 *
 *   1. s3.3dmolier.com/assetsN/<папка>/<файл>.jpg?X-Amz-...  - 166 650 кадров.
 *      Это подписанная ссылка со сроком жизни в час, подписанная в августе.
 *      Сейчас она мертва целиком. Но путь после имени корзины совпадает с
 *      путём на живом хосте один в один, поэтому адрес переводится: отбросить
 *      подпись и подставить студийный хост. Проверено на выборке - переводятся
 *      все до единого.
 *
 *   2. 3dmolier-studio.com/uploads/files/<число>_<Имя>_NNN.jpg - 42 644 кадра.
 *      До октября отдавал 502 и по http, и по https, и такие кадры
 *      выбрасывались. 16.10.2026 студия их вернула: из 150 случайных адресов
 *      146 отдали картинку (97%, как у /assets/), 145 разных - не заглушка.
 *      Показываем, переводя на https (страница https, http-картинку браузер
 *      заблокирует). У 2 282 карточек это вся галерея - до сих пор была пустой.
 *      Вернуть отсев: UPLOADS_LIVE = false.
 *
 * Возвращает пустую строку, если кадр показывать нельзя.
 */
const UPLOADS_LIVE = true;
export const liveShot = (url) => {
  const u = String(url || '');
  if (!u) return '';
  const s3 = u.match(/^https?:\/\/s3\.3dmolier\.com\/assets\d*\/(.+?)(\?|$)/);
  if (s3) return STUDIO + s3[1];
  if (u.includes('/uploads/files/')) return UPLOADS_LIVE ? u.replace(/^http:\/\//, 'https://') : '';
  return u;
};


/*
 * Описание приходит одной строкой, а на странице оно тремя абзацами: сплошной
 * текст на десять предложений никто не читает. Режем по границам предложений на
 * три примерно равные части - ровно так это выглядит на живых страницах.
 *
 * Точку внутри чисел и сокращений не трогаем: делим только там, где за точкой
 * идёт пробел и заглавная буква.
 */
export function descParagraphs(text, per = 3) {
  /*
   * Экранируем ЗДЕСЬ - в точке, где текст становится разметкой.
   *
   * Раньше описание приходило уже экранированным из card-content, и голова
   * страницы экранировала его второй раз: «Containers & Storage» в мета-тегах
   * превращалось в «Containers &amp;amp; Storage». Теперь описание собирается
   * обычным текстом, а каждый потребитель экранирует его один раз у себя.
   */
  const sentences = esc(String(text)).split(/(?<=\.)\s+(?=[A-Z0-9])/).filter(Boolean);
  /*
   * По три предложения в абзаце - так разбиты живые страницы: шесть
   * предложений дают два абзаца, одиннадцать - четыре. Прежнее правило «всегда
   * три абзаца» расходилось с живыми на 15% страниц.
   * Остаток из одного предложения не оставляем отдельным абзацем: он читается
   * как оборванная мысль. Его добирает предыдущий.
   */
  const out = [];
  for (let i = 0; i < sentences.length; i += per) out.push(sentences.slice(i, i + per));
  if (out.length > 1 && out[out.length - 1].length < 2) {
    const tail = out.pop();
    out[out.length - 1].push(...tail);
  }
  return out.map(g => '<p class="mp-desc-text">' + g.join(' ') + '</p>').join('');
}

/*
 * Рукописное описание - абзацы автора, как он их разбил.
 *
 * Разбивать его по три предложения, как сгенерированное, нельзя: человек
 * ставит границы абзаца по смыслу, и машинная нарезка сломает ритм.
 * Экранируем здесь - в точке, где текст становится разметкой, ровно один раз.
 */
export function handParagraphs(paras) {
  return (paras || [])
    .map(p => '<p class="mp-desc-text">' + esc(String(p)) + '</p>')
    .join('');
}

/*
 * Цена карточки в рукописном тексте. Ночная смена пишет цену из справки, а
 * следующий отчёт TurboSquid её меняет: 26.10.2026 на Danaus Plexippus Butterfly
 * в тексте стояло $79, в характеристиках и FAQ - $89, и так у 16 карточек.
 * Фраза, которая НАЧИНАЕТ предложение словами «At $X» или «Priced at $X», говорит
 * о самой карточке - ставим туда текущую цену. «The static model at $119» и
 * «from $79 to $179» - цены версий, их не трогаем.
 */
export function selfPrice(paras, price) {
  if (!price) return paras;
  // «At $199 the rigged build ...», «At $29 each» - про версию или штуку, не трогаем
  return paras.map(p => String(p).replace(
    /(^|[.!?] )(At|Priced at) \$\d[\d,]*(?![\d,])(?!,? (?:the (?:rigged|static|animated|fur|textured|low|version|build|variant)|each|apiece|per\b|for the))/g,
    (m, a, b) => a + b + ' $' + price));
}

/*
 * Лицензия в рукописном тексте брендовой карточки. Ночная смена берёт лицензию
 * со страницы, а страница меняется только при пересборке. Когда список марок
 * растёт, тексты, написанные раньше, обещают Royalty Free модели, которая уже
 * Editorial: 09.11.2026 после расширения brands.mjs таких описаний нашлось 104
 * («carries a Royalty Free license», «buyers can use it royalty free»).
 * В данных они вычищены; здесь - чтобы новые не доходили до страницы.
 *
 * Убираем предложение целиком: лицензию писатель ставит отдельной фразой, рядом
 * обычно год и цена, которые и так есть в характеристиках. Предложение, которое
 * само говорит Editorial («Editorial Uses Only rather than royalty free»),
 * оставляем. Первое предложение первого абзаца не трогаем: по его первым словам
 * проверка [17] в validate-data находит рукопись на странице.
 */
export function selfLicence(paras, brand) {
  if (!brand) return paras;
  const out = [];
  paras.forEach((p, pi) => {
    const ss = String(p).split(/(?<=[.!?])\s+(?=[A-Z0-9"$])/);
    const keep = ss.filter((s, si) => (pi === 0 && si === 0)
      || !(/royalty[\s-]*free/i.test(s) && !/Editorial/i.test(s)));
    if (keep.length === ss.length) out.push(p);
    else if (keep.length) out.push(keep.join(' '));
  });
  return out;
}

/** Показываемое имя: у склеенной карточки - имя семьи, у обычной - своё. */
export const nm = r => r.display_name || r.name;

/** Устойчивое число из строки: одна и та же запись всегда даёт один вариант. */
export const seedOf = s => {
  let h = 0;
  const v = String(s);
  for (let i = 0; i < v.length; i++) h = (h * 31 + v.charCodeAt(i)) >>> 0;
  return h;
};

/*
 * Форматы в заголовке и описании для поисковика - решение основателя 26.10.2026,
 * по образцу free3d («Couch Sofa 3D Model - .obj .max»): люди ищут «... 3d model fbx».
 * Набор тот же, что в строке Formats характеристик (nativeOf от того же имени): у
 * «Rigged for Maya» - только Maya, у многоформатной - короткие имена по спросу.
 *
 * Выключатель data/title-formats.json. Правка задевает заголовок КАЖДОЙ карточки,
 * а ежедневная сборка останавливается на 5 000 изменённых, поэтому включается он
 * только вместе с публикацией большой правки (publish-big-change.mjs).
 */
let TITLE_FMT = false;
try {
  TITLE_FMT = !!JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'title-formats.json'), 'utf8')).enabled;
} catch (e) { TITLE_FMT = false; }
const TITLE_FMT_ORDER = ['FBX', 'OBJ', '3ds Max', 'Blender', 'C4D', 'Maya', 'glTF', 'USDz'];
const NATIVE_SHORT = [[/^3ds Max/, '3ds Max'], [/^Maya/, 'Maya'], [/^Blender/, 'Blender'], [/^Cinema 4D/, 'Cinema 4D']];
const TITLE_MAX = 70;

export function titleFormats(name) {
  const nat = nativeOf(name);
  if (nat.formats) return { multi: true, list: TITLE_FMT_ORDER };
  const hit = NATIVE_SHORT.find(([re]) => re.test(nat.native));
  return { multi: false, list: [hit ? hit[1] : nat.native] };
}

/** Заголовок с форматами: берём их по порядку, пока строка не длиннее TITLE_MAX; минимум два (или один родной). */
export function formatTitle(base, price, name) {
  const tail = (price ? ' - $' + price : '') + ' | 3D Molier';
  const { multi, list } = titleFormats(name);
  const min = multi ? 2 : 1;
  let n = min;
  while (n < list.length && (base + ' - ' + list.slice(0, n + 1).join(', ') + tail).length <= TITLE_MAX) n++;
  return base + ' - ' + list.slice(0, n).join(', ') + tail;
}

/*
 * Описание для выдачи: первое предложение рукописного текста задумано как сниппет
 * (до 158 знаков), его не режем. Фраза про форматы дописывается, только если
 * влезает следом целиком; иначе описание прежнее.
 */
export function formatDescription(text, name) {
  const { multi, list } = titleFormats(name);
  const sfx = multi ? ' Available in ' + list.slice(0, 5).join(', ') + ' and more.' : ' Native ' + list[0] + ' file.';
  const first = (text.match(/^.*?[.!?](?=\s|$)/) || [text])[0];
  if ((first + sfx).length <= 160) return (first + sfx).trim();
  if (first.length <= 160) return first.trim();
  return cutAtWord(text, 155);
}

/* 30.11.2026: раньше резали ровно на 155 знаке - у 88% карточек сниппет обрывался посреди слова («...go into the rais»). */
export function cutAtWord(text, max) {
  if (text.length <= max) return text.trim();
  const cut = text.slice(0, max - 1);
  const sp = cut.lastIndexOf(' ');
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:\-]+$/, '') + '…';
}

/** Голова страницы: заголовок, соцразметка, стили, разметка schema.org. */
export function head(r, desc, schema) {
  const url = SITE + '/models/' + r.slug + '/';
  /*
   * «3D Model» приписываем, только если его нет в самом названии. Иначе
   * получалось «1 Euro Coin Espana 3D Model 3D Model» - у 18 страниц из
   * пятисот в выборке, то есть примерно у двух тысяч по каталогу.
   */
  const base0 = nm(r);
  const base = /3d\s+models?\s*$/i.test(base0) ? base0 : base0 + ' 3D Model';
  const title = TITLE_FMT ? formatTitle(base, r.price, nm(r)) : base + (r.price ? ' - $' + r.price : '') + ' | 3D Molier';
  const social = base + ' | 3D Molier';
  const plain = desc.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const short = TITLE_FMT ? formatDescription(plain, nm(r)) : cutAtWord(plain, 155);
  return `<head>
<meta charset="UTF-8">
${isIndexable(r) ? '' : NOINDEX_META + '\n'}<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(short)}">
<meta property="og:type" content="product">
<meta property="og:title" content="${esc(social)}">
<meta property="og:description" content="${esc(short)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="3D Molier Models">
<meta property="og:image" content="${esc(heroImg(r))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(social)}">
<meta name="twitter:description" content="${esc(short)}">
<meta name="twitter:image" content="${esc(heroImg(r))}">
${isTs(heroImg(r)) ? `<link rel="preconnect" href="https://wsrv.nl">
<link rel="preload" as="image" href="${preloadHref(heroImg(r), { w: HERO_W })}" fetchpriority="high">
` : ''}<link rel="dns-prefetch" href="https://p.turbosquid.com">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<link rel="preload" href="/assets/fonts/font-13.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/critical-fonts.css?v=${ASSET_V}">
<link rel="stylesheet" href="/assets/css/styles.min.css?v=${ASSET_V}">
<link rel="stylesheet" href="/assets/css/model-pages.min.css?v=${ASSET_V}">
<link rel="stylesheet" href="/assets/css/fonts.css?v=${ASSET_V}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="/assets/css/fonts.css?v=${ASSET_V}"></noscript>
${schema}
${GA_TAG}
</head>`;
}


const PLACEHOLDER = '/assets/og/3d-molier-og.jpg';

/**
 * Первый экран: крупный снимок, галерея вариантов, название, цена, кнопки.
 *
 * Галерея строится из семьи модели - тех вариантов, что свёрнуты в эту
 * карточку. Их картинки и подписи лежат в записи, выводить их здесь заново не
 * нужно: подпись «Swimming Pose» решается один раз, в lib/variant-label.mjs.
 */
import { playableVersion } from './lib/playable-versions.mjs';

export function hero(r) {
  const alt = esc(nm(r)) + ' 3D model preview';
  // Первым в галерее идёт сама модель, дальше варианты.
  /*
   * Галерея бывает двух родов, и они не смешиваются:
   *   у склеенной карточки это ВАРИАНТЫ модели - у каждого своя цена и ссылка;
   *   у обычной - несколько снимков ОДНОЙ модели, снятых студией.
   * Второй род есть у 985 карточек, и его адреса лежат в записи отдельным
   * полем: восстановить их из выгрузки нельзя, см. extract-gallery.mjs.
   */
  /*
   * Каждому кадру проставляем происхождение: «own» - снимок самой модели,
   * «variant» - обложка варианта из семьи. Это нужно снимающей стороне.
   * Раньше extract-gallery.mjs отличал их по хосту: «не turbosquid - значит
   * снял студию». У 171 семьи обложки вариантов тоже лежат на студийном
   * хосте, и следующее снятие затянуло бы их в галерею модели. На третьей
   * сборке они появились бы на странице дважды - и так каждый круг.
   * Признак в разметке снимает догадку: страница сама говорит, что есть что.
   */
  /*
   * У снимков самой модели подписи нет - и не надо её выдумывать.
   *
   * Генератор подставлял «View», и под каждым из двенадцати кадров стояло одно
   * и то же слово. Это не подпись, а шум: оно не отличает кадры друг от друга и
   * ничего не сообщает. На живых страницах подписей у таких галерей нет вовсе.
   * Настоящая подпись есть ровно у двух снимков во всей базе - их оставляем.
   *
   * У вариантов семьи всё наоборот: «Standard», «Rigged», «Red» различают
   * товары с разной ценой, и они на живых страницах есть. Их не трогаем.
   */
  /*
   * tag - метка технического кадра (Wireframe, UV layout, Viewport...), thumb - готовая миниатюра (10.11.2026,
   * галереи из превью TurboSquid: у CDN TurboSquid у каждого размера своя подпись в адресе, уменьшить полный
   * кадр по адресу нельзя). У кадров без метки и без миниатюры всё как раньше.
   */
  const ownShots = (r.gallery || [])
    .map(g => ({
      image: liveShot(g.url), short: g.cap || '', label: g.cap || '',
      price: r.price, ts_url: r.ts_url, kind: 'own', tag: g.tag || '', thumb: g.thumb || '',
    }))
    .filter(s => s.image);

  /*
   * Раньше семья и своя галерея исключали друг друга: есть варианты - свои
   * снимки не показываем. У двух карточек это стоило бы настоящего студийного
   * кадра. Теперь варианты идут первыми, а свои снимки добавляются следом -
   * кроме тех, что и так являются обложкой варианта или самой модели.
   */
  const shots = (r.family || []).length
    ? (() => {
      // Обложки вариантов гоняем через liveShot по той же причине, что и свои
      // кадры: у части семей они лежат подписанной ссылкой s3. Сравнение с
      // «уже показанным» тоже по переведённому адресу - иначе один и тот же
      // кадр попал бы в полосу дважды под разными адресами.
      const fam = (r.family || [])
        .map(v => ({ ...v, image: liveShot(v.image), kind: 'variant' }))
        .filter(v => v.image);
      const cover = new Set([heroImg(r), ...fam.map(v => v.image)].filter(Boolean));
      return [{ image: heroImg(r), name: nm(r), short: 'Standard', label: 'Standard', price: r.price, ts_url: r.ts_url, kind: 'variant' }]
        .concat(fam)
        .concat(ownShots.filter(s => !cover.has(s.image)));
    })()
    : ownShots;

  /*
   * Не больше двенадцати миниатюр. Это правило жило только в merge-variants.mjs
   * и build-new-cards.mjs, и генератор о нём не знал: у 272 карточек полоса
   * выросла бы до 19 кадров. Обоснование там же, в старом коде: в серии бывает
   * и 44 выпуска, полоса разъезжается, а страница тяжелеет впустую - каждая
   * миниатюра это ещё одна картинка. Полный список вариантов остаётся ниже,
   * в блоке версий, так что ничего не теряется.
   */
  /*
   * Технические кадры (сетка, развёртка, окно программы) - в конце полосы и с меткой (решение основателя
   * 10.11.2026). Им оставляем до четырёх мест из двенадцати, иначе у карточки с длинной серией рендеров
   * они бы не попадали в полосу никогда. Нет технических кадров - полоса как раньше.
   */
  const techShots = shots.filter(s => s.kind === 'own' && s.tag);
  const nTech = Math.min(techShots.length, 4);
  const shown = nTech
    ? shots.filter(s => !(s.kind === 'own' && s.tag)).slice(0, 12 - nTech).concat(techShots.slice(0, nTech))
    : shots.slice(0, 12);

  /*
   * Подпись выводим только настоящую. У кадров самой модели её нет, и
   * придуманное «View» не должно просочиться ни в data-cap (оттуда его берёт
   * увеличенный вид), ни в title, ни в alt. Вместо него доступное имя -
   * «название, кадр N»: оно хотя бы различает кадры для чтения с экрана.
   */
  /*
   * ПОДПИСЬ КАДРА - полное название модели, а не слово из одного корня.
   *
   * Под миниатюрами стояло короткое слово из v.short: «Black», «Black»,
   * «Brown», «Standard». У склеенной карточки половина вариантов одного цвета,
   * и подпись повторялась под соседними кадрами, ничего не различая. Полное
   * имя варианта - «Sikorsky UH 60 Black Hawk Military Israel Utility
   * Helicopter Rigged for Maya» - говорит, какой именно выпуск открыт.
   * Под самой миниатюрой такому имени места нет, поэтому оно показывается
   * строкой над полосой и в увеличенном виде.
   */
  const capOf = (v, i) => v.name || v.label || (i === 0 ? nm(r) : '');

  const thumbs = shown.length > 1 ? shown.map((v, i) => {
    const cap = capOf(v, i);
    const named = cap ? esc(cap) : esc(nm(r)) + ', view ' + (i + 1);
    return `<button type="button" class="mp-gal-thumb${i ? '' : ' is-on'}${v.tag ? ' mp-gal-thumb--tech' : ''}" data-kind="${v.kind}" data-full="${esc(v.image)}"`
    + ` data-cap="${esc(cap || nm(r))}"`
    + ` data-price="${esc('$' + (v.price || r.price))}"`
    + ` data-link="${esc(v.ts_url)}" title="${named}" aria-label="${named}">`
    /*
     * Миниатюра - уменьшенная копия. Полный кадр остаётся в data-full: его
     * берёт увеличенный вид, и грузится он только по щелчку.
     *
     * data-drop-on-fail - убрать кадр, если он не пришёл. Раньше на его месте
     * подставлялся главный снимок модели с CDN TurboSquid, и когда студийный
     * хост не отдавал НИ ОДНОГО кадра, полоса превращалась в двенадцать копий
     * одной и той же картинки. Это хуже пустого места: галерея обещает разные
     * ракурсы и не показывает ни одного. Пусть лучше кадра не будет.
     */
    // Кадр TurboSquid - через прокси шириной 240 (миниатюра 106 px, плотность до 2), 13.11.2026.
    + `<img ${(t => isTs(t) ? imgAttrs(t, { w: 240, set: null, fn: '' }) : `src="${esc(t)}"`)(v.thumb || studioSize(v.image, 'h200'))}`
    + ` alt="${named}" width="200" height="113"`
    + (String(v.image || '').includes('3dmolier-studio')
      ? ` data-drop-on-fail="1" onerror="galThumbFail(this)"` : '')
    + ` loading="lazy" decoding="async">`
    + (v.tag ? `<span class="mp-gal-tag">${esc(v.tag)}</span>` : '')
    + `</button>`;
  }).join('') : '';

  /*
   * Строка над полосой показывает ПОЛНОЕ название открытого кадра. Нужна она
   * только там, где кадры принадлежат разным товарам, - у склеенной карточки.
   * У галереи из снимков одной модели называть нечего: имя стоит в заголовке
   * страницы прямо рядом, и повторять его над полосой незачем.
   */
  const hasCaps = shown.some(v => v.kind === 'variant');
  const firstCap = capOf(shown[0] || {}, 0) || nm(r);

  const gallery = thumbs
    ? `<div class="mp-gallery" data-gallery>`
      + (hasCaps ? `<div class="mp-gal-cap" data-gal-cap>${esc(firstCap)}</div>` : '')
      + `<div class="mp-gal-strip">${thumbs}</div></div>`
    : '';

  // Пять - тот же предел, что и в остальных местах (MAX_INDUSTRIES). Без него
  // в первом экране печаталось больше чипов, чем в таблице и в Use Cases.
  const inds = (r.industries || []).slice(0, 5);
  const industries = inds.length
    ? `<div class="mp-industries"><div class="mp-field-label">Used In</div><div class="mp-chip-row">`
      + inds.map(s => `<a href="/industries/${s}/" class="chip chip--sm">${INDUSTRY_NAME[s] || s}</a>`).join('')
      + `</div></div>`
    : '';
  // Тему, которая уже стоит чипом «Used In», не повторяем: одна ссылка на страницу с карточки достаточна.
  const feat = (TOPIC_FEATURED[r.slug] || []).filter(t => !inds.includes(t.dir));
  const featured = feat.length
    ? `<div class="mp-industries"><div class="mp-field-label">Featured In</div><div class="mp-chip-row">`
      + feat.map(t => `<a href="/industries/${t.dir}/" class="chip chip--sm">${t.label} selection</a>`).join('')
      + `</div></div>`
    : '';

  return `<section class="mp-hero-section"><div class="max-w-7xl mx-auto"><div class="mp-hero-grid">`
    + `<div class="hero-img-frame mp-hero-frame">`
    + `<img ${imgAttrs(heroImg(r), { w: HERO_W, set: null, fn: 'imgErr' })} alt="${alt}" width="1200" height="675" decoding="async"`
    + ` loading="eager" fetchpriority="high" class="mp-hero-img"`
    + ` data-placeholder="${PLACEHOLDER}">`
    + `<div class="img-placeholder mp-placeholder"><span class="mp-placeholder-icon">&#128247;</span>`
    + `<span class="mp-placeholder-cat">${esc(r.category_name)}</span></div></div>`
    + gallery
    + `<div class="mp-info-col">`
    /*
     * Разметка шапки взята с живой страницы: бирюзовый чип категории и
     * отдельный значок сертификата. Своя разметка выглядела бы иначе на
     * 54 тысячах страниц сразу, а задача пересборки - сохранить вид.
     */
    + `<div class="mp-badge-row">`
    + `<a href="/categories/${r.category}/" class="chip chip-teal chip--sm">${esc(r.category_name)}</a>`
    + (r.cert && r.cert !== 'no certification'
      ? `<span class="cert-badge">&#10003;&nbsp;${esc(r.cert)}</span>` : '')
    + `</div>`
    + `<h1 class="mp-h1">${esc(nm(r))}</h1>`
    + `<div class="mp-price-row"><span class="mp-price">$${r.price}</span>`
    + `<span class="mp-price-label">USD on TurboSquid</span></div>`
    + `<div class="mp-ctas">`
    + `<a href="${esc(r.ts_url)}" target="_blank" rel="noopener" class="btn-primary mp-btn-center">Buy on TurboSquid</a>`
    + `<a href="/categories/${r.category}/" class="btn-ghost mp-btn-browse">Browse ${esc(r.category_name)} Models</a>`
    + `</div>`
    + playableVersion(r.slug)
    + industries + featured
    + `</div></div></div></section>`;
}

/**
 * Две колонки: слева описание, вопросы и ключевые слова, справа характеристики
 * и кнопка покупки.
 *
 * Кнопка покупки стоит ВНУТРИ правой колонки, под характеристиками. Снаружи, под
 * обеими колонками, она висела в широкой пустой полосе - левая колонка почти
 * всегда короче правой.
 */
/*
  * faqHtml приходит снаружи, а не считается здесь: тот же самый блок уходит в
  * разметку FAQPage. Считать его дважды значит допустить, что однажды они
  * разойдутся - а разметка, обещающая поисковику вопрос, которого на странице
  * нет, нарушает его правила.
  */
/*
 * Блок Keywords - 5-6 настоящих тегов (решение основателя 10.11.2026). Было до 24 фраз вида
 * «baseball hat 3 for advertising», «#generic», «download», «… turbosquid»: для поисковика это
 * набивка ключей. Отбираем по порядку источника и выкидываем:
 *   - служебное: форматы, рендер, «3d model», «new», «generic», «download», «turbosquid», реклама;
 *   - имя самой модели и её версий («baseball hat 3») - оно в заголовке и в блоке версий
 *     (имена версий в ключах по решению 11.09.2026 больше не нужны: блок версий их и так показывает);
 *   - фразы длиннее трёх слов, повторы, обрывки уже взятого («mid» при «mid-size»), однокоренные
 *     одиночные слова («spherical» при «sphere»), сочетания из уже взятых слов.
 * Меньше пяти - добираем подкатегорией, категорией и словами названия. Не хватает и их - тегов
 * меньше: выдумывать нельзя. Отладка и выборки: 10.11.2026, ~27 тыс. карточек получают 6 тегов.
 */
const KW_MIN = 5, KW_MAX = 6;
const KW_SKIP = new Set(['3d', '3d model', '3d models', 'model', 'models', 'new', 'generic', 'other', 'object', 'objects', 'free', 'download', 'max',
  '3ds max', '3dsmax', 'obj', 'fbx', 'c4d', 'cinema 4d', 'blend', 'blender', 'maya', 'lwo', 'stl', 'usd', 'usdz', 'gltf', 'glb', 'unity', 'unreal',
  'vray', 'v-ray', 'corona', 'redshift', 'arnold', 'octane', 'render', 'rendering', 'lowpoly', 'low poly', 'low-poly', 'highpoly', 'high poly',
  'game ready', 'game-ready', 'realistic', 'photorealistic', 'pbr', 'textured', 'textures', 'rigged', 'rig', 'animated', 'animation', 'collection',
  'set', 'pack', 'bundle', 'kit', 'design', 'modern', 'style', 'quality', 'high quality', 'detailed', 'product', 'item', 'with', 'and', 'the', 'for',
  'simple', 'simplified', 'interior', 'fur', 'version', 'standard', 'your', 'brand', 'logo', 'your brand', 'your logo']);
const kwNorm = s => String(s || '').toLowerCase().replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
const kwKey = s => s.split(' ').map(w => w.replace(/ies$/, 'y').replace(/(?<!s)s$/, '')).join(' ');
export function realTags(list, r) {
  const names = [r.name, r.display_name, ...(r.family || []).map(v => v.name)].filter(Boolean).map(kwNorm)
    .map(n => n.replace(/\b3d models?\b/g, '').replace(/\s+\d+$/, '').replace(/\s+/g, ' ').trim());
  const out = [], seen = new Set();
  const add = k => {
    if (!k || k.length < 3 || k.length > 32 || k.startsWith('#') || /^\d+$/.test(k)) return;
    if (k.split(' ').length > 3 || KW_SKIP.has(k) || /turbosquid|download|advertis|your (brand|logo)/.test(k)) return;
    if (k.includes(' ') && names.some(n => n.includes(k) || k.includes(n))) return;
    const key = kwKey(k);
    if (seen.has(key)) return;
    if (!k.includes(' ') && out.some(t => t !== k && (t.includes(k) || (!t.includes(' ') && k.length >= 5 && t.length >= 5 && t.slice(0, 5) === k.slice(0, 5))))) return;
    if (k.includes(' ') && k.split(' ').filter(w => w !== 'and').every(w => seen.has(kwKey(w)))) return;
    seen.add(key); out.push(k);
  };
  for (const raw of list || []) { if (out.length >= KW_MAX) break; add(kwNorm(raw)); }
  if (out.length < KW_MIN) {
    const cat = kwNorm(r.category_name).replace(/\s*&\s*/g, ' and ');
    for (const p of [kwNorm(r.subcategory), /bundles|sets|other/.test(cat) ? '' : cat]) { if (out.length >= KW_MIN) break; if (p) add(p); }
    for (const w of kwNorm(r.name).split(/[^a-z0-9-]+/)) { if (out.length >= KW_MIN) break; if (w.length >= 3 && !/^\d/.test(w)) add(w); }
  }
  return out;
}

export function details(r, f, seed, faqHtml) {
  /*
    * Слаг категории берём ИЗ ЗАПИСИ. Выводить его из подписи нельзя: у
    * «Model Bundles & Sets» правило даёт model-bundles-sets, а раздел
    * называется collections-sets, и ссылка вела бы в 404.
    */
   const cs = r.category;
  const desc = description(f, nm(r), r.category_name, r.price, seed, cs);
  const tags = realTags(f.keywords, r);
  const kw = tags.length
    ? `<div class="mp-kw-block"><div class="section-label mp-mb12">Keywords</div><div class="mp-chip-row">`
      + tags.map(k =>
        `<a href="/catalog/#q=${encodeURIComponent(k)}" class="chip chip--kw">${esc(k)}</a>`).join('')
      + `</div></div>`
    : '';

  return `<section class="mp-details-section"><div class="max-w-7xl mx-auto"><div class="mp-details-grid">`
    + `<div class="mp-details-left">`
    + `<div class="section-label mp-mb12">About This Model</div>`
    + (f.handDesc ? handParagraphs(f.handDesc) : descParagraphs(desc))
    /*
     * Строка «By … · Published … · Updated …». Её в генераторе не было вовсе:
     * страница теряла и указание автора, и даты - то, по чему поисковик судит
     * о свежести материала.
     */
    + dateLine(f, updatedOf(r), humanDate(updatedOf(r)), r.date)
    // Ролик стоит перед вопросами - как на живых страницах.
    + videoBlock(r)
    + faqHtml
    + kw
    + `</div>`
    + `<div class="mp-sidebar-col"><div class="mp-spec-card">`
    // Таблица, а не сетка: сетку карточка использует только в узкой раскладке,
    // а на живых страницах стоит таблица характеристик.
    + specTable(f, nm(r), r.category_name, cs, r.price,
      { brand: r.brand, editorial: r.editorial !== undefined ? !!r.editorial : !!r.brand, hideIndustryRows: true, selfName: r.name })
    /*
     * «Use Cases» - подписи назначений рядом с характеристиками. Ссылка ведёт в
     * отрасль, а подпись показывает, ЧТО с моделью делают: у отрасли
     * «architecture» это «interior visualization». Обе стороны берутся из
     * одного места - отраслей в записи, поэтому разойтись не могут.
     */
    + (f.uses.length
      ? '<div><div class="section-label mp-mb12">Use Cases</div><div class="mp-chip-row-8">'
        + r.industries.map((ind, i) => f.uses[i]
          ? '<a href="/industries/' + ind + '/" class="chip chip--sm">' + esc(f.uses[i]) + '</a>' : '').join('')
        + '</div></div>'
      : '')
    + `</div>`
    + `<a href="${esc(r.ts_url)}" target="_blank" rel="noopener" class="btn-ts-lg mp-btn-full">Buy on TurboSquid</a>`
    + `</div>`
    + `</div></div></section>`;
}

/** Хлебные крошки. Категория здесь та же, что в таблице - поле одно. */
export function breadcrumbs(r) {
  /*
   * Классы здесь не украшение, а раскладка. У обёртки должен быть mp-bc-inner:
   * именно он даёт flex, отступы и перенос строки. У ссылки «Home» класс
   * mp-bc-link, а не bc-link - такого правила в стилях нет вовсе, ссылка
   * осталась бы синей и подчёркнутой. Обе описки задели бы все 54 025 страниц,
   * и сверка их не поймала: она сличала содержимое, а не имена классов.
   */
  return `<div class="mp-bc-bar"><div class="max-w-7xl mx-auto px-6 py-3 mp-bc-inner">`
    + `<a href="/" class="mp-bc-link">Home</a><span class="mp-bc-sep">&#8250;</span>`
    + `<a href="/categories/${r.category}/" class="mp-bc-link">${esc(r.category_name)}</a>`
    + `<span class="mp-bc-sep">&#8250;</span><span class="mp-bc-current">${esc(nm(r))}</span>`
    + `</div></div>`;
}

/*
 * Нижний блок «сделаем на заказ». Разметка взята с живой страницы: свои классы
 * означали бы, что на 54 тысячах страниц блок вдруг выглядит иначе.
 */
export const ctaSection = () => `<section class="mp-cta-section"><div class="mp-cta-inner">`
  + `<div class="mp-cta-card"><div class="mp-cta-text">`
  + `<div class="section-label mp-mb8">Custom Order</div>`
  + `<h2 class="mp-cta-heading">Need a similar custom 3D model?</h2>`
  + `<p class="mp-cta-desc">Get a model built to your exact specifications - dimensions, file format, `
  + `topology, rigging or any technical requirement. Professional delivery within agreed timelines.</p>`
  /*
   * Кнопка ровно та же, что на живых страницах: класс mp-cta-btn держит её в
   * одну строку и не даёт сжиматься (white-space: nowrap, flex-shrink: 0), а
   * подпись со стрелкой стоит на 10 623 карточках. Без класса кнопка
   * переносилась бы посреди слова, а подпись я подменил бы по своему вкусу -
   * пересборка не должна менять то, о чём её не просили.
   */
  + `</div><a href="/custom-order/" class="btn-primary mp-cta-btn">Request Custom Model &#8594;</a></div></div></section>`;

/** Скрипты в конце страницы. */
export const scripts = () => `<script src="/assets/js/site.min.js?v=${ASSET_V}" defer></script>`
  + `<script src="/assets/js/model-page.min.js?v=${ASSET_V}" defer></script>`;



/** Карточка внутри блоков «версии» и «похожие». */
function relatedCard({ href, image, title, badge, chip, price, external, facts = '' }) {
  const tail = external ? ' target="_blank" rel="noopener"' : '';
  return `<a href="${esc(href)}"${tail} class="model-card card-glow mp-rc-link">`
    + `<div class="img-wrap mp-rc-img-wrap">`
    // Плитка показывается около 220x150 - берём копию h400, она и на экране
    // с двойной плотностью резкая, а весит 12 КБ вместо 303 КБ.
    // 13.11.2026: кадр TurboSquid - через прокси 400/800 (плитка 309-371 px), см. lib/thumbs.mjs.
    + `<img ${imgAttrs(studioSize(image, 'h400'), { fn: 'imgErr' })} alt="${esc(title)}" width="800" height="450" decoding="async"`
    + ` loading="lazy" data-placeholder="${PLACEHOLDER}">`
    + `<div class="img-placeholder" aria-hidden="true"><span class="mp-rc-placeholder-icon">&#128247;</span></div>`
    + `</div><div class="mp-rc-body"><div class="mp-rc-head"><div class="mp-rc-title">${esc(title)}`
    + (badge ? ` <span class="mp-var-badge">${esc(badge)}</span>` : '')
    + factsHtml(facts)
    + `</div></div><div class="mp-rc-foot">`
    + `<span class="chip chip-teal mp-rc-chip mp-ver-chip">${esc(chip)}</span>`
    + `<span class="mp-rc-price">$${price}</span></div></div></a>`;
}

/**
 * «Все версии этой модели». Строится из семьи: сама модель первой с пометкой
 * main, затем свёрнутые варианты. Ссылки ведут на TurboSquid - у вариантов
 * своей страницы больше нет, но товар остался, и продажа по ним идёт туда же.
 */
export function versionsBlock(r) {
  if (!(r.family || []).length) return '';
  // Подпись из данных: чем версия отличается от главной (lib/version-facts.mjs), у выпущенных карточек
  const on = versionFactsOn(r.id);
  const cards = [relatedCard({
    href: r.ts_url, image: heroImg(r), title: nm(r), badge: 'main',
    chip: 'View on TurboSquid', price: r.price, external: true,
    facts: on ? mainFacts(r.self_spec) : '',
  })].concat(r.family.map(v => relatedCard({
    href: v.ts_url, image: v.image || r.image, title: v.name,
    badge: v.short === 'Standard' ? '' : v.short,
    chip: 'View on TurboSquid', price: v.price || r.price, external: true,
    facts: on ? versionFacts(v.spec, r.self_spec) : '',
  })));
  return `<section class="mp-related-section mp-versions-section"><div class="max-w-7xl mx-auto">`
    + `<div class="section-label mp-mb8">Same model, other versions</div>`
    + `<h2 class="mp-related-h2">All Versions of This Model</h2>`
    + `<div class="mp-related-grid">${cards.join('')}</div></div></section>`;
}

/**
 * «Похожие модели». Список соседей приходит ГОТОВЫМ в записи - ранжирование
 * это отдельная задача над всем каталогом, и решать её во время отрисовки
 * одной страницы нельзя: пришлось бы держать весь каталог в памяти на каждой
 * из 54 тысяч страниц.
 */
export function relatedBlock(r) {
  const list = r.related || [];
  if (!list.length) return '';
  const cards = list.map(v => relatedCard({
    href: '/models/' + v.slug + '/', image: v.image, title: v.name,
    badge: '', chip: v.category_name || r.category_name, price: v.price, external: false,
  }));
  return `<section class="mp-related-section"><div class="max-w-7xl mx-auto">`
    + `<div class="section-label mp-mb8">More in ${esc(r.category_name)}</div>`
    + `<h2 class="mp-related-h2">Related 3D Models</h2>`
    + `<div class="mp-related-grid">${cards.join('')}</div>`
    + `</div>`
    + `<div class="max-w-7xl mx-auto mp-footer-back"><a href="/categories/${r.category}/"`
    + ` class="nav-link mp-back-link">&#8592; All ${esc(r.category_name)} Models</a></div>`
    + `</section>`;
}


/*
 * Разметка хлебных крошек. Её не было в генераторе, хотя на живых страницах она
 * есть: без неё поисковик не показывает путь «Home › Категория › Модель» под
 * ссылкой в выдаче. Имена здесь обязаны совпадать с видимыми крошками, иначе
 * разметка спорит со страницей.
 */
export function breadcrumbSchema(r) {
  const url = SITE + '/models/' + r.slug + '/';
  const j = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: r.category_name, item: SITE + '/categories/' + r.category + '/' },
      { '@type': 'ListItem', position: 3, name: nm(r), item: url },
    ],
  };
  return '<script type="application/ld+json">' + JSON.stringify(j) + '</script>';
}

/*
 * Разметка вопросов и ответов. Тоже отсутствовала. Вопросы берутся ИЗ ТОГО ЖЕ
 * блока, что напечатан на странице: разметка, обещающая поисковику вопрос,
 * которого на странице нет, - прямое нарушение его правил.
 */
export function faqSchema(r, faqHtml) {
  const qs = [...faqHtml.matchAll(/<h3 class="mp-faq-q">([\s\S]*?)<\/h3>\s*<p class="mp-faq-a">([\s\S]*?)<\/p>/g)];
  if (!qs.length) return '';
  const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#8217;|&#39;/g, "'").replace(/\s+/g, ' ').trim();
  const j = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': SITE + '/models/' + r.slug + '/#faq',
    mainEntity: qs.map(m => ({
      '@type': 'Question',
      name: strip(m[1]),
      acceptedAnswer: { '@type': 'Answer', text: strip(m[2]) },
    })),
  };
  return '<script type="application/ld+json">' + JSON.stringify(j) + '</script>';
}


/*
 * Блок с роликом. Есть у 152 карточек, в генераторе его не было - пересборка
 * потеряла бы и его, и разметку VideoObject.
 *
 * Встраиваем НЕ голым iframe: он тянет около мегабайта плеера и ставит куки
 * ещё до того, как посетитель решил смотреть. Вместо этого обложка с кнопкой,
 * плеер подгружается по клику. Обложка лежит на i.ytimg.com - домен без кук.
 */
export function videoBlock(r) {
  const v = r.video;
  if (!v || !v.id) return '';
  const more = v.count > 1
    ? ` <a href="https://www.youtube.com/@dddmolier" target="_blank" rel="noopener">`
      + `${v.count - 1} more clip${v.count > 2 ? 's' : ''} of this model on our channel</a>.`
    : '';
  const cover = `<img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" width="480" height="360"`
    + ` loading="lazy" decoding="async">`
    + `<span class="mp-video-play" aria-hidden="true"></span>`;
  /*
   * У части роликов канала снята галка «Разрешить встраивание». Плеер на чужом
   * сайте им отвечает «Владелец видео запретил его просмотр на других сайтах» -
   * вместо ролика посетитель получает чёрный прямоугольник с упрёком.
   *
   * Таким ставим ту же обложку, но ССЫЛКОЙ на YouTube, а не кнопкой плеера.
   * Список запрещённых - tools/youtube/no-embed-ids.json, снят oEmbed'ом: он
   * отдаёт 401 ровно на них и не тратит квоту API.
   *
   * 14.09.2026: защита была, но потерялась при переводе карточек на генератор -
   * 95 карточек из 287 показывали запрет. Теперь она живёт в генераторе, и
   * пересборка её не сотрёт.
   */
  if (v.embed === false) {
    return `<div class="mp-video"><h2 class="mp-block-h2">See this model in motion</h2>`
      + `<a class="mp-video-frame mp-video-frame--out" href="https://www.youtube.com/watch?v=${esc(v.id)}"`
      + ` target="_blank" rel="noopener" aria-label="Watch on YouTube: ${esc(v.title)}">${cover}</a>`
      + `<p class="mp-video-cap">${esc(v.title)} - watch on the 3D Molier channel.${more}</p></div>`;
  }
  return `<div class="mp-video"><h2 class="mp-block-h2">See this model in motion</h2>`
    + `<button type="button" class="mp-video-frame" data-yt="${esc(v.id)}" data-title="${esc(v.title)}"`
    + ` aria-label="Play video: ${esc(v.title)}">${cover}</button>`
    + `<p class="mp-video-cap">${esc(v.title)} - from the 3D Molier channel.${more}</p></div>`;
}

/** Разметка ролика для поисковика. Описывает ровно тот ролик, что на странице. */
export function videoSchema(r) {
  const v = r.video;
  if (!v || !v.id) return '';
  /*
   * У запрещённого к встраиванию ролика embedUrl не работает, а VideoObject без
   * рабочего embedUrl - обещание, которое страница не выполняет. Такому ролику
   * разметку не даём: на странице стоит ссылка на YouTube, там ролик и живёт
   * со своей разметкой.
   */
  if (v.embed === false) return '';
  const j = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: 'Animation of the ' + nm(r) + ' 3D model by 3D Molier.',
    thumbnailUrl: [
      'https://i.ytimg.com/vi/' + v.id + '/maxresdefault.jpg',
      'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg',
    ],
    uploadDate: v.date,
    embedUrl: 'https://www.youtube.com/embed/' + v.id,
    contentUrl: 'https://www.youtube.com/watch?v=' + v.id,
    publisher: { '@type': 'Organization', name: '3D Molier' },
  };
  return '<script type="application/ld+json">' + JSON.stringify(j) + '</script>';
}

/**
 * СТРАНИЦА ЦЕЛИКОМ. Единственная точка сборки: всё, что видно на карточке,
 * приходит из одной записи. Ни одно значение не вычисляется дважды - категория
 * в крошках, в таблице, в ответах и в разметке schema.org берётся из одного
 * поля, поэтому разойтись им негде.
 */
export function renderCard(r) {
  const f = toContentFields(r);
  const seed = seedOf(r.slug);
  /*
    * Слаг категории берём ИЗ ЗАПИСИ. Выводить его из подписи нельзя: у
    * «Model Bundles & Sets» правило даёт model-bundles-sets, а раздел
    * называется collections-sets, и ссылка вела бы в 404.
    */
   const cs = r.category;
  const desc = description(f, nm(r), r.category_name, r.price, seed, cs);
  const faqHtml = faqBlock(f, nm(r), r.category_name, cs, r.price, r.ts_url, seed, { brand: r.brand, catSlug: cs });
  const schema = [
    pageSchema({
      name: r.name, slug: r.slug, cat: r.category_name, catSlug: cs,
      desc, hero: heroImg(r), f, site: SITE, updatedIso: updatedOf(r),
    }),
    productSchema({
      name: r.name, slug: r.slug, id: r.id, hero: heroImg(r), tsUrl: r.ts_url,
      cat: r.category_name, price: r.price, desc, f, site: SITE,
    }),
    breadcrumbSchema(r),
    videoSchema(r),
    // faqSchema убран 30.11.2026: расширенный FAQ Google с 2023 показывает только gov/health, а разметка повторяла шаблон.
  ].filter(Boolean).join('');
  const NL = '\n';
  // sponsorLinks - партнёрские ссылки TurboSquid с rel="sponsored noopener" (13.11.2026, lib/thumbs.mjs)
  return sponsorLinks('<!DOCTYPE html>' + NL + '<html lang="en">' + NL
    + head(r, desc, schema) + NL + '<body>' + NL
    /*
     * Ссылку «пропустить к содержимому» ставит ШАПКА, и только она.
     *
     * Здесь стояла вторая такая же, и на карточке их выходило две. Для того,
     * кто ходит по сайту с клавиатуры или читалкой, это лишний шаг в никуда:
     * первая ссылка ведёт туда же, куда вторая. Правило репо - обвязка живёт
     * в partials/, значит и эта ссылка там.
     */
    + HEADER + NL
    + '<main id="main-content" class="mp-main">'
    + breadcrumbs(r)
    + hero(r)
    + details(r, f, seed, faqHtml)
    + '</main>' + NL
    + versionsBlock(r)
    + relatedBlock(r)
    + ctaSection() + NL
    + FOOTER + NL
    + scripts() + NL + '</body>' + NL + '</html>');
}

export { SITE, HEADER, FOOTER, ASSET_V };
