/* Тема: 3D Models for Synthetic Data -> /industries/synthetic-data/ (НОВЫЙ адрес; шаблон - aerospace).
   Не дублирует /data-licensing/ (там - лицензирование каталога как датасета): здесь подбор моделей под задачи
   компьютерного зрения. О правах на обучение - ТОЛЬКО ссылкой на /data-licensing/, без утверждений о лицензии площадки. */
export default {
  dir: 'synthetic-data',
  template: 'aerospace',
  preview: 'synthetic-data-3d-models',
  label: 'Synthetic Data',
  title: '3D Models for Synthetic Data: Vehicles, People, Street Objects and Warehouse Assets | 3D Molier',
  desc: 'Hand-picked 3D models for synthetic data generation from the 3D Molier studio: generic vehicles, people, street furniture, warehouse and household objects. Real-world scale, named parts, polygon count shown for each.',
  h1: '3D Models for Synthetic Data',
  licenceTitle: 'Licence: marketplace purchase and training data are two different things',
  browseTitle: 'More subjects for a dataset',
  shot: {
    "business-woman-african-american-rigged-2-934045": "/assets/img/topic/synthetic-data/934045.webp",
    "blue-painted-mailbox-1511384": "/assets/img/topic/synthetic-data/1511384.webp"
  },
  groups: [
    { id: 'road', h: 'Road users for driving and traffic datasets',
      more: ['/categories/vehicles/', 'All vehicles'],
      text: 'A perception dataset needs the ordinary traffic mix: cars, a pickup, a truck, buses, a bicycle and a motorcycle. Every model in this group is a generic design with no manufacturer badge, so the class label is "car" or "bus", not a brand. They are built to real dimensions, which keeps bounding boxes and depth values physically correct.',
      slugs: ['generic-hybrid-car-942006', 'sport-sedan-generic-1530480', 'pickup-truck-generic-simple-interior-1464102', 'semi-truck-with-trailer-generic-simple-interior-1521260', 'electric-driverless-bus-generic-1329411', 'school-bus-simple-interior-1000542', 'mountain-bike-generic-2-1048691', 'electric-sport-motorcycle-1706862'] },
    { id: 'people', h: 'People',
      more: ['/categories/characters-people/', 'All characters and people'],
      text: 'Pedestrians and workers of different ages, builds and clothing: office wear, casual wear, hi-vis and overalls. Models in a T-pose or A-pose are meant to be rigged and posed in your own pipeline. The two rigged characters can be posed as delivered.',
      slugs: ['businessman-910251', 'business-woman-african-american-rigged-2-934045', 'construction-worker-with-hardhat-standing-pose-1140028', 'factory-worker-orange-overalls-with-hardhat-standing-pose-1141010', 'worker-wearing-boiler-suit-1141056', 'food-delivery-man-rigged-1819627', 'black-elderly-man-everyday-style-t-pose-2015209', 'casual-style-black-girl-child-t-pose-2093431'] },
    { id: 'street', h: 'Street furniture and roadside objects',
      more: ['/categories/architecture-landmarks/', 'All architecture models'],
      text: 'The static objects that fill a street scene and cause most false positives: benches, lamps, a bus stop, barriers, a hydrant, a mailbox. They are light models, a few thousand to a few tens of thousands of polygons, so they can be scattered by the hundred.',
      slugs: ['classic-park-bench-1339396', 'street-lamp-3d-model-966965', 'new-york-bus-stop-967266', 'concrete-barrier-967921', 'plastic-jersey-barrier-1496331', 'fire-hydrant-nyc-3d-model-964266', 'police-wooden-traffic-barricade-2343184', 'blue-painted-mailbox-1511384'] },
    { id: 'warehouse', h: 'Warehouse and logistics',
      more: ['/categories/containers-storage/', 'All containers and storage'],
      text: 'Assets for mobile-robot and pick-and-place training: a shipping container, pallets, a pallet jack, racks, boxes, crates and a conveyor. Pallets and boxes are the objects a warehouse robot sees most. The box and the crate are also the lightest models in this group.',
      slugs: ['20-ft-iso-container-white-955965', 'plastic-pallet-3d-model-921023', 'pallet-jack-yellow-3d-model-926041', 'pallet-rack-section-1329657', 'warehouse-rack-921437', 'cardboard-box-3-924660', 'wooden-shipping-crate-921125', 'conveyor-belt-909860'] },
    { id: 'objects', h: 'Everyday objects',
      more: ['/catalog/', 'Full catalog'],
      text: 'Small objects for manipulation and indoor recognition tasks: a phone, a laptop, a tablet, cutlery, a paint can, a chair, a school desk and a security camera. Generic designs again, so nothing in the frame depends on a brand.',
      slugs: ['black-smartphone-1500054', 'generic-thin-laptop-1428106', 'tablet-1383773', 'silverware-set-1456447', 'closed-paint-can-910614', 'plastic-chair-white-1828077', 'school-desk-and-chair-1222969', 'cctv-camera-989126'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = (cat) => floor10(all.filter(r => r.category === cat).length) + '+';
    return [
      [n('vehicles'), 'vehicle models'],
      [n('characters-people'), 'character and people models'],
      [n('furniture-interior'), 'furniture and interior models'],
      [n('electronics-gadgets'), 'electronics models'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models for building synthetic training scenes, from the 3D Molier studio catalog: road users, people, street furniture, warehouse assets and everyday objects. All of them are generic designs made by one studio to one standard, which is what keeps a synthetic dataset consistent.</p>
        <p>Each group starts with a short note on why these objects matter for a dataset. Under every picture you will see the polygon count, texture size and licence.</p>`,
  uses: [
    ['Metric scale', 'Models are built in centimetres to real dimensions. Depth, size and distance labels come out correct without a calibration pass.'],
    ['Named parts and materials', 'Objects and materials are separate and named, so per-object and per-material segmentation masks can be rendered directly.'],
    ['One standard across classes', 'A car, a pedestrian and a pallet from the same studio share scale conventions, pivots and UV practice. That removes a common source of noise in assembled datasets.'],
    ['Polygon budget', 'These are high-detail assets. For large randomised scenes, plan to decimate the heavy vehicles or ask us for reduced versions.'],
  ],
  licence: ({ picked }) => `        <p>Buying a model on the marketplace gives you the marketplace licence for that model. Using 3D assets as training data, especially at dataset scale, is a different kind of use, and it is licensed by the studio directly.</p>
        <p>We are the author of every model in the catalog, so we can license the files themselves for machine learning, with documented provenance. Terms, scope and pricing are agreed per dataset. Start on the <a href="/data-licensing/">data licensing page</a>, which explains what the licence covers and how to request a quote.</p>`,
  faq: ({ picked, polys }) => [
    ['Can I use these models to train an AI model?', 'For training use, talk to us rather than relying on a marketplace purchase. We license the catalog for machine learning directly, as its author. See <a href="/data-licensing/">data licensing</a>.'],
    ['Why generic models and not real brands?', 'For most perception tasks the class is what matters, not the brand, and a generic design carries no third-party trademark into your dataset.'],
    ['How heavy are these models?', `They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. Street objects and boxes are at the light end, vehicles at the heavy end.`],
    ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. For a licensed dataset, formats and metadata are agreed per deal.'],
    ['Can you produce classes that are missing from the catalog?', 'Yes. The studio produces new models to the same standard to fill gaps in a dataset. Describe the classes and the volume in the <a href="/data-licensing/">data licensing</a> request.'],
  ],
  browse: [
    ['/data-licensing/', 'Data licensing for AI, robotics and simulation'],
    ['/industries/simulation/', 'Simulation models'],
    ['/industries/drones/', 'Drones and UAVs'],
    ['/industries/military-defense/', 'Military: aircraft, armor, warships'],
    ['/industries/industrial-equipment/', 'Industrial equipment and robots'],
    ['/industries/medical/', 'Medical and anatomy'],
  ],
};
