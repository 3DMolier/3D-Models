/* Тема: Event and Stage 3D Models -> /industries/event-management/. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: 'event-management',
  preview: 'event-3d-models',
  label: 'Events',
  title: 'Event and Stage 3D Models: Stages, Truss, Lighting, Seating, Decor and Arenas | 3D Molier',
  desc: 'Hand-picked 3D models for event planning and stage design from the 3D Molier studio: stages, truss and lighting, audio, seating, barriers, party decor, awards and arenas. Polygon count and licence shown for each.',
  h1: 'Event and Stage 3D Models',
  licenceTitle: 'Licence: generic event equipment is Royalty Free',
  browseTitle: 'More for venue and event visuals',
  shot: {},
  groups: [
    { id: 'stage', h: 'Stage, truss, lighting and audio',
      more: ['/categories/architecture-landmarks/', 'All architecture models'],
      text: 'The pieces a stage plot is built from: an adjustable stage deck, a circular truss with lights, a roof-mounted lighting rig, a curtain, speakers and a DJ set. Lighting rigs are heavy models because every fixture is modelled, so check the polygon count before filling a large roof.',
      slugs: ['adjustable-stage-1253889', 'circular-truss-stage-lighting-1329540', 'roof-mounted-stage-lights-1417914', 'stage-curtain-1417929', 'passive-speaker-1357157', 'sound-reinforcement-loudspeaker-1357165', 'professional-dj-media-player-and-mixer-pioneer-1241351', 'red-carpet-1472422'] },
    { id: 'seating', h: 'Seating, booths and crowd control',
      more: ['/categories/furniture-interior/', 'All furniture and interior'],
      text: 'What surrounds the stage: chairs, bleachers, a photo booth, a security booth and barriers. These are the objects you place by the dozen or the hundred in a floor plan, and all of them are generic designs under a Royalty Free licence.',
      slugs: ['plastic-chair-white-1828077', 'tribunes-or-bleachers-1367354', 'throne-chair-1348118', 'photo-booth-cabin-digital-1410119', 'security-guards-booth-1370928', 'red-and-white-crowd-control-barriers-line-with-banners-2105703', 'concrete-barrier-967921', 'vintage-camping-tent-2-1005056'] },
    { id: 'decor', h: 'Party decor',
      more: ['/categories/signage-decor/', 'All signage and decor'],
      text: 'Balloons, confetti, flags, a party horn, a gift and a disco ball. Light, generic and Royalty Free, for invitations, promo graphics and venue mock-ups.',
      slugs: ['red-balloon-with-ribbon-1251960', 'blue-balloon-1253316', 'red-heart-shaped-foil-balloon-1815512', 'confetti-999258', 'triangle-flag-banner-3-1005115', 'party-horn-1388237', 'wedding-present-997572', 'disco-ball-rainbow-939054'] },
    { id: 'awards-arenas', h: 'Awards and arenas',
      more: ['/industries/architecture/', 'Architecture page'],
      text: 'Trophies for ceremony graphics and two complete sports venues for large-event visuals. The generic glass trophy is Royalty Free. Named awards and named venues are Editorial.',
      slugs: ['flame-glass-award-trophy-1509510', 'bafta-award-1127172', 'mtv-trophy-1124013', 'basketball-arena-1612609', 'new-national-olympic-stadium-tokyo-field-hockey-1518313', 'air-balloon-1235402'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = re => floor10(all.filter(r => re.test(r.name)).length) + '+';
    return [
      [n(/stage|truss|spotlight|speaker|microphone|curtain/i), 'stage, lighting and audio models'],
      [n(/chair|seat|bench|bleacher|tribune/i), 'chairs and seating models'],
      [n(/balloon|confetti|party|gift|present|christmas|wedding/i), 'party and holiday models'],
      [n(/trophy|award|medal|cup\b/i), 'trophies and awards'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for event planning and stage design from the 3D Molier studio catalog: stage and rigging, audio, seating, barriers, decor, awards and arenas. They are built to real-world scale, so a floor plan made with them holds true on site.</p>\n${P2}`,
  uses: [
    ['Stage and venue previsualisation', 'Real dimensions in centimetres: a truss, a stage deck and a chair take the space they would take in the hall.'],
    ['Client proposals', 'Generic equipment is Royalty Free and can go into a paid pitch or brochure.'],
    ['Promo graphics and invitations', 'Decor models are light and render fast for social formats.'],
    ['Broadcast and ceremony graphics', 'Named awards and venues are Editorial, which covers news and coverage of the event.'],
  ],
  licence: licenceMixed,
  faq: (c) => [
    ['Are the models to real scale?', 'Yes. Scenes are set up in centimetres and the models match the dimensions of the real object, which is what makes them usable for layout.'],
    ['Do the lights and speakers work as scene lights?', 'They are geometry and materials. Light sources are not part of the model, so you add your own lights in your software.'],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('a specific stage design, a branded backdrop, or your venue from plans'),
  ],
  browse: [
    ['/industries/architecture/', 'Architecture and landmarks'],
    ['/industries/advertising/', 'Models for advertising'],
    ['/categories/musical-instruments/', 'Musical instruments'],
    ['/categories/sports-recreation/', 'Sports and recreation'],
  ],
};
