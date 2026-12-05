/* Тема: 3D Models for Game Development -> /industries/game-development/. Честно: модели не game-ready из коробки. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom } from './_common.mjs';

export default {
  dir: 'game-development',
  preview: 'game-development-3d-models',
  label: 'Game Development',
  title: '3D Models for Game Development: Rigged Creatures, Characters, Sci-Fi and Props | 3D Molier',
  desc: 'Hand-picked 3D models for game projects from the 3D Molier studio: rigged and animated creatures, characters, sci-fi ships and props. Polygon count, rigging and licence shown for each.',
  h1: '3D Models for Game Development',
  licenceTitle: 'Licence: a game you sell needs Royalty Free models',
  browseTitle: 'More subjects for a game',
  shot: {},
  groups: [
    { id: 'creatures', h: 'Rigged and animated creatures',
      more: ['/categories/animals-creatures/', 'All animals and creatures'],
      text: 'Animals with a skeleton already built, several of them with an animation cycle: swimming, walking, roaring, eating. These are the lightest assets on this page, from under 5,000 to about 25,000 polygons, and the closest to drop-in use. "Animated" in the name means an animation comes with the file.',
      slugs: ['dolphin-rigged-987498', 'rattlesnake-rigged-1398429', 'animated-swims-atlantic-salmon-fish-rigged-1431489', 'animated-tyrannosaurus-rex-roaring-rigged-1478313', 'animated-elephant-walking-fur-rigged-1451500', 'giraffe-rigged-3d-model-1400507', 'animated-cow-eating-rigged-3d-model-1418613', 'animated-crocodile-eating-rigged-1447338'] },
    { id: 'characters', h: 'Characters and robots',
      more: ['/categories/characters-people/', 'All characters and people'],
      text: 'Humans, robots and an alien. Models in a T-pose are meant to be rigged in your own pipeline. Rigged characters say so in the name. Check the polygon count: the cyborg and the goalkeeper are film-level meshes above 300,000 polygons and need a low-poly pass for real time.',
      slugs: ['cyborg-male-t-pose-2101323', 'sci-fi-astronaut-suit-black-1410965', 'modern-robot-1159558', 'digit-robot-2099666', 'green-alien-rigged-1635705', 'hockey-goalkeeper-fully-equipped-rigged-1451129', 'american-football-player-fur-1437781', 'businessman-910251'] },
    { id: 'scifi', h: 'Sci-fi and space',
      more: ['/categories/space-scifi/', 'All space and sci-fi'],
      text: 'Original designs with no licence strings attached: a flying saucer, a dropship, a landing booster and a communications satellite. All four are Royalty Free, which is what a commercial game needs. The dropship is a hero asset of 1.9 million polygons; the saucer is the light one.',
      slugs: ['alien-ufo-1359073', 'sci-fi-dropship-landing-position-1543353', 'landing-rocket-booster-1365951', 'communications-satellite-1235517'] },
    { id: 'props', h: 'Weapons and props',
      more: ['/categories/weapons/', 'All weapons'],
      text: 'Hand props and set dressing: a katana, a revolver, a bow, a helmet, a suit of plate armour and a wooden chest. Small props are the easiest assets to bring into an engine.',
      slugs: ['katana-sword-1117547', 'revolver-916874', 'antique-wooden-bow-with-arrows-1362726', 'tactical-helmet-2-934929', 'medieval-knight-plate-armor-standing-with-zweihander-1521097', 'old-wooden-chest-945780'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = f => floor10(all.filter(f).length) + '+';
    return [
      [n(r => r.has_rig), 'rigged models'],
      [n(r => /animated/i.test(r.name)), 'animated models'],
      [n(r => r.category === 'characters-people'), 'characters'],
      [n(r => r.category === 'weapons'), 'weapons and props'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for game projects from the 3D Molier studio catalog: rigged and animated creatures, characters, sci-fi ships and props. We would rather be clear up front: the catalog is built for rendering and simulation, so most models are high-detail and need optimisation before they go into an engine. The ones chosen here are the closest to game use.</p>\n${P2}`,
  uses: [
    ['Closest to engine-ready', 'Rigged creatures and small props. They are light and have clean, non-overlapping UVs.'],
    ['Needs a low-poly pass', 'Characters, vehicles and anything above about 100,000 polygons. The meshes are clean quads and triangles, so retopology and baking behave predictably.'],
    ['Textures and materials', 'Texture sets are 2K to 8K. Materials are authored for V-Ray, so plan to rebuild them as PBR in your engine.'],
    ['Cinematics and trailers', 'For pre-rendered sequences the models can be used at full detail, with no optimisation at all.'],
  ],
  licence: ({ picked, edCount }) => `        <p>A game that is sold or monetised is commercial use, and that needs a <b>Royalty Free</b> model. On this page ${picked.length - edCount} of the ${picked.length} models are Royalty Free. Models of real branded products are Editorial Uses Only and do not belong in a shipped game.</p>
        <p>Neither licence allows redistributing the model file itself. The licence of each model is shown under its picture, and the TurboSquid listing is the authoritative source. Details are on the <a href="/license/">licence page</a>.</p>`,
  faq: (c) => [
    ['Are these models game-ready?', 'Some are close, most are not. Rigged creatures and props on this page can go into an engine with little work. High-detail models need LODs or retopology first.'],
    ['Do the rigs work in Unity and Unreal?', 'Rigs are built in the listing software, usually 3ds Max, Maya or Cinema 4D. Check the format list on the TurboSquid product page for the version you need before buying.'],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('a low-poly version with LODs, a rig, or PBR textures for a model you want to start from'),
  ],
  browse: [
    ['/industries/military-defense/', 'Military: aircraft, armor, warships'],
    ['/industries/drones/', 'Drones and UAVs'],
    ['/categories/vehicles/', 'Vehicles'],
    ['/categories/animals-creatures/', 'Animals and creatures'],
    ['/industries/film-video-production/', 'Film and video production'],
  ],
};
