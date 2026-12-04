/* Тема: Medical and Anatomy 3D Models -> /industries/medical/. */
export default {
  dir: 'medical',
  preview: 'medical-3d-models',
  label: 'Medical',
  title: 'Medical and Anatomy 3D Models: Body Systems, Skeleton, Organs and Equipment | 3D Molier',
  desc: 'Hand-picked medical 3D models from the 3D Molier studio: full-body anatomy, skeleton, brain, eye, organs, hospital equipment and surgical instruments. Polygon count and licence shown for each.',
  h1: 'Medical and Anatomy 3D Models',
  licenceTitle: 'Licence: most of these are cleared for commercial work',
  browseTitle: 'Browse the rest of the medical catalog',
  shot: {
    "complete-female-body-anatomy-1611038": "/assets/img/topic/medical/1611038.webp"
  },
  groups: [
    { id: 'body-systems', h: 'Full-body anatomy and body systems',
      more: ['/categories/medical-3d-models/human-anatomy/', 'All human anatomy'],
      text: 'Complete bodies built in layers: skin, muscles, skeleton, organs, vessels and nerves as separate objects, so you can hide the skin and show only the cardiovascular system, or fade the muscles to reveal the bones. The two complete bodies are the heaviest models on this page, at roughly 680,000 and 785,000 polygons. If you only need one system, the single-system models cost less and are much lighter.',
      slugs: ['male-full-body-anatomy-and-skin-1467539', 'complete-female-body-anatomy-1611038', 'anatomy-male-muscular-system-1236282', 'human-cardiovascular-system-full-body-1464130', 'male-nervous-system-full-body-1458135', 'human-internal-organs-1468295', 'human-full-respiratory-system-1469281'] },
    { id: 'head-brain-senses', h: 'Head, brain, eye and ear',
      more: ['/categories/medical-3d-models/human-anatomy/', 'All human anatomy'],
      text: 'The head is where explainer videos spend most of their time, so these models go further into detail: brain lobes and internal structures, the eye in cross-section with lens, retina and optic nerve, the ear from the outer canal to the cochlea. Cross-section models are cut already, which saves you from slicing a closed mesh yourself.',
      slugs: ['human-head-full-anatomy-and-skin-1474081', 'human-brain-full-anatomy-1467456', 'eye-anatomy-cross-section-1511494', 'cross-section-of-the-human-eye-left-part-1513423', 'human-ear-anatomy-structure-1645933', 'human-head-cardiovascular-system-1468284', 'anatomical-male-head-model-with-neck-1467452', 'human-tooth-anatomy-1230174'] },
    { id: 'skeleton-limbs', h: 'Skeleton, joints and limbs',
      more: ['/categories/medical-3d-models/skeleton-bones/', 'All skeleton and bones'],
      text: 'Bones are the lightest anatomy assets and the easiest to use in real time: the skull is under 9,000 polygons and the pelvis under 5,000. Each bone is a separate object, so a joint can be posed or a single bone isolated for a close-up. The arm and leg models add muscles, vessels and skin on top of the bones.',
      slugs: ['male-human-skull-1023427', 'human-female-skeleton-1025019', 'female-pelvis-skeleton-1023480', 'human-leg-bones-1023472', 'human-hand-bones-1023475', 'human-knee-joint-anatomy-1619046', 'male-arm-full-anatomy-and-skin-1469602', 'male-leg-full-anatomy-and-skin-1466043'] },
    { id: 'organs-cells', h: 'Organs, cells and molecules',
      more: ['/categories/medical-3d-models/', 'All medical models'],
      text: 'Single organs for a focused shot, and the microscopic subjects that cannot be photographed: a neuron, a white blood cell, a DNA double helix, a virus particle. These are illustrative models for education and animation. They show structure clearly and are not a substitute for imaging data.',
      slugs: ['lung-anatomy-1214480', 'human-stomach-and-small-intestines-1469290', 'neuron-nerve-cell-anatomy-1327439', 'white-blood-cell-3d-model-1346854', 'b-form-dna-structure-1836656', 'coronavirus-2019-ncov-sars-cov-2-1515999', 'coronavirus-2019-ncov-sars-cov-2-cross-section-1516000', 'boy-brain-1828133'] },
    { id: 'equipment', h: 'Hospital and diagnostic equipment',
      more: ['/categories/medical-3d-models/medical-equipment/', 'All medical equipment'],
      text: 'Room-scale equipment for hospital scenes and device animations: beds, scanners, a surgical robot console, a C-arm. Models of a named device from a named manufacturer are listed as Editorial, so check the licence line if the scene is for advertising. Generic equipment, such as the ultrasound scanner and the hospital bed, is Royalty Free.',
      slugs: ['hospital-bed-2-995873', 'mri-scanner-philips-ingenia-1216883', 'ultrasound-scanner-system-generic-3d-model-1293472', 'surgeon-console-da-vinci-xi-1234460', 'c-arm-system-with-table-toshiba-infinix-i-core-1226627', 'powered-wheelchair-1001732', 'microscope-3d-model-924522', 'iv-fluid-solution-bag-dropper-stand-1458515'] },
    { id: 'instruments-dental', h: 'Instruments, dental and prosthetics',
      more: ['/categories/medical-3d-models/dental/', 'All dental models'],
      text: 'Hand-held instruments and small props that fill a tray or a close-up: laparoscopic tools, an endoscope, syringes, a retractor, dental moulds and implants. They are light, from about 6,000 to 47,000 polygons, and work as background dressing or as the subject of a procedure animation.',
      slugs: ['laparoscopic-instruments-set-1264985', 'endoscope-1245188', 'disposable-syringe-2ml-set-1011744', 'weitlaner-retractor-1250022', 'dental-drill-1286726', 'dental-mold-995607', 'lower-teeth-medical-model-with-dental-implant-1428835', 'prosthetic-leg-999808'] },
  ],
  facts: ({ all, floor10 }) => {
    const med = all.filter(r => r.category === 'medical-3d-models');
    const n = re => floor10(med.filter(r => re.test(r.name)).length) + '+';
    return [
      [n(/anatom|skeleton|skull|bone|muscul|organ|brain|heart|cardiovascular|nervous/i), 'anatomy and skeleton models'],
      [n(/dental|tooth|teeth|denture|implant/i), 'dental models'],
      [n(/syringe|scalpel|forceps|retractor|instrument|endoscop|laparoscop|stethoscope/i), 'instruments'],
      [floor10(med.length) + '+', 'medical models'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} medical models from the 3D Molier studio catalog: complete human anatomy, the skeleton, the brain and senses, single organs, hospital equipment and surgical instruments. Each one was modelled by our artists from anatomical and product references, and each links to a page with the full specification.</p>
        <p>Each group starts with a short note on what to check before buying. Under every picture you will see the polygon count, texture size and licence, so you can compare models without opening each page.</p>`,
  uses: [
    ['Medical education', 'Layered anatomy lets a lecturer peel the body back one system at a time. The skeleton and single-organ models are light enough for a browser or a tablet app.'],
    ['Patient explainers and pharma animation', 'Cross-sections of the eye, the ear and the tooth are ready for a mechanism-of-action shot. Royalty Free licence covers paid client work.'],
    ['Surgical and procedure simulation', 'Instruments and equipment are built at real size in centimetres. For a real-time trainer, start with the instruments and bones, which are already light. See <a href="/industries/simulation/">simulation models</a>.'],
    ['VR and AR anatomy apps', 'Budget time for optimisation on the full-body models. Ask us for a reduced version if you need the whole body under a fixed polygon budget.'],
  ],
  licence: ({ picked, edCount }) => `        <p>Anatomy belongs to nobody, so anatomy models are <b>Royalty Free</b>: buy once and use in client work, paid courses, apps and broadcast. On this page ${picked.length - edCount} of the ${picked.length} models are Royalty Free.</p>
        <p>The other ${edCount} show a real device from a named manufacturer and are listed as <b>Editorial Uses Only</b>, which covers education, news and documentary but not advertising. The licence of each model is shown under its picture and on its own page, and the TurboSquid listing is the authoritative source. Details and examples are on the <a href="/license/">licence page</a>.</p>`,
  faq: ({ picked, polys }) => [
    ['Are the anatomy models medically accurate?', 'They are built from anatomical atlases and reference material and are meant for education, illustration and animation. They are not derived from a patient scan and are not intended for diagnosis or surgical planning.'],
    ['Can I hide the skin and show one system at a time?', 'Yes, on the layered models. Skin, muscles, skeleton, organs, vessels and nerves are separate objects with their own materials. The model page lists what each product includes.'],
    ['How heavy are these models?', `They range from ${polys[0].toLocaleString('en-US')} to ${polys[polys.length - 1].toLocaleString('en-US')} polygons. Bones and instruments are at the light end. The complete bodies are at the heavy end and need optimisation before real-time use.`],
    ['Which file formats do I get?', 'The native scene is 3ds Max with V-Ray materials. Listings also include exchange formats such as FBX and OBJ, and many add Cinema 4D, Maya and Blender. The exact list is on each TurboSquid product page, which every model page links to.'],
    ['Can you build an organ, a device or a pathology that is not in the catalog?', 'Yes. The studio takes custom orders, including changes to an existing model: a cut-away, a diseased state, a simplified version for real time. Use the <a href="/custom-order/">custom order form</a> and name the model you want to start from.'],
  ],
  browse: [
    ['/categories/medical-3d-models/human-anatomy/', 'Human anatomy'],
    ['/categories/medical-3d-models/skeleton-bones/', 'Skeleton and bones'],
    ['/categories/medical-3d-models/medical-equipment/', 'Medical equipment'],
    ['/categories/medical-3d-models/dental/', 'Dental'],
    ['/categories/medical-3d-models/', 'All medical 3D models'],
    ['/industries/simulation/', 'Simulation models'],
  ],
};
