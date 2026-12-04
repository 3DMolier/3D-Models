/* Тема: Military 3D Models -> /industries/military-defense/ (опубликована 03.12.2026). */
export default {
  dir: 'military-defense',
  preview: 'military-3d-models',
  label: 'Military &amp; Defense',
  title: 'Military 3D Models: Aircraft, Tanks, Warships and Missiles | 3D Molier',
  desc: 'Hand-picked military 3D models from the 3D Molier studio: fighter jets, helicopters, tanks, warships, submarines, missiles and drones. Real-world scale, with polygon counts and licence for each.',
  h1: 'Military 3D Models',
  licenceTitle: 'Licence: read this before a commercial project',
  browseTitle: 'Browse the rest of the military catalog',
  // Главный кадр карточки иногда крупный план. Здесь - ручная замена на кадр, где модель видна целиком.
  shot: {
  "fighter-eurofighter-typhoon-1084737": "/assets/img/topic/military/1084737.webp",
  "fighter-aircraft-saab-jas-39-gripen-1078094": "/assets/img/topic/military/1078094.webp",
  "fighter-f-16-fighting-falcon-us-air-force-1046102": "/assets/img/topic/military/1046102.webp",
  "sikorsky-uh-60-black-hawk-us-military-utility-helicopter-1085902": "/assets/img/topic/military/1085902.webp",
  "ah-64d-apache-longbow-1091351": "/assets/img/topic/military/1091351.webp",
  "military-transport-aircraft-v-22-osprey-1093058": "/assets/img/topic/military/1093058.webp",
  "attack-helicopter-bell-ah-1z-viper-929526": "/assets/img/topic/military/929526.webp",
  "boeing-b52-stratofortress-strategic-bomber-1610999": "/assets/img/topic/military/1610999.webp",
  "boeing-c17-globemaster-iii-cargo-door-open-1892082": "/assets/img/topic/military/1892082.webp",
  "zumwalt-class-destroyer-us-stealth-ship-1098036": "/assets/img/topic/military/1098036.webp",
  "virginia-class-submarine-ssn-774-1105313": "/assets/img/topic/military/1105313.webp"
},
  groups: [
  { id: 'combat-aircraft', h: 'Fighter jets and bombers',
    more: ['/categories/aircraft/fighter-jets/', 'All fighter jets'],
    text: 'Fixed-wing combat aircraft are the models people zoom in on, so the things to check are panel lines, landing gear bays and the cockpit. Our fighters are modelled with the gear, canopy and control surfaces as separate objects with pivots in the right place, which is what you need for a take-off shot or a walk-around in a trainer. Texture sets are 4K or 8K. Polygon counts run from about 95,000 for the Gripen to 1.6 million for the B-2, so check the figure under each picture before you plan a real-time scene.',
    slugs: ['stealth-multirole-fighter-f-35-lightning-ii-1211595', 'fighter-f-16-fighting-falcon-us-air-force-1046102', 'f-22-raptor-3d-model-1066396', 'stealth-bomber-b-2-spirit-1127231', 'attack-aircraft-a-10-thunderbolt-ii-1112752', 'fighter-eurofighter-typhoon-1084737', 'fighter-aircraft-saab-jas-39-gripen-1078094', 'boeing-b52-stratofortress-strategic-bomber-1610999'] },
  { id: 'helicopters-transport', h: 'Helicopters and transport aircraft',
    more: ['/categories/aircraft/helicopters/', 'All helicopters'],
    text: 'Utility and attack helicopters, tiltrotors and airlifters. These are the workhorses of training scenes: troop insertion, medevac, cargo drops, refuelling. Rotor hubs and blades are separate so they can be spun or folded, and cargo doors and ramps open on the models that say so in the name, such as the C-17 with its cargo door open.',
    slugs: ['sikorsky-uh-60-black-hawk-us-military-utility-helicopter-1085902', 'ah-64d-apache-longbow-1091351', 'us-army-transport-helicopter-ch-47-chinook-1214635', 'military-transport-aircraft-v-22-osprey-1093058', 'lockheed-c-130-hercules-us-military-transport-aircraft-1121545', 'airbus-a400m-atlas-turboprop-military-transport-aircraft-1605777', 'boeing-c17-globemaster-iii-cargo-door-open-1892082', 'attack-helicopter-bell-ah-1z-viper-929526'] },
  { id: 'armor', h: 'Tanks and armored vehicles',
    more: ['/categories/military-vehicles/', 'All military vehicles'],
    text: 'Main battle tanks, infantry carriers, rocket artillery and trucks. Tracked vehicles are heavy by nature: every track link and road wheel is real geometry, which is why the T-72B3 passes 1.3 million polygons. If you need the turret to traverse and the suspension to work without building the rig yourself, look for "Rigged" in the model name. Most vehicles exist in several paint schemes (desert, woodland camo, plain green) as separate listings.',
    slugs: ['m1-abrams-3d-model-1031832', 't-72b3-soviet-main-battle-tank-1123019', 'interim-armored-vehicle-stryker-m1126-1107927', 'amphibious-armoured-personnel-carrier-btr-80-1043061', 'humvee-m1151-desert-1106487', 'm142-himars-multiple-rocket-launcher-desert-1848575', 'mpv-4x4-bushmaster-camo-1305577', 'us-military-cargo-truck-m35a2-camo-1062741'] },
  { id: 'naval', h: 'Warships and submarines',
    more: ['/categories/ships/naval-ships/', 'All naval ships'],
    text: 'Destroyers, amphibious ships, cutters, landing craft and submarines, built from open-source references to real-world length and beam. Surface ships include deck equipment, radar masts and weapon mounts as separate objects. Submarines are exterior models: hull, sail, planes and propulsor. For a fleet scene, the collections section has multi-ship sets sold as one product.',
    slugs: ['arleigh-burke-destroyer-porter-ddg-78-1157592', 'zumwalt-class-destroyer-us-stealth-ship-1098036', 'uss-america-lha-6-1574355', 'san-antonio-class-amphibious-transport-dock-1652261', 'coast-guard-cutter-jacob-poroo-sentinel-class-ship-1329543', 'virginia-class-submarine-ssn-774-1105313', 'us-nuclear-submarine-ohio-class-1174270', 'landing-craft-utility-class-1627-2-1033497'] },
  { id: 'missiles-air-defense', h: 'Missiles, artillery and air defense',
    more: ['/categories/weapons/missiles-rockets/', 'All missiles and rockets'],
    text: 'Shoulder-fired launchers, anti-ship missiles, towed howitzers and complete air defense batteries. The "battle position" and "set" models include the launcher, the round and the support equipment arranged as deployed, which saves scene-building time for explainer animations and news graphics.',
    slugs: ['anti-tank-missile-fgm-148-javelin-set-1125497', 'fim-92-stinger-set-1116334', 'terminal-high-altitude-area-defense-thaad-battle-position-1232884', 'nasams-missile-system-ready-to-attack-1965702', 'russian-s-400-triumf-air-defense-system-vehicle-1238168', 'battle-position-howitzer-m777-155mm-desert-3d-model-1311902', 'agm-84-harpoon-missile-1393841', 'hypersonic-missile-agm-183a-arrw-1918598'] },
  { id: 'unmanned', h: 'Drones and unmanned systems',
    more: ['/categories/aircraft/drones/', 'All drones and UAVs'],
    text: 'Unmanned aircraft, from the MQ-9 Reaper and the RQ-4 Global Hawk to small tactical reconnaissance drones. These models are lighter than crewed aircraft (the Reaper is under 40,000 polygons), which makes them the easiest military assets to drop into a real-time scene or a large synthetic-data batch.',
    slugs: ['unmanned-combat-air-vehicle-mq-9-reaper-uav-961845', 'rq-4-global-hawk-uav-997299', 'combat-drone-tai-anka-s-1912204', 'aai-rq-7-shadow-uav-969532'] },
],
  facts: ({ cnt, floor10 }) => [
  [floor10(cnt(/helicopter/i, ['aircraft'])) + '+', 'helicopters'],
  [floor10(cnt(/submarine/i, ['ships'])) + '+', 'submarines'],
  [floor10(cnt(/missile|rocket/i, ['weapons', 'military-vehicles', 'vehicles'])) + '+', 'missiles and launchers'],
  [floor10(cnt(/\btanks?\b/i, ['military-vehicles', 'weapons', 'collections-sets'])) + '+', 'tanks and tank sets'],
],
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} military models from the 3D Molier studio catalog: combat aircraft, helicopters, armor, warships, missile systems and drones. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>`,
  uses: [
  [
    "Training and simulation",
    "Scale and hierarchy matter most. Every model is in centimetres at real size, and moving parts (turrets, rotors, ramps, control surfaces) are separate objects with pivots set. See <a href=\"/industries/simulation/\">simulation models</a>."
  ],
  [
    "Film, broadcast and news graphics",
    "Use the models as they are. 4K textures and full exterior detail hold up in close shots. For news and documentary, an Editorial licence is enough."
  ],
  [
    "Games and real-time",
    "Budget time for optimisation. Start with the lighter assets (drones, missiles, the Gripen) or ask us for a reduced version of the model you need."
  ],
  [
    "Synthetic data for computer vision",
    "Accurate silhouettes and real proportions are what detection models learn from. For dataset-scale use, see <a href=\"/data-licensing/\">data licensing</a>, which covers terms a marketplace licence does not."
  ]
],
  licence: ({ picked, edCount }) => `        <p>Military hardware is almost always a real product from a real manufacturer, and marketplaces list such models as <b>Editorial Uses Only</b>. On this page that applies to ${edCount} of the ${picked.length} models. Editorial use covers news, commentary, documentary, education, training material and portfolio work. It does not cover advertising, merchandise or anything offered for sale.</p>
        <p>Models that do not show a branded product are <b>Royalty Free</b>: buy once and use in commercial work. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: ({ picked, polys, edCount }) => [
  ['Are these models game-ready?', `Not out of the box, and we would rather say so. They are built as high-detail hero assets: the lightest model on this page is ${polys[0].toLocaleString('en-US')} polygons and the heaviest is ${polys[polys.length - 1].toLocaleString('en-US')}. For a real-time engine, plan to reduce the mesh or build LODs. The geometry is clean quads and triangles, so decimation and retopology behave predictably.`],
  ['Can I use a model of a real aircraft or tank in a commercial project?', `Check the licence first. ${edCount} of the ${picked.length} models on this page are listed as Editorial Uses Only, because they show real hardware made by a named manufacturer. Editorial covers news, documentary, education and training material. It does not cover advertising or products for sale. The <a href="/license/">licence page</a> explains both licences with examples.`],
  ['Are the models built to real-world scale?', 'Yes. Scenes are set up in centimetres and the model matches the dimensions of the real object, so a tank parked next to a helicopter is the right size without rescaling. That is the main reason simulation teams use them.'],
  ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
  ['Can you build a vehicle or system that is not in the catalog?', 'Yes. The studio takes custom orders, including variants of an existing model: a different paint scheme, an opened hatch, a simplified version for real time. Use the <a href="/custom-order/">custom order form</a> and name the model you want to start from.'],
],
  browse: [
  [
    "/categories/military-vehicles/",
    "Military vehicles"
  ],
  [
    "/categories/aircraft/fighter-jets/",
    "Fighter jets"
  ],
  [
    "/categories/aircraft/helicopters/",
    "Helicopters"
  ],
  [
    "/categories/aircraft/drones/",
    "Drones and UAVs"
  ],
  [
    "/categories/ships/naval-ships/",
    "Naval ships"
  ],
  [
    "/categories/ships/submarines/",
    "Submarines"
  ],
  [
    "/categories/weapons/missiles-rockets/",
    "Missiles and rockets"
  ],
  [
    "/industries/drones/",
    "Drones and UAVs"
  ],
  [
    "/industries/maritime/",
    "Civil and support ships"
  ],
  [
    "/collections/military/",
    "Military collections (multi-model sets)"
  ]
],
};
