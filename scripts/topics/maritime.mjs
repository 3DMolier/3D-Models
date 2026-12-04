/* Тема: Ship 3D Models -> /industries/maritime/ (НОВЫЙ адрес; шаблон - страница aerospace). Боевые корабли и подлодки ВМС - в теме military. */
export default {
  dir: 'maritime',
  template: 'aerospace',
  preview: 'ship-3d-models',
  label: 'Maritime',
  title: 'Ship 3D Models: Cargo Ships, Tankers, Cruise Ships, Naval Vessels and Yachts | 3D Molier',
  desc: 'Hand-picked ship 3D models from the 3D Molier studio: container ships, tankers, cruise ships, ferries, tugs, offshore vessels, patrol ships, submarines and yachts. Polygon count and licence shown for each.',
  h1: 'Ship 3D Models',
  licenceTitle: 'Licence: generic ships are Royalty Free, named ships are Editorial',
  browseTitle: 'Browse the rest of the ship catalog',
  shot: {
    "car-carrier-cargo-ship-1942215": "/assets/img/topic/maritime/1942215.webp",
    "flat-top-barge-1311275": "/assets/img/topic/maritime/1311275.webp",
    "cable-laying-vessel-2175522": "/assets/img/topic/maritime/2175522.webp",
    "araho-freezer-processor-factory-trawler-1513420": "/assets/img/topic/maritime/1513420.webp",
    "mark-v-special-operations-craft-2217488": "/assets/img/topic/maritime/2217488.webp"
  },
  groups: [
    { id: 'cargo-tankers', h: 'Cargo ships and tankers',
      more: ['/categories/ships/', 'All ships'],
      text: 'Container ships, tankers, a gas carrier, a car carrier and heavy-lift vessels. Loaded container ships are heavy because every container is geometry: the generic container ship is 5.8 million polygons. The oil tanker, the gas carrier, the car carrier and the supertanker are unbranded designs under a Royalty Free licence, which makes them the safe choice for port and logistics visuals made for a client.',
      slugs: ['container-ship-generic-1129472', 'madrid-maersk-container-ship-loaded-1778895', 'oil-tanker-generic-1052807', 'gas-carrier-ship-1136779', 'car-carrier-cargo-ship-1942215', 'cargo-oil-supertanker-2343033', 'heavy-load-ship-1384172', 'blue-marlin-vessel-semi-submersible-2325186'] },
    { id: 'passenger-historic', h: 'Cruise ships, ferries and historic ships',
      more: ['/categories/ships/', 'All ships'],
      text: 'Modern cruise ships and ferries next to the ships people know by name or by silhouette: an ocean liner of 1912, a paddle steamer and a three-masted frigate under sail. The frigate is heavy for its size, at 1.2 million polygons, because the rigging is modelled line by line.',
      slugs: ['oasis-class-cruise-ship-oasis-of-the-seas-1334040', 'titanic-1464117', 'ferry-fast-ropax-4512-kriola-1397833', 'nyc-passenger-ferry-boat-2260917', 'wheeled-steamboat-1144502', 'three-masted-heavy-frigate-raised-sails-1846561'] },
    { id: 'work-offshore', h: 'Tugs, offshore and fishing vessels',
      more: ['/categories/ships/', 'All ships'],
      text: 'The working fleet: tugs and push boats, barges, a drillship, a cable layer, trawlers and a nuclear icebreaker. These are the models used for offshore energy, port operations and fisheries material, where the deck equipment matters more than the hull. Deck equipment is part of each model.',
      slugs: ['deep-sea-tug-1137212', 'push-boat-ship-with-pontoon-barge-1311281', 'flat-top-barge-1311275', 'drillship-1577135', 'cable-laying-vessel-2175522', 'fishing-trawler-1606885', 'araho-freezer-processor-factory-trawler-1513420', 'nuclear-powered-icebreaker-yamal-1171989'] },
    { id: 'patrol-naval', h: 'Patrol, coast guard and naval support ships',
      more: ['/categories/ships/naval-ships/', 'All naval ships'],
      text: 'Offshore patrol vessels, a command ship, a sealift ship and fast craft. The corvette is a generic design under a Royalty Free licence, useful when a scene needs a warship but not a specific navy. For destroyers, amphibious ships and aircraft of named classes, see the <a href="/industries/military-defense/">military page</a>.',
      slugs: ['harry-dewolf-class-offshore-patrol-vessel-2247424', 'australian-defence-vessel-cape-otway-2113211', 'command-ship-uss-mount-whitney-2015823', 'usns-bob-hope-1855185', 'mark-v-special-operations-craft-2217488', 'combat-ship-class-corvette-navy-2328654'] },
    { id: 'submarines', h: 'Submarines',
      more: ['/categories/ships/submarines/', 'All submarines'],
      text: 'Nuclear attack and ballistic missile submarines. These are exterior models: hull, sail, planes and propeller. A submarine hull is a simple shape, so these are light by ship standards, from about 12,000 to 110,000 polygons.',
      slugs: ['hms-artful-ssns-submarine-1369772', 'typhoon-class-submarine-900323', 'jin-class-ballistic-missile-submarine-type-094-1521244', 'nuclear-powered-attack-submarine-akula-class-1158203'] },
    { id: 'yachts-boats', h: 'Yachts and boats',
      more: ['/categories/ships/boats-yachts/', 'All boats and yachts'],
      text: 'Motor yachts, sailing yachts, sport fishing and leisure boats, and a traditional wooden boat. Small craft are among the lighter models on this page and the easiest to place in a marina, a waterfront rendering or a real-time scene.',
      slugs: ['motor-yacht-3d-model-1028709', 'offshore-sailing-yacht-2-1048299', 'small-sailing-yacht-1030893', 'contender-39-fa-sport-fishing-boat-1577281', 'pontoon-boat-bennington-sx25-1382579', 'dive-boat-1104323', 'qatar-traditional-boat-1357949'] },
  ],
  facts: ({ all, floor10 }) => {
    const sh = all.filter(r => r.category === 'ships');
    const n = re => floor10(sh.filter(r => re.test(r.name)).length) + '+';
    return [
      [n(/yacht|boat/i), 'boats and yachts'],
      [n(/submarine/i), 'submarines'],
      [n(/tanker|container|cargo|carrier|barge|freight/i), 'cargo ships and barges'],
      [floor10(sh.length) + '+', 'ship and boat models'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} ship models from the 3D Molier studio catalog: cargo ships and tankers, cruise ships and ferries, working vessels, patrol ships, submarines and yachts. Each one was modelled by our artists from reference to real-world scale, and each links to a page with the full specification.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>`,
  uses: [
    ['Maritime and bridge simulation', 'Scale is real, so ships sit correctly next to each other and next to a quay. For a real-time simulator, start with the lighter hulls or ask us for a reduced version. See <a href="/industries/simulation/">simulation models</a>.'],
    ['Port, logistics and energy visuals', 'Generic tankers, carriers and barges are Royalty Free and can go straight into client work. Loaded container ships are heavy, so plan render time.'],
    ['Film, broadcast and news graphics', 'Use the models as they are. For news and documentary an Editorial licence is enough, which covers the named ships.'],
    ['Games and real-time', 'Submarines and small boats are light. Large ships need optimisation: the hull is simple, but deck equipment and rigging carry most of the polygons.'],
  ],
  licence: ({ picked, edCount }) => `        <p>A ship of a named class, operator or builder is listed as <b>Editorial Uses Only</b>. On this page that applies to ${edCount} of the ${picked.length} models. Editorial use covers news, commentary, documentary, education, training material and portfolio work. It does not cover advertising, merchandise or anything offered for sale.</p>
        <p>The other ${picked.length - edCount} are generic designs under a <b>Royalty Free</b> licence: buy once and use in commercial work. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: ({ picked, polys, edCount }) => [
    ['Do the ships have an interior?', 'They are exterior models: the hull, decks and superstructure are detailed, but there are no cabins or engine rooms unless the model name says so.'],
    ['Are these models game-ready?', `Not out of the box. They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. Submarines and small boats are at the light end. Container ships and cruise ships are at the heavy end and need optimisation before real-time use.`],
    ['Can I use a ship model in a commercial project?', `${picked.length - edCount} of the ${picked.length} models on this page are Royalty Free and cleared for commercial work. The rest show a named ship and are Editorial Uses Only. The licence is written under each picture.`],
    ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
    ['Can you build a ship that is not in the catalog?', 'Yes. The studio takes custom orders, including variants of an existing model: a different livery, a changed deck layout, a simplified version for real time. Use the <a href="/custom-order/">custom order form</a> and name the model you want to start from.'],
  ],
  browse: [
    ['/categories/ships/naval-ships/', 'Naval ships'],
    ['/categories/ships/submarines/', 'Submarines'],
    ['/categories/ships/boats-yachts/', 'Boats and yachts'],
    ['/industries/military-defense/', 'Military aircraft, armor and warships'],
    ['/industries/industrial-equipment/', 'Oil, gas and offshore equipment'],
    ['/categories/ships/', 'All ship 3D models'],
  ],
};
