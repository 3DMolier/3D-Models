/* Тема: Drone and UAV 3D Models -> /industries/drones/ (НОВЫЙ адрес; шаблон - aerospace). */
export default {
  dir: 'drones',
  template: 'aerospace',
  preview: 'drone-3d-models',
  label: 'Drones &amp; UAV',
  title: 'Drone and UAV 3D Models: Military UAVs, FPV, Quadcopters, Air Taxis and Counter-Drone Systems | 3D Molier',
  desc: 'Hand-picked drone 3D models from the 3D Molier studio: surveillance and strike UAVs, loitering munitions, FPV drones, quadcopters, eVTOL air taxis and counter-drone systems. Polygon count and licence shown for each.',
  h1: 'Drone and UAV 3D Models',
  licenceTitle: 'Licence: named systems are Editorial, generic designs are Royalty Free',
  browseTitle: 'Browse the rest of the drone catalog',
  shot: {
    "baykar-bayraktar-akinci-combat-drone-2133384": "/assets/img/topic/drones/2133384.webp",
    "kamikaze-fpv-attack-drone-with-rocket-grey-2553804": "/assets/img/topic/drones/2553804.webp",
    "quadcopter-fpv-drone-with-camera-and-battery-2553806": "/assets/img/topic/drones/2553806.webp",
    "fpv-drone-munition-set-with-3-warheads-2553662": "/assets/img/topic/drones/2553662.webp",
    "camcopter-s-100-naval-surveillance-drone-grey-2498875": "/assets/img/topic/drones/2498875.webp",
    "anti-drone-interceptor-uav-2580764": "/assets/img/topic/drones/2580764.webp"
  },
  groups: [
    { id: 'male-hale', h: 'Surveillance and strike UAVs',
      more: ['/categories/aircraft/drones/', 'All drones and UAVs'],
      text: 'Medium and high-altitude unmanned aircraft: the types that appear in defence news every week. They are lighter than crewed aircraft in polygon terms because there is no cockpit to model: the MQ-9 Reaper is under 40,000 polygons. Propellers, landing gear and sensor turrets are separate objects.',
      slugs: ['unmanned-combat-air-vehicle-mq-9-reaper-uav-961845', 'rq-4-global-hawk-uav-997299', 'iai-eitan-uav-1036244', 'elbit-hermes-450-israel-uav-957603', 'baykar-bayraktar-akinci-combat-drone-2133384', 'combat-drone-tai-anka-s-1912204', 'unmanned-aerial-vehicle-shahed-129-iran-1987176', 'chengdu-xianglong-wz7-uav-1882209'] },
    { id: 'loitering-fpv', h: 'Loitering munitions and FPV drones',
      more: ['/categories/aircraft/drones/', 'All drones and UAVs'],
      text: 'One-way attack drones and first-person-view quadcopters, the category that has grown fastest since 2022. The FPV models are generic designs under a Royalty Free licence. The named systems are Editorial.',
      slugs: ['hesa-shahed-136-kamikadze-drone-2046457', 'switchblade-600-drone-1956112', 'scalpel-kamikaze-drone-2177632', 'drone-iranian-arash-2-2227994', 'kamikaze-fpv-attack-drone-with-rocket-grey-2553804', 'quadcopter-fpv-drone-with-camera-and-battery-2553806', 'fpv-drone-munition-set-with-3-warheads-2553662', 'milanion-fp-5-loitering-munition-drone-with-jet-engine-2482012'] },
    { id: 'tactical', h: 'Small tactical and reconnaissance drones',
      more: ['/categories/aircraft/drones/', 'All drones and UAVs'],
      text: 'Hand-launched and catapult-launched reconnaissance aircraft, a ship-based rotary drone and a tail-sitter. These are small machines and small models, most of them between 14,000 and 75,000 polygons, which makes them practical for real-time scenes with many units.',
      slugs: ['aai-rq-7-shadow-uav-969532', 'remote-controlled-uas-rq-20b-puma-1227514', 'remote-controlled-uav-rq-11b-raven-1225658', 'russian-uav-orlan-10-2000276', 'shield-ai-mq-35-v-bat-drone-2562546', 'camcopter-s-100-naval-surveillance-drone-grey-2498875', 'tactical-quadrotor-stealthy-unmanned-aircraft-snipe-1229836', 'aerial-surveillance-drone-2341184'] },
    { id: 'civil', h: 'Camera and delivery quadcopters',
      more: ['/categories/aircraft/drones/', 'All drones and UAVs'],
      text: 'Consumer camera drones and delivery quadcopters. Branded consumer products are Editorial. The quadcopter with a security camera is a generic design under a Royalty Free licence.',
      slugs: ['dji-phantom-3-professional-quadcopter-red-3d-model-1077189', 'dji-avata-drone-1980650', 'antigravity-a1-drone-with-integrated-camera-2556961', 'quadcopter-with-security-camera-1609060', 'dhl-quadcopter-drone-1604597', 'amazon-prime-air-delivery-drone-with-package-1428903'] },
    { id: 'evtol', h: 'Air taxis and eVTOL',
      more: ['/industries/aerospace/', 'Aircraft page'],
      text: 'Electric vertical take-off aircraft for urban air mobility visuals: multi-rotor and tilt-rotor designs from several manufacturers. For conventional aircraft and helicopters, see the <a href="/industries/aerospace/">aircraft page</a>.',
      slugs: ['flying-air-taxi-toyota-evtol-2410838', 'evtol-flying-car-xpeng-x2-2003729', 'hyundai-s-a2-electric-air-taxi-with-tilt-rotors-light-on-white-2453863', 'qiang-217-autonomous-air-taxi-drone-white-2453751', 'autonomous-aerial-vehicle-ehang-184-1236953'] },
    { id: 'counter-ground', h: 'Counter-drone systems and ground equipment',
      more: ['/industries/military-defense/', 'Military page'],
      text: 'What surrounds the aircraft: ground control stations, launch vehicles, jammers, radar-based detection systems and an interceptor drone. A drone scene without the ground segment looks unfinished, and these are the pieces that complete it.',
      slugs: ['uav-ground-control-station-thrustmaster-joysticks-1742039', 'uav-ground-control-station-1735500', 'blighter-auds-anti-uav-defence-system-with-radar-set-1773080', 'x-madis-anti-drone-system-1896205', 'uav-suppressor-lpd-801-1941675', 'anti-drone-interceptor-uav-2580764', 'dongfeng-uav-launcher-vehicle-ctl-181-with-drone-2556720'] },
  ],
  facts: ({ all, floor10 }) => {
    const d = all.filter(r => /\b(uav|uas|drone|quadcopter|unmanned|evtol|air taxi)\b/i.test(r.name));
    const n = re => floor10(d.filter(r => re.test(r.name)).length) + '+';
    return [
      [floor10(d.length) + '+', 'drone and UAV models'],
      [n(/quadcopter|fpv/i), 'quadcopters and FPV drones'],
      [n(/kamikaze|loitering|munition|shahed|switchblade/i), 'loitering munitions'],
      [n(/anti|counter|suppressor|interceptor|jammer/i), 'counter-drone systems'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} drone models from the 3D Molier studio catalog: surveillance and strike UAVs, loitering munitions, FPV drones, small tactical aircraft, camera quadcopters, air taxis and counter-drone systems. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>`,
  uses: [
    ['Defence visualisation and news graphics', 'Named systems are recognisable and ready to render. For news, documentary and analysis an Editorial licence is enough.'],
    ['Training and simulation', 'Real-world scale, with propellers and control surfaces as separate objects. Small drones are light enough for scenes with many units. See <a href="/industries/simulation/">simulation models</a>.'],
    ['Drone detection and computer vision', 'Accurate silhouettes are what a detector learns from. For dataset-scale use, see <a href="/data-licensing/">data licensing</a>.'],
    ['Games and real-time', 'Use the generic Royalty Free designs if the game is sold. Most small drones need little optimisation, large UAVs need LODs.'],
  ],
  licence: ({ picked, edCount }) => `        <p>A drone from a named manufacturer is listed as <b>Editorial Uses Only</b>. On this page that applies to ${edCount} of the ${picked.length} models. Editorial use covers news, commentary, documentary, education, training material and portfolio work. It does not cover advertising, merchandise or anything offered for sale.</p>
        <p>The other ${picked.length - edCount} are generic designs under a <b>Royalty Free</b> licence: buy once and use in commercial work. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: ({ picked, polys, edCount }) => [
    ['Are the drone models rigged or animated?', 'Most are static models with propellers, gimbals and landing gear as separate objects with pivots set. A model that is rigged says so in its name.'],
    ['Can I use these models in a game or a commercial simulator?', `Use the Royalty Free ones: ${picked.length - edCount} of the ${picked.length} models on this page. Models of a named manufacturer's drone are Editorial Uses Only.`],
    ['How heavy are these models?', `They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. Small tactical drones are at the light end, complete ground systems at the heavy end.`],
    ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
    ['Can you build a drone that is not in the catalog?', 'Yes. The studio takes custom orders, including a generic unbranded version of a known type or a simplified version for real time. Use the <a href="/custom-order/">custom order form</a>.'],
  ],
  browse: [
    ['/categories/aircraft/drones/', 'All drones and UAVs'],
    ['/industries/military-defense/', 'Military: aircraft, armor, warships'],
    ['/industries/aerospace/', 'Civil aircraft and helicopters'],
    ['/industries/simulation/', 'Simulation models'],
  ],
};
