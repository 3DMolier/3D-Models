/* Тема: Industrial Equipment 3D Models -> /industries/industrial-equipment/ (НОВЫЙ адрес; шаблон - aerospace). */
export default {
  dir: 'industrial-equipment',
  template: 'aerospace',
  preview: 'industrial-3d-models',
  label: 'Industrial',
  title: 'Industrial Equipment 3D Models: Energy, Oil and Gas, Construction, Robots and Agriculture | 3D Molier',
  desc: 'Hand-picked industrial 3D models from the 3D Molier studio: wind turbines and power plants, oil and gas equipment, cranes and construction machines, industrial robots, conveyors and farm machinery. Polygon count and licence shown for each.',
  h1: 'Industrial Equipment 3D Models',
  licenceTitle: 'Licence: most industrial models are cleared for commercial work',
  browseTitle: 'Browse the rest of the industrial catalog',
  shot: {
    "crawler-crane-liebherr-lr1250-1296437": "/assets/img/topic/industrial/1296437.webp"
  },
  groups: [
    { id: 'energy', h: 'Wind, power generation and grid',
      more: ['/categories/industrial-equipment/', 'All industrial equipment'],
      text: 'Wind turbines outside and inside, a substation, a generator set, a cross-section of a steam turbine and two power plant models. The cross-section shows the internal layout and is made for explainers and training material. The generic wind turbines are the lightest way to fill a wind farm scene.',
      slugs: ['offshore-wind-power-turbine-generic-1227301', 'generic-wind-turbine-1096440', 'wind-turbine-inside-1284635', 'substation-1001940', 'industrial-power-diesel-generator-generic-1311283', 'cross-section-of-steam-turbine-1400502', 'geothermal-power-plant-3d-model-1260647', 'variable-speed-pumped-storage-power-plant-1477097'] },
    { id: 'oil-gas', h: 'Oil and gas',
      more: ['/categories/industrial-equipment/', 'All industrial equipment'],
      text: 'From the wellhead to storage: a pump jack, a wellhead, a blow-out preventer, a fracking site, an offshore platform, a drilling rig and tanks. The drilling rig is the heaviest model in this group at over 4 million polygons. The blow-out preventer and the tanks are light and can be repeated across a site.',
      slugs: ['oil-pump-jack-910161', 'oil-gas-wellhead-2045481', 'blow-out-preventer-1027831', 'fracking-gas-platform-1063417', 'shell-perdido-oil-platform-1839899', 'semi-submersible-drilling-rig-1248496', 'oil-storage-tank-909456', 'lng-cryogenic-storage-tank-1235551'] },
    { id: 'construction', h: 'Cranes and construction machines',
      more: ['/categories/industrial-equipment/', 'All industrial equipment'],
      text: 'Mobile and crawler cranes, a loader, an excavator, a grader, a telehandler, a boom lift and a tunnel boring machine. Booms, buckets and outriggers are separate objects. The mobile crane and the road grader are rigged models. Machines from a named manufacturer are Editorial, the generic ones are Royalty Free.',
      slugs: ['liebherr-ltm-1450-mobile-crane-rigged-1397696', 'crawler-crane-liebherr-lr1250-1296437', 'generic-front-end-loader-919881', 'tracked-excavator-920156', 'road-grader-rigged-960154', 'telescopic-handler-forklift-jcb-535-95-yellow-3-940143', 'telescopic-boom-lift-jlg-450aj-yellow-2-1016725', 'tunnel-boring-machine-1439281'] },
    { id: 'robots-factory', h: 'Industrial robots and factory lines',
      more: ['/categories/industrial-equipment/', 'All industrial equipment'],
      text: 'Six-axis robot arms, a collaborative robot, a gripper, conveyors and packaging machines. Robot joints are separate objects with pivots on the axes, so the arm can be posed or driven from your own kinematics. The basic conveyor belt is light enough to repeat along a full line.',
      slugs: ['kuka-kr-210-r3100-ultra-1074055', 'kuka-robot-k-1000-titan-1034991', 'kuka-robot-lbr-iiwa-7-r800-3d-model-934426', 'robot-two-finger-gripper-robotic-1426303', 'conveyor-belt-909860', 'motorised-conveyor-belt-1329640', 'semi-automatic-pallet-wrapping-machine-1658016', 'bakery-foods-packaging-machine-1350965'] },
    { id: 'agriculture', h: 'Farm machinery',
      more: ['/categories/industrial-equipment/', 'All industrial equipment'],
      text: 'A tractor with a detailed interior, a sprayer, combine harvesters, a pivot irrigation system, grain storage and a driverless tractor concept. Farm machines are large and detailed, most of them between 200,000 and 1.3 million polygons.',
      slugs: ['generic-tractor-detailed-interior-dirty-1374691', 'farm-sprayer-generic-1492953', 'combine-harvester-generic-1848549', 'rice-combine-harvester-kubota-ar96-1508645', 'center-pivot-irrigation-system-1241323', 'farm-grain-storage-bin-1093737', 'self-driving-drone-tractor-1420100', 'zero-turn-lawn-mower-generic-1855646'] },
    { id: 'telecom-site', h: 'Telecom, site infrastructure and plant',
      more: ['/categories/industrial-equipment/', 'All industrial equipment'],
      text: 'Cell towers and a 5G antenna, electrical panels, pipework, scaffolding and a water treatment plant. These are the background pieces that make an industrial scene read as real, and all of them are generic designs under a Royalty Free licence.',
      slugs: ['cellular-tower-site-1219492', 'cell-tower-1219166', 'base-station-5g-mobile-network-antenna-on-post-1633889', 'main-switchboard-1974341', 'industrial-electrical-panel-6-976917', 'industrial-pipes-979191', 'scaffolding-965179', 'water-treatment-plant-industrial-structure-1545766'] },
  ],
  facts: ({ all, floor10 }) => {
    const d = all.filter(r => r.category === 'industrial-equipment');
    const n = re => floor10(d.filter(r => re.test(r.name)).length) + '+';
    return [
      [floor10(d.length) + '+', 'industrial equipment models'],
      [n(/robot|kuka|manipulator|gripper/i), 'industrial robots'],
      [n(/crane|excavator|loader|bulldozer|grader|forklift|lift/i), 'cranes and construction machines'],
      [n(/tractor|harvester|sprayer|farm|plow|grain|irrigation/i), 'farm machines'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} industrial models from the 3D Molier studio catalog: energy, oil and gas, construction machines, robots and factory lines, farm machinery and site infrastructure. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>`,
  uses: [
    ['Technical animation and explainers', 'Cross-sections and separate moving parts are made for showing how a machine or a plant works.'],
    ['Operator training and digital twins', 'Real-world scale in centimetres, with booms, joints and buckets as separate objects with pivots set. See <a href="/industries/simulation/">simulation models</a>.'],
    ['Tender and investor visuals', 'Generic Royalty Free equipment can go straight into client presentations and marketing renders.'],
    ['Robotics and synthetic data', 'Robot arms, conveyors and site equipment for building training scenes. For dataset-scale use, see <a href="/data-licensing/">data licensing</a>.'],
  ],
  licence: ({ picked, edCount }) => `        <p>Most industrial equipment in the catalog is modelled as a generic design, with no manufacturer badge, and is <b>Royalty Free</b>: buy once and use in commercial work. On this page that applies to ${picked.length - edCount} of the ${picked.length} models.</p>
        <p>The other ${edCount} show a machine from a named manufacturer and are listed as <b>Editorial Uses Only</b>, which covers education, training material, news and documentary but not advertising. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: ({ picked, polys, edCount }) => [
    ['Are these CAD models?', 'No. They are polygon models built for rendering, animation and simulation, not engineering CAD. They match the real dimensions and look of the equipment, but they do not carry manufacturing tolerances or internal parts unless the model is a cut-away.'],
    ['Do the machines move?', 'Moving parts are separate objects with pivots set: crane booms, excavator arms, robot joints. Models that come with a rig say so in the name.'],
    ['How heavy are these models?', `They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. Panels and wellhead equipment are at the light end. Drilling rigs and the tunnel boring machine are at the heavy end.`],
    ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
    ['Can you model our own equipment?', 'Yes. The studio takes custom orders from drawings, photos or CAD: a visual model of your machine, a cut-away, or a simplified version for real time. Use the <a href="/custom-order/">custom order form</a>.'],
  ],
  browse: [
    ['/categories/industrial-equipment/', 'All industrial equipment'],
    ['/industries/simulation/', 'Simulation models'],
    ['/industries/maritime/', 'Ships and offshore vessels'],
    ['/industries/hardware/', 'Electronics and devices'],
  ],
};
