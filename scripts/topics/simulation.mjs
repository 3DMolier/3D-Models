/* Тема: Simulation 3D Models -> /industries/simulation/. Страница по задаче (тренажёры), модели по возможности не повторяют другие темы.
   ВНИМАНИЕ: scripts/build-simulation-industry.mjs пересобирает этот же адрес по-старому - не запускать. */
export default {
  dir: 'simulation',
  preview: 'simulation-3d-models',
  label: 'Simulation',
  title: 'Simulation 3D Models: Driving, Rail, Flight, Maritime and Industrial Trainers | 3D Molier',
  desc: 'Hand-picked 3D models for training simulators and digital twins from the 3D Molier studio: road vehicles, trains, cockpits, vessels and industrial machinery. Real-world scale, polygon count and licence shown for each.',
  h1: 'Simulation 3D Models',
  licenceTitle: 'Licence: why generic models matter for a simulator',
  browseTitle: 'Browse by subject',
  shot: {
    "cargo-van-barn-doors-simple-interior-white-1826013": "/assets/img/topic/simulation/1826013.webp",
    "express-train-generic-1447345": "/assets/img/topic/simulation/1447345.webp"
  },
  groups: [
    { id: 'driving', h: 'Road vehicles for driving simulators',
      more: ['/categories/vehicles/', 'All vehicles'],
      text: 'A driving simulator needs traffic, and traffic is mostly ordinary vehicles. The models in this group are generic designs with no manufacturer badge: a pickup, a van, a semi-truck, a school bus, an ambulance. "Simple interior" in the name means the cabin is modelled at a basic level, enough for what is seen through the windows. The crash test dummy is here for safety and ergonomics work.',
      slugs: ['pickup-truck-generic-simple-interior-1464102', 'cargo-van-barn-doors-simple-interior-white-1826013', 'semi-truck-with-trailer-generic-simple-interior-1521260', 'heavy-duty-truck-with-trailer-1380931', 'school-bus-simple-interior-1000542', 'electric-driverless-bus-generic-1329411', 'modern-paramedic-ambulance-with-interior-1463230', 'male-crash-test-dummy-3d-model-966514'] },
    { id: 'rail', h: 'Trains, trams and rail infrastructure',
      more: ['/categories/vehicles/', 'All vehicles'],
      text: 'Rolling stock for driver training and passenger-flow studies: a high-speed set, a generic express train, a metro train and a tram, plus a section of high-speed viaduct to run them on. Trains are long and repeat car by car, so the polygon counts are high. Budget for instancing the cars in your engine.',
      slugs: ['express-train-generic-1447345', 'ice-train-927751', 'london-subway-train-s8-1305575', 'luxembourg-tram-urbos-1307562', 'high-speed-rail-bridge-section-1370125'] },
    { id: 'flight', h: 'Cockpits and flight training',
      more: ['/industries/aerospace/', 'Aircraft page'],
      text: 'Cockpits with modelled panels, a full-motion simulator cabin, a cockpit procedure trainer and a boarding bridge for ground-handling scenes. The cockpit models are the ones to use for procedure training, where the trainee has to find the right switch. For complete airframes, see the <a href="/industries/aerospace/">aircraft page</a>.',
      slugs: ['boeing-737-cockpit-1188630', 'airbus-h145-helicopter-cockpit-1339405', 'light-helicopter-control-panel-2-1041588', 'airplane-simulator-machine-generic-1329304', 'aircraft-cockpit-trainer-with-stairs-2576614', 'airport-passenger-boarding-jetway-bridge-1333068'] },
    { id: 'maritime', h: 'Maritime: bridge, controls and vessels',
      more: ['/industries/maritime/', 'Ships page'],
      text: 'A warship bridge superstructure, a motor boat control panel, and the vessels a bridge simulator has to show outside the window: a tanker, a container ship, a tug and a push boat.',
      slugs: ['military-ship-bridge-1574344', 'motor-boat-control-panel-1574353', 'oil-tanker-generic-1052807', 'container-ship-generic-1129472', 'deep-sea-tug-1137212', 'push-boat-ship-1118467'] },
    { id: 'industrial', h: 'Industrial machinery and digital twins',
      more: ['/industries/industrial-equipment/', 'Industrial equipment page'],
      text: 'Equipment for operator training and plant models: a robot arm, a conveyor, a wheel loader, a mobile crane, a tunnel boring machine, a substation, an offshore wind turbine and a drilling rig. The crane is a rigged model. The tunnel boring machine and the drilling rig are above 4 million polygons each and are meant for offline rendering or heavy optimisation.',
      slugs: ['kuka-kr-210-r3100-ultra-1074055', 'conveyor-belt-909860', 'generic-front-end-loader-919881', 'liebherr-ltm-1450-mobile-crane-rigged-1397696', 'tunnel-boring-machine-1439281', 'substation-1001940', 'offshore-wind-power-turbine-generic-1227301', 'semi-submersible-drilling-rig-1248496'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = (cat) => floor10(all.filter(r => r.category === cat).length) + '+';
    return [
      [n('vehicles'), 'vehicle models'],
      [n('aircraft'), 'aircraft models'],
      [n('ships'), 'ship and boat models'],
      [n('industrial-equipment'), 'industrial equipment models'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for training simulators and digital twins from the 3D Molier studio catalog: road vehicles, trains, cockpits, vessels and industrial machinery. Every model is built to the real size of the object, in centimetres, which is the first thing a simulator needs.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>`,
  uses: [
    ['Real-world scale', 'Models are built in centimetres to the dimensions of the real object. A truck next to a bus next to a pedestrian is right without rescaling, and sensor ranges and sight lines come out correct.'],
    ['Separate moving parts', 'Wheels, doors, booms and control surfaces are separate objects with pivots set, so they can be driven by your physics or animation system. Rigged models say so in the name.'],
    ['Polygon budget', 'These are high-detail assets. For a real-time simulator, plan to build LODs or ask us for a reduced version. The polygon count is under every picture.'],
    ['Synthetic data', 'The same models are used to generate training images for computer vision. For dataset-scale use, see <a href="/data-licensing/">data licensing</a>, which covers terms a marketplace licence does not.'],
  ],
  licence: ({ picked, edCount }) => `        <p>A simulator that is sold or delivered to a client is commercial use. That needs a <b>Royalty Free</b> model, and a model of a real product from a named manufacturer is not one: marketplaces list those as Editorial Uses Only. This is why the generic, unbranded models matter. On this page ${picked.length - edCount} of the ${picked.length} models are Royalty Free.</p>
        <p>The other ${edCount} are <b>Editorial Uses Only</b>, which covers education, internal training material, news and documentary. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: ({ picked, polys, edCount }) => [
    ['Are the models built to real-world scale?', 'Yes. Scenes are set up in centimetres and the model matches the dimensions of the real object. That is the main reason simulation teams use them.'],
    ['Can I use these models in a simulator we sell?', `Use the Royalty Free ones: ${picked.length - edCount} of the ${picked.length} models on this page. Models of a named manufacturer's product are Editorial Uses Only and do not cover a commercial product. If you need a specific vehicle without the brand, ask us about a generic version.`],
    ['Will they run in real time?', `Not without preparation. They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. The geometry is clean quads and triangles, so decimation and LOD generation behave predictably.`],
    ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
    ['Can you build a model to our simulator spec?', 'Yes. The studio takes custom orders: a fixed polygon budget, LODs, a specific hierarchy and naming, or a vehicle that is not in the catalog. Use the <a href="/custom-order/">custom order form</a>.'],
  ],
  browse: [
    ['/industries/military-defense/', 'Military: aircraft, armor, warships'],
    ['/industries/aerospace/', 'Civil aircraft'],
    ['/industries/medical/', 'Medical and anatomy'],
    ['/industries/maritime/', 'Ships and boats'],
    ['/industries/industrial-equipment/', 'Industrial equipment and robots'],
    ['/industries/synthetic-data/', 'Models for synthetic data'],
    ['/categories/vehicles/', 'Vehicles'],
    ['/categories/ships/', 'Ships'],
    ['/categories/industrial-equipment/', 'Industrial equipment'],
  ],
};
