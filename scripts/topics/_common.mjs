/* Общие куски тематических страниц: одинаковые вопросы и вводный абзац про подписи под картинками. */
export const P2 = '        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>';

export const FAQ_FORMATS = ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'];

export const faqHeavy = ({ polys }) => ['How heavy are these models?', `They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. The polygon count is written under every picture.`];

export const faqCustom = (what) => ['Can you build something that is not in the catalog?', `Yes. The studio takes custom orders, including changes to an existing model: ${what}. Use the <a href="/custom-order/">custom order form</a>.`];

export const licenceMixed = ({ picked, edCount }) => `        <p>Models of a real product or a named building are listed as <b>Editorial Uses Only</b>: news, commentary, documentary, education and portfolio work, but not advertising or products for sale. On this page that applies to ${edCount} of the ${picked.length} models.</p>
        <p>The other ${picked.length - edCount} are generic designs under a <b>Royalty Free</b> licence: buy once and use in commercial work. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`;
