/* Тема: 3D Models for Film and Video Production -> /industries/film-video-production/. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: 'film-video-production',
  preview: 'film-3d-models',
  label: 'Film &amp; Video',
  title: '3D Models for Film and Video: Spacecraft, Creatures, Liquid Elements and Historic Props | 3D Molier',
  desc: 'Hand-picked 3D models for film, broadcast and video from the 3D Molier studio: spacecraft, animated creatures, splash and fire elements, historic props and landmarks. Polygon count and licence shown for each.',
  h1: '3D Models for Film and Video Production',
  licenceTitle: 'Licence: documentary and news can use Editorial models',
  browseTitle: 'More subjects for a production',
  shot: {},
  groups: [
    { id: 'space', h: 'Spacecraft and space history',
      more: ['/categories/space-scifi/', 'All space and sci-fi'],
      text: 'Rockets, probes, rovers and satellites for documentary and science programming. These are detailed hero models: the Saturn V passes 3 million polygons and the Curiosity rover 800,000. They are built for close shots.',
      slugs: ['super-heavy-saturn-v-rocket-1327471', 'soyuz-2-orbital-launch-vehicle-1770169', 'voyager-spacecraft-probe-1365112', 'lunar-roving-vehicle-from-apollo-15-1269396', 'curiosity-mars-rover-1511835', 'spacecraft-freedom-7-capsule-1286986', 'gps-satellite-navstar-block-iif-933517', 'iss-zvezda-service-module-1642203'] },
    { id: 'creatures', h: 'Animated creatures',
      more: ['/categories/animals-creatures/', 'All animals and creatures'],
      text: 'Animals with a rig and an animation, for inserts and explainer sequences where a live shoot is not possible: a dinosaur, an elephant, a chimpanzee, a crocodile, a butterfly in flight and a dolphin.',
      slugs: ['animated-tyrannosaurus-rex-roaring-rigged-1478313', 'animated-elephant-walking-fur-rigged-1451500', 'animated-chimpanzee-running-dark-skin-fur-rigged-1435772', 'animated-crocodile-eating-rigged-1447338', 'animated-flight-monarch-butterfly-rigged-1469616', 'dolphin-rigged-987498'] },
    { id: 'elements', h: 'Liquid, fire and particle elements',
      more: ['/categories/nature-plants/', 'All nature models'],
      text: 'Frozen moments as geometry: splashes, a water crown, a milk spiral, ice cubes, embers, confetti and a soap bubble. They are still shapes, not simulations, which makes them fast to place in a product shot or a title sequence. All are Royalty Free.',
      slugs: ['splashed-out-liquid-1000193', 'water-splash-in-air-1236284', 'water-crown-splash-1233516', 'milk-splash-spiral-1856443', 'ice-cubes-909789', 'fire-ashes-and-embers-1001746', 'confetti-999258', 'soap-bubble-1255615'] },
    { id: 'historic', h: 'Historic props and landmarks',
      more: ['/industries/architecture/', 'Architecture page'],
      text: 'Objects and places for history programming: the Colosseum, the Sphinx, the mask of Tutankhamun, the Ark of the Covenant, a royal crown, the Liberty Bell, the Titanic and the Eiffel Tower.',
      slugs: ['colosseum-1358782', 'great-sphinx-of-giza-898890', 'mask-of-tutankhamun-1402555', 'ark-of-covenant-1845821', 'st-edwards-crown-904223', 'liberty-bell-with-yoke-1423780', 'titanic-1464117', 'eiffel-tower-1625177'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = f => floor10(all.filter(f).length) + '+';
    return [
      [n(r => /animated/i.test(r.name)), 'animated models'],
      [n(r => r.category === 'space-scifi'), 'space and sci-fi models'],
      [n(r => /splash|liquid|water|fire|smoke|flame/i.test(r.name)), 'liquid and fire models'],
      [n(r => r.category === 'architecture-landmarks'), 'architecture and landmarks'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for film, broadcast and video work from the 3D Molier studio catalog: spacecraft, animated creatures, liquid and fire elements, historic props and landmarks. They are built as high-detail assets, which is what a rendered shot needs.</p>\n${P2}`,
  uses: [
    ['Documentary and science programming', 'Spacecraft and historic objects are modelled from reference. An Editorial licence covers documentary, news and education.'],
    ['Commercials and product shots', 'Splash and ice elements are Royalty Free and can go into paid advertising work. See the <a href="/industries/advertising/">advertising page</a>.'],
    ['Previs and animatics', 'Models open in 3ds Max and travel through FBX and OBJ. Real-world scale keeps lens choices honest.'],
    ['Render pipeline', 'Materials are authored for V-Ray. In another renderer, plan to rebuild shaders; textures and UVs carry over.'],
  ],
  licence: licenceMixed,
  faq: (c) => [
    ['Can I use these models in a film or series that is sold?', 'A fictional production that is sold or licensed is commercial use and needs Royalty Free models. Editorial models are fine in documentary, news and educational programming.'],
    ['Are the liquid elements simulations?', 'No. They are static meshes of a single moment. For moving liquid you would simulate in your own software and use these for stills and inserts.'],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('a period variant, a damaged version, or an animation'),
  ],
  browse: [
    ['/industries/military-defense/', 'Military: aircraft, armor, warships'],
    ['/industries/aerospace/', 'Civil aircraft'],
    ['/industries/maritime/', 'Ships'],
    ['/industries/medical/', 'Medical and anatomy'],
    ['/industries/architecture/', 'Architecture and landmarks'],
  ],
};
