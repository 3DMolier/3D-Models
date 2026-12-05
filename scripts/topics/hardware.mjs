/* Тема: Electronics 3D Models -> /industries/hardware/. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: 'hardware',
  preview: 'electronics-3d-models',
  label: 'Hardware',
  title: 'Electronics 3D Models: Phones, Laptops, Cameras, Audio, TVs and Components | 3D Molier',
  desc: 'Hand-picked electronics 3D models from the 3D Molier studio: smartphones, tablets, laptops, cameras, headphones, TVs and electrical components. Generic and branded, with polygon count and licence shown for each.',
  h1: 'Electronics and Hardware 3D Models',
  licenceTitle: 'Licence: generic devices are Royalty Free, branded devices are Editorial',
  browseTitle: 'Browse the rest of the electronics catalog',
  shot: {},
  groups: [
    { id: 'mobile', h: 'Phones, tablets and laptops',
      more: ['/categories/electronics-gadgets/', 'All electronics and gadgets'],
      text: 'The devices that end up in almost every product video and app mock-up. Most generic models have no logo and are Royalty Free, so they can carry your interface in a paid campaign. Branded models are Editorial. The licence is written under each picture. The screen is a separate surface on each, ready for your own image.',
      slugs: ['black-smartphone-1500054', 'smartphone-orange-generic-1428190', 'tablet-1383773', 'generic-thin-laptop-1428106', 'subnotebook-silver-1379962', 'generic-laptop-10-991157', 'ipad-pro-silver-962813', 'ipad-pro-2020-129-inch-silver-1562907'] },
    { id: 'camera-audio', h: 'Cameras and audio',
      more: ['/categories/electronics-gadgets/', 'All electronics and gadgets'],
      text: 'A generic SLR, a lens, headphones and earbuds, plus a few recognisable branded pieces for editorial and review content.',
      slugs: ['digital-camera-slr-generic-934661', 'camera-lense-1350959', 'wireless-headphones-generic-1350193', 'bose-quiet-comfort-headphones-black-lying-on-1350296', 'apple-airpods-set-1092671', 'polaroid-film-camera-917463'] },
    { id: 'tv-retro', h: 'TVs, phones and retro hardware',
      more: ['/categories/electronics-gadgets/', 'All electronics and gadgets'],
      text: 'A modern smart TV next to the hardware of earlier decades: a CRT television, a classic desktop computer, a corded phone, an office IP phone. Retro devices are popular for period sets and nostalgia graphics.',
      slugs: ['samsung-4k-suhd-js7000-series-smart-tv-55-inch-964894', 'sony-trinitron-kv-27s46-retro-crt-tv-1614329', 'apple-performa-plus-display-945642', 'retro-design-corded-landline-phone-1387633', 'cisco-unified-ip-phone-7961g-1037445', 'samsung-tv-remote-control-3d-model-1362779'] },
    { id: 'components', h: 'Components, teardowns and power',
      more: ['/industries/industrial-equipment/', 'Industrial equipment page'],
      text: 'What is inside and behind the devices: a phone taken apart into its components, a fuel cell stack, a power transformer, a fuse box, a switchboard and a security camera. The disassembled phone is made for explainer and repair content, with every part as a separate object.',
      slugs: ['iphone-11-fully-disassembled-1647020', 'fuel-cell-stack-980430', 'overload-distribution-power-transformer-1306764', 'fuse-box-976397', 'main-switchboard-1974341', 'cctv-camera-989126'] },
  ],
  facts: ({ all, floor10 }) => {
    const d = all.filter(r => r.category === 'electronics-gadgets');
    const n = re => floor10(d.filter(r => re.test(r.name)).length) + '+';
    return [
      [floor10(d.length) + '+', 'electronics models'],
      [n(/phone|iphone|smartphone/i), 'phones'],
      [n(/laptop|notebook|macbook|computer|tablet|ipad/i), 'laptops, tablets and computers'],
      [n(/camera|headphone|speaker|earbud|microphone|tv\b|television/i), 'cameras, audio and TVs'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} electronics models from the 3D Molier studio catalog: phones, tablets, laptops, cameras, audio, TVs and components. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>\n${P2}`,
  uses: [
    ['App and interface mock-ups', 'Put your screen design on a generic phone, tablet or laptop. Generic devices are Royalty Free and safe for paid campaigns.'],
    ['Reviews, news and explainers', 'Branded devices are recognisable and cover editorial use: reviews, news, education.'],
    ['Product and packaging visuals', 'Real-world scale keeps a device the right size next to a hand, a desk or a box.'],
    ['Technical animation', 'The disassembled phone and the power components are made for showing how hardware works.'],
  ],
  licence: licenceMixed,
  faq: (c) => [
    ['Can I put my own screen image on a device?', 'Yes. The screen is a separate surface with its own material. Both licences allow editing.'],
    ['Can I use an iPhone or iPad model in an advertisement?', `No. Models of branded devices are Editorial Uses Only. Use one of the generic devices: ${c.picked.length - c.edCount} of the ${c.picked.length} models on this page are Royalty Free.`],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('your own device from drawings or CAD, an exploded view, or a colour range'),
  ],
  browse: [
    ['/categories/electronics-gadgets/', 'All electronics and gadgets'],
    ['/industries/software-development/', 'Servers, robots and tech visuals'],
    ['/industries/advertising/', 'Models for advertising'],
    ['/industries/industrial-equipment/', 'Industrial equipment'],
  ],
};
