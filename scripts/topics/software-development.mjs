/* Тема: Tech 3D Models (серверы, роботы, устройства для макетов) -> /industries/software-development/. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: 'software-development',
  preview: 'tech-3d-models',
  label: 'Software &amp; Tech',
  title: 'Tech 3D Models for Software and IT Visuals: Servers, Robots, Devices and Control Rooms | 3D Molier',
  desc: 'Hand-picked 3D models for software, IT and AI visuals from the 3D Molier studio: server racks, robots, generic devices for interface mock-ups, satellites and a control room. Polygon count and licence shown for each.',
  h1: 'Tech 3D Models for Software and IT Visuals',
  licenceTitle: 'Licence: generic tech models are cleared for marketing',
  browseTitle: 'More for tech visuals',
  shot: {},
  groups: [
    { id: 'datacenter', h: 'Servers and data centre',
      more: ['/categories/electronics-gadgets/', 'All electronics and gadgets'],
      text: 'Software is invisible, so tech marketing shows the hardware it runs on. Server racks are the standard image for cloud, hosting and infrastructure. These are generic designs under a Royalty Free licence, and the rack sets can be repeated into a full hall.',
      slugs: ['generic-servers-in-rack-989094', 'generic-server-racks-set-989434', 'generic-servers-in-rack-3-989113', 'main-switchboard-1974341'] },
    { id: 'robots', h: 'Robots and automation',
      more: ['/industries/industrial-equipment/', 'Industrial equipment page'],
      text: 'Humanoid and industrial robots for AI, automation and robotics stories. The humanoids are generic or concept designs; the industrial arms are models of real machines and are Editorial.',
      slugs: ['modern-robot-1159558', 'digit-robot-2099666', 'humanoid-robot-male-poet-pose-2094967', 'cyborg-male-t-pose-2101323', 'kuka-robot-lbr-iiwa-7-r800-3d-model-934426', 'kuka-kr-210-r3100-ultra-1074055'] },
    { id: 'devices', h: 'Devices for interface mock-ups',
      more: ['/industries/hardware/', 'Electronics page'],
      text: 'Generic phone, tablet and laptops with the screen as a separate surface, ready for your product screenshot. For the full range of devices, see the <a href="/industries/hardware/">electronics page</a>.',
      slugs: ['black-smartphone-1500054', 'tablet-1383773', 'generic-thin-laptop-1428106', 'subnotebook-silver-1379962'] },
    { id: 'networks', h: 'Networks, satellites and control rooms',
      more: ['/categories/space-scifi/', 'All space and sci-fi'],
      text: 'Connectivity made visible: a communications satellite, a navigation satellite, a 5G antenna, a cell tower, a security camera and a full mission control room.',
      slugs: ['communications-satellite-1235517', 'gps-satellite-navstar-block-iif-933517', 'base-station-5g-mobile-network-antenna-on-post-1633889', 'cell-tower-1219166', 'cctv-camera-989126', 'nasa-mission-control-room-space-center-1503696'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = f => floor10(all.filter(f).length) + '+';
    return [
      [n(r => r.category === 'electronics-gadgets'), 'electronics models'],
      [n(r => /robot/i.test(r.name)), 'robot models'],
      [n(r => /server|rack|data center|datacenter/i.test(r.name)), 'server and rack models'],
      [n(r => /satellite|antenna|tower/i.test(r.name)), 'satellites, antennas and towers'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for software, IT and AI visuals from the 3D Molier studio catalog: servers, robots, generic devices, satellites and a control room. These are the objects that stand in for software in a keynote, a landing page or an explainer video.</p>\n${P2}`,
  uses: [
    ['Landing pages and keynotes', 'Generic servers, robots and devices are Royalty Free and can be used in marketing without a brand in the frame.'],
    ['Product screenshots in context', 'Place your interface on a generic phone, tablet or laptop screen.'],
    ['Explainers and documentation', 'Real-world scale and separate parts make it easy to animate a rack, a robot arm or a satellite.'],
    ['Robotics and AI training scenes', 'For dataset-scale use of the models, see <a href="/data-licensing/">data licensing</a>.'],
  ],
  licence: licenceMixed,
  faq: (c) => [
    ['Can I use these models on a commercial website or in an ad?', `Yes, the Royalty Free ones: ${c.picked.length - c.edCount} of the ${c.picked.length} models on this page. Models of real branded machines are Editorial Uses Only.`],
    ['Can I put my own screen image on a device?', 'Yes. The screen is a separate surface with its own material, and both licences allow editing.'],
    faqHeavy(c),
    FAQ_FORMATS,
    faqCustom('your own hardware product, a data centre layout, or a stylised version'),
  ],
  browse: [
    ['/industries/hardware/', 'Electronics and devices'],
    ['/industries/industrial-equipment/', 'Industrial equipment and robots'],
    ['/industries/synthetic-data/', 'Models for synthetic data'],
    ['/data-licensing/', 'Data licensing for AI'],
  ],
};
