/* Тема: 3D Models for VR and AR -> /industries/virtual-reality/. Честно: модели не оптимизированы под шлемы из коробки. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: 'virtual-reality',
  preview: 'vr-3d-models',
  label: 'VR &amp; AR',
  title: '3D Models for VR and AR: Environments, Interior Props, Training Subjects and Headsets | 3D Molier',
  desc: 'Hand-picked 3D models for VR and AR projects from the 3D Molier studio: plants and trees for environments, interior props, training subjects and VR headsets. Real-world scale, polygon count and licence shown for each.',
  h1: '3D Models for VR and AR',
  licenceTitle: 'Licence: an app you sell needs Royalty Free models',
  browseTitle: 'More subjects for a VR scene',
  shot: {},
  groups: [
    { id: 'nature', h: 'Plants and trees for environments',
      more: ['/categories/nature-plants/', 'All nature and plants'],
      text: 'Grass, trees, a tumbleweed and flowers. Vegetation is where polygon counts run away fastest: the grass patches and the cherry tree are 600,000 polygons and more, because every blade and leaf is geometry. For a headset, use them as a source for baked cards or impostors. The single flowers and the branch are light.',
      slugs: ['centipede-warm-season-grass-982317', 'zoysia-grass-982776', 'flowering-cherry-tree-1435817', 'red-oak-old-tree-winter-1007063', 'desert-tumbleweed-1398401', 'branch-with-leaves-2-927705', 'orchid-flower-896518', 'blooming-red-hibiscus-flower-1648907'] },
    { id: 'interior', h: 'Interior and everyday props',
      more: ['/categories/furniture-interior/', 'All furniture and interior'],
      text: 'Objects a user can walk up to and recognise at arm length: a school desk, a chair, a bench, a washing machine, a bath, a chest. In VR, scale errors are felt at once, and these are built to real dimensions in centimetres.',
      slugs: ['school-desk-and-chair-1222969', 'plastic-chair-white-1828077', 'classic-park-bench-1339396', 'front-load-washing-machine-white-1287003', 'double-slipper-clawfoot-bath-897518', 'old-wooden-chest-945780', 'toilet-classic-white-1214493', 'sun-loungers-with-umbrella-1228533'] },
    { id: 'training', h: 'Subjects for training scenarios',
      more: ['/industries/simulation/', 'Simulation page'],
      text: 'Most commercial VR is training: medical, safety, industrial, driving. These are typical subjects for such scenes: a hospital bed, a crash test dummy, a fire hydrant, a car, a robot arm and a pallet jack. For a fuller selection, see the <a href="/industries/simulation/">simulation page</a>.',
      slugs: ['hospital-bed-2-995873', 'male-crash-test-dummy-3d-model-966514', 'fire-hydrant-nyc-3d-model-964266', 'generic-hybrid-car-942006', 'kuka-robot-lbr-iiwa-7-r800-3d-model-934426', 'pallet-jack-yellow-3d-model-926041'] },
    { id: 'headsets', h: 'Headsets and devices',
      more: ['/industries/hardware/', 'Electronics page'],
      text: 'Models of the hardware itself, for explainer videos, store pages and UI mock-ups. Branded headsets are Editorial.',
      slugs: ['oculus-rift-1011319', 'oculus-quest-2-standalone-vr-headset-with-controllers-1731836', 'black-smartphone-1500054', 'tablet-1383773'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = c => floor10(all.filter(r => r.category === c).length) + '+';
    return [
      [n('nature-plants'), 'nature and plant models'],
      [n('furniture-interior'), 'furniture and interior models'],
      [n('architecture-landmarks'), 'architecture models'],
      [n('electronics-gadgets'), 'electronics models'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for VR and AR projects from the 3D Molier studio catalog: vegetation, interior props, training subjects and headsets. We would rather be clear up front: the catalog is built for rendering and simulation, so the models are not optimised for a headset as delivered. What they give you is correct real-world scale and clean geometry to optimise from.</p>\n${P2}`,
  uses: [
    ['Scale', 'Models are built in centimetres to real dimensions. In a headset that is the difference between a believable room and an uncomfortable one.'],
    ['Polygon budget', 'Standalone headsets need very light scenes. Plan LODs or a low-poly bake, or ask us for a reduced version of the model you need.'],
    ['Materials', 'Materials are authored for V-Ray. Rebuild them as PBR in your engine; textures and non-overlapping UVs carry over.'],
    ['AR product viewers', 'Small generic objects convert to web and mobile formats with the least work.'],
  ],
  licence: licenceMixed,
  faq: (c) => [
    ['Are these models optimised for VR?', 'No. They are high-detail models at real-world scale. For a headset, plan to reduce polygon counts and rebuild materials, or order a reduced version from the studio.'],
    ['Do you supply glTF or USDZ for AR?', 'Formats vary by listing; check the format list on the TurboSquid product page. If the format you need is missing, ask us about a conversion.'],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('a low-poly version with LODs, PBR textures, or a specific export format'),
  ],
  browse: [
    ['/industries/simulation/', 'Simulation models'],
    ['/industries/medical/', 'Medical and anatomy'],
    ['/industries/architecture/', 'Architecture and landmarks'],
    ['/industries/game-development/', 'Game development'],
    ['/industries/synthetic-data/', 'Models for synthetic data'],
  ],
};
