/* Тема: 3D Models for Advertising -> /industries/advertising/. Только то, что реально можно в рекламу: упор на Royalty Free. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom } from './_common.mjs';

export default {
  dir: 'advertising',
  preview: 'advertising-3d-models',
  label: 'Advertising',
  title: '3D Models for Advertising: Food, Splashes, Blank Packaging, Flowers and Props | 3D Molier',
  desc: 'Hand-picked Royalty Free 3D models for advertising and product visualization from the 3D Molier studio: food, liquid splashes, blank packaging and mockups, flowers and lifestyle props.',
  h1: '3D Models for Advertising',
  licenceTitle: 'Licence: advertising needs Royalty Free',
  browseTitle: 'More for commercial work',
  shot: {},
  groups: [
    { id: 'food', h: 'Food and drink',
      more: ['/categories/food-beverages/', 'All food and beverages'],
      text: 'Food is the hardest thing to shoot and one of the easiest to render: no melting, no wilting, no stylist. These are light models, most under 60,000 polygons, built for close framing.',
      slugs: ['ice-cream-cone-1485059', 'pile-of-french-fries-1139379', 'roasted-turkey-3d-model-1027608', 'slice-of-watermelon-1199544', 'baguette-2-960919', 'mai-tai-cocktail-1027536', 'fried-egg-1250236', 'pink-macaron-1230796'] },
    { id: 'splashes', h: 'Splashes and ice',
      more: ['/industries/film-video-production/', 'Film and video page'],
      text: 'A splash frozen as geometry gives you the same drop every time and lets you relight it freely. Combine it with your own product model for a hero shot. These are static shapes, not simulations.',
      slugs: ['splashed-out-liquid-1000193', 'water-splash-in-air-1236284', 'water-crown-splash-1233516', 'milk-splash-spiral-1856443', 'ice-cubes-909789', 'soap-bubble-1255615'] },
    { id: 'mockups', h: 'Blank packaging and mockups',
      more: ['/catalog/', 'Full catalog'],
      text: 'Unbranded surfaces waiting for your artwork: a foil pack, a carton, a milk carton, an ice cream tub, a billboard, a flag banner, a cap and a signpost. The models are unwrapped, so applying a label or a print is a texture job.',
      slugs: ['white-blank-plastic-foil-food-package-1232652', 'beveled-edge-small-aseptic-carton-with-cap-1789852', 'milk-carton-generic-1081314', 'ice-cream-pint-container-1072817', 'billboard-3-966167', 'triangle-flag-banner-3-1005115', 'baseball-hat-3-968930', 'blank-four-way-signpost-black-1235499'] },
    { id: 'flowers', h: 'Flowers and fresh ingredients',
      more: ['/categories/nature-plants/', 'All nature and plants'],
      text: 'Flowers, herbs and leaves for cosmetics, fragrance and food visuals: an orchid, a gerbera, a hibiscus, a camellia, a plumeria, rosemary, mint and lettuce.',
      slugs: ['orchid-flower-896518', 'yellow-gerbera-flower-1235686', 'blooming-red-hibiscus-flower-1648907', 'white-camellia-flower-1284045', 'plumeria-exotic-flower-1215948', 'fresh-rosemary-1249249', 'fresh-mint-leaves-1545735', 'lettuce-leaf-955821'] },
    { id: 'props', h: 'Lifestyle props',
      more: ['/categories/clothing-accessories/', 'All clothing and accessories'],
      text: 'Generic accessories and party props to dress a scene without bringing a brand into it: sunglasses, a wallet, a hat, a teddy bear, a balloon and a disco ball.',
      slugs: ['classic-sunglasses-gradient-light-blue-1237030', 'leather-wallet-917257', 'fedora-hat-931630', 'teddy-bear-1031643', 'red-balloon-with-ribbon-1251960', 'disco-ball-rainbow-939054'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = c => floor10(all.filter(r => r.category === c).length) + '+';
    return [
      [n('food-beverages'), 'food and drink models'],
      [n('nature-plants'), 'nature and plant models'],
      [n('clothing-accessories'), 'clothing and accessories'],
      [n('kitchen-tableware'), 'kitchen and tableware models'],
    ];
  },
  intro: ({ picked, edCount }) => `        <p>This page is a hand-picked selection of ${picked.length} models for advertising and product visualization from the 3D Molier studio catalog: food, splashes, blank packaging, flowers and props. ${edCount === 0 ? 'Every model here is a generic design under a Royalty Free licence' : `${picked.length - edCount} of them are generic designs under a Royalty Free licence`}, because that is the licence that covers paid advertising.</p>\n${P2}`,
  uses: [
    ['Packshots and key visuals', 'Bring your own product model, add a splash, ice or ingredients from this page, and light the set as one scene.'],
    ['Packaging and label mockups', 'Blank cartons, packs and banners are unwrapped and ready for artwork.'],
    ['Social and motion graphics', 'Light models render fast, which matters when a campaign needs dozens of variants.'],
    ['Real products', 'A model of a real branded product is Editorial and cannot be used in an advertisement. If you need your own product modelled, order it from the studio.'],
  ],
  licence: ({ picked, edCount }) => `        <p>Advertising is commercial use, and commercial use needs a <b>Royalty Free</b> model. On this page ${picked.length - edCount} of the ${picked.length} models are Royalty Free: buy once and use in campaigns, however many times the work is shown.</p>
        <p>Elsewhere in the catalog, models of real branded products are listed as <b>Editorial Uses Only</b> and may not appear in advertising, however they are edited. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: (c) => [
    ['Can I use these models in a paid advertising campaign?', 'Yes, the Royalty Free ones. You pay once and there are no further fees. The licence is written under each picture.'],
    ['Can I put my own label or logo on a model?', 'Yes. Both licences allow editing. The blank packaging models are unwrapped for exactly that.'],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('your own product from drawings or photos, a packaging variant, or a set of flavours and colours'),
  ],
  browse: [
    ['/categories/food-beverages/', 'Food and beverages'],
    ['/categories/nature-plants/', 'Nature and plants'],
    ['/industries/film-video-production/', 'Film and video production'],
    ['/industries/hardware/', 'Electronics and devices'],
    ['/custom-order/', 'Custom product modeling'],
  ],
};
