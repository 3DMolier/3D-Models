/* Тема: Architecture 3D Models -> /industries/architecture/. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: 'architecture',
  preview: 'architecture-3d-models',
  label: 'Architecture',
  title: 'Architecture 3D Models: Landmarks, Buildings, Infrastructure and Site Details | 3D Molier',
  desc: 'Hand-picked architecture 3D models from the 3D Molier studio: world landmarks, buildings and arenas, bridges, dams and site details. Polygon count and licence shown for each.',
  h1: 'Architecture 3D Models',
  licenceTitle: 'Licence: famous buildings can be Editorial',
  browseTitle: 'Browse the rest of the architecture catalog',
  shot: {},
  groups: [
    { id: 'landmarks', h: 'World landmarks',
      more: ['/categories/architecture-landmarks/', 'All architecture and landmarks'],
      text: 'Monuments that a viewer recognises in one second: towers, ancient sites and modern icons. They are built as complete exteriors for wide and aerial shots. Check the licence line under each picture: some landmarks are listed as Editorial and some as Royalty Free.',
      slugs: ['eiffel-tower-1625177', 'colosseum-1358782', 'great-sphinx-of-giza-898890', 'sydney-opera-house-performing-arts-centre-1492942', 'glass-louvre-pyramid-1272188', 'cn-tower-toronto-1518220', 'tokyo-skytree-broadcasting-tower-1493319', 'torii-gate-itsukushima-shrine-1344019'] },
    { id: 'buildings', h: 'Buildings and arenas',
      more: ['/categories/architecture-landmarks/', 'All architecture and landmarks'],
      text: 'Complete buildings for city scenes and establishing shots: a hospital, a classical building with columns, a wooden church, a skyscraper, a museum and two sports venues. Large venues are heavy models, so check the polygon count before you plan a real-time scene.',
      slugs: ['hospital-building-1226681', 'building-with-columns-3d-model-1027691', 'old-wooden-church-1424471', 'mahanakhon-building-1478253', 'basketball-arena-1612609', 'new-national-olympic-stadium-tokyo-field-hockey-1518313', 'louvre-1272094', 'airport-area-1476865'] },
    { id: 'infrastructure', h: 'Bridges, dams and infrastructure',
      more: ['/industries/industrial-equipment/', 'Industrial equipment page'],
      text: 'Civil engineering structures: a dam, a rail viaduct section, a track section, a Roman aqueduct, a water tower and a panoramic lift. The rail and aqueduct models are sections, made to be repeated end to end. All six are generic designs under a Royalty Free licence.',
      slugs: ['hydroelectric-dam-1362739', 'high-speed-rail-bridge-section-1370125', 'direct-railway-section-1372507', 'aqueduct-section-greco-roman-1046424', 'water-storage-tower-1412722', 'panoramic-glass-elevator-1341398'] },
    { id: 'details', h: 'Columns, street furniture and site details',
      more: ['/categories/architecture-landmarks/', 'All architecture and landmarks'],
      text: 'The small things that make a rendering read as a real place: a classical column, concrete pillars, a window, street lamps, a billboard, an advertising column and a kiosk. They are meant to be placed many times.',
      slugs: ['ionic-column-greco-roman-1052262', 'concrete-pillars-set-1033049', 'plastic-window-981263', 'street-lamp-3d-model-966965', 'new-york-street-lamp-967278', 'billboard-3-966167', 'morris-column-1469606', 'information-kiosk-black-1215671'] },
  ],
  facts: ({ all, floor10 }) => {
    const d = all.filter(r => r.category === 'architecture-landmarks');
    const n = re => floor10(d.filter(r => re.test(r.name)).length) + '+';
    return [
      [floor10(d.length) + '+', 'architecture models'],
      [n(/tower|skyscraper|building|house|church|temple|castle|palace|stadium|arena/i), 'buildings and towers'],
      [n(/bridge|dam|aqueduct|tunnel|railway|road/i), 'bridges and infrastructure'],
      [n(/column|pillar|window|door|lamp|fence|gate|wall/i), 'building details'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} architecture models from the 3D Molier studio catalog: world landmarks, buildings and arenas, bridges and dams, and the small site details that finish a scene. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>\n${P2}`,
  uses: [
    ['Architectural visualization', 'Site details and street furniture can populate the surroundings of your own building. Most of them are Royalty Free.'],
    ['Film, broadcast and travel content', 'Landmarks are ready for aerial and establishing shots. For news, documentary and education an Editorial licence is enough.'],
    ['City and infrastructure scenes', 'Viaduct, track and aqueduct sections repeat end to end. Real-world scale keeps trains, vehicles and people in proportion.'],
    ['Games and real-time', 'Large buildings are heavy and need optimisation. Columns, lamps and barriers work with little change.'],
  ],
  licence: licenceMixed,
  faq: (c) => [
    ['Do the buildings have interiors?', 'They are exterior models unless the model name says otherwise. Facades, roofs and structure are detailed; rooms are not modelled.'],
    ['Can I use a model of a famous building in an advertisement?', `Check the licence under the picture. ${c.edCount} of the ${c.picked.length} models on this page are Editorial Uses Only. The rest are Royalty Free.`],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('a specific building from drawings or photos, or a simplified version for real time'),
  ],
  browse: [
    ['/categories/architecture-landmarks/', 'All architecture and landmarks'],
    ['/industries/event-management/', 'Stages, venues and event equipment'],
    ['/industries/industrial-equipment/', 'Industrial equipment'],
    ['/industries/simulation/', 'Simulation models'],
  ],
};
