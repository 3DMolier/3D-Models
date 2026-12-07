/* Тема: 3D Models for 3D Printing -> /industries/3d-printing/. Линейка студии «for 3D Print»: модели, подготовленные к печати, с файлом STL. */
import { P2, faqHeavy } from './_common.mjs';

const isPrint = r => /for (3d )?print/i.test(r.name);

export default {
  dir: '3d-printing',
  preview: '3d-printing-models',
  label: '3D Printing',
  title: '3D Models for 3D Printing: STL Statues, Anatomy, Animals and Small Parts | 3D Molier',
  desc: 'The 3D Molier studio line of models prepared for 3D printing and supplied as STL: statues and busts, anatomy and teaching models, animals, fantasy pieces and small parts. Polygon count and licence shown for each.',
  h1: '3D Models for 3D Printing',
  licenceTitle: 'Licence: printing for yourself and selling prints are different things',
  browseTitle: 'More to print and to order',
  // Главный кадр у этих карточек - скриншот из 3ds Max или мелкий квадрат; берём рендер из галереи.
  shot: {
    'easter-island-rock-moai-statue-for-3d-print-2268878': 'https://p.turbosquid.com/ts-thumb/eo/iSVDQb/Yz/easter_island_rock_moai_statue_000/jpg/1723810051/1920x1080/fit_q87/b4eb678cce462afc96d8672e83e8bd93d9be737a/easter_island_rock_moai_statue_000.jpg',
    'sci-fi-soldier-with-assault-rifle-for-3d-print-2287668': 'https://p.turbosquid.com/ts-thumb/eU/6XLW8o/vA/scifisoldierwithassaultriflefor3dprintvray3dmodel002/jpg/1727845997/1920x1080/fit_q87/0925b21af75891e7a97b7a6a730d5f48b8fe704a/scifisoldierwithassaultriflefor3dprintvray3dmodel002.jpg',
    'hex-bolt-for-3d-print-2255018': 'https://p.turbosquid.com/ts-thumb/Tm/2aJxGs/LE/hexboltfor3dprintvray3dmodel002/jpg/1721039803/1920x1080/fit_q87/01b80a17849454c5882e6223128e0c4286945b01/hexboltfor3dprintvray3dmodel002.jpg',
    'great-sphinx-of-giza-for-3d-print-2611540': 'https://www.3dmolier-studio.com/assets/mxNE22tFEX/8wfyh9eaAdHsrCdP_Great_Sphinx_of_Giza_for_3D_Print_003.jpg',
  },
  groups: [
    { id: 'statues', h: 'Statues, busts and landmarks',
      more: ['/categories/signage-decor/', 'All decor and sculpture'],
      text: 'The largest part of the print line: classical sculpture and world landmarks reworked as solid shapes for display pieces, classroom props and souvenirs. Fine relief is modelled in the geometry, not painted in a texture, so it survives printing. For a small desk size choose the pieces with bold forms, such as the Moai or the Sphinx.',
      slugs: ['antique-poseidon-marble-statue-for-3d-print-2270584', 'statue-of-venus-de-milo-plaster-for-print-2285473', 'bust-athena-giustiniani-marble-for-print-2280725', 'roman-emperor-bust-cast-bronze-for-3d-print-2279376', 'caesar-augustus-of-prima-porta-roman-statue-for-print-2280727', 'terracotta-warrior-for-3d-print-2285073', 'easter-island-rock-moai-statue-for-3d-print-2268878', 'great-sphinx-of-giza-for-3d-print-2611540'] },
    { id: 'anatomy', h: 'Anatomy and teaching models',
      more: ['/industries/medical/', 'Medical and anatomy page'],
      text: 'Objects that are more useful in the hand than on a screen: a brain, a knee joint, a kidney, teeth with braces, a cell, a skull and a fish skeleton. They are illustrative models built from references for teaching and display, not patient scans and not medical devices.',
      slugs: ['human-brain-plastic-model-for-print-2285077', 'anatomical-model-of-knee-joint-for-print-2285075', 'kidney-clinical-anatomy-educational-for-print-2349914', 'ligature-braces-on-teeth-model-for-3d-print-2357119', 'cancer-cell-for-3d-print-2256189', 'old-ram-skull-with-twisted-horns-for-print-2349740', 'great-white-shark-jaw-bone-for-3d-print-2546218', 'carp-skeleton-for-3d-print-2333887'] },
    { id: 'animals', h: 'Animals, creatures and figures',
      more: ['/categories/animals-creatures/', 'All animals and creatures'],
      text: 'Figurines for shelves, dioramas and tabletop games: big-cat cubs, a dog, a coiled snake, a zebra foal, an ammonite, a dragon skull and a sci-fi soldier. Compact poses with few thin parts print most reliably. On the soldier, look at the rifle barrel before you pick a scale.',
      slugs: ['lion-cub-sitting-for-print-2350658', 'snow-leopard-cub-for-3d-print-2371787', 'boxer-dog-for-print-2282732', 'ringed-snake-brown-coiled-for-3d-print-2281814', 'zebra-foal-for-3d-print-2372404', 'ammonite-for-3d-print-2256173', 'dragon-skull-for-print-2371514', 'sci-fi-soldier-with-assault-rifle-for-3d-print-2287668'] },
    { id: 'small', h: 'Small objects and parts',
      more: ['/categories/tools/', 'All tools'],
      text: 'Quick prints and test pieces: bolts and screws, a skeleton key, a rubber duck, a toy car, a wheel, a garden lantern and a drone. The fasteners are demonstration models with realistic proportions; their threads are not engineered to a standard, so do not expect them to fit real hardware.',
      slugs: ['hex-bolt-for-3d-print-2255018', 'socket-screw-for-3d-print-2256877', 'antique-ornate-skeleton-key-silver-for-3d-print-2256867', 'rubber-duck-for-print-2285086', 'wooden-constructor-car-for-3d-print-2280271', 'alloy-wheel-with-tires-for-3d-print-2351974', 'japanese-stone-lantern-for-print-2267503', 'aerial-surveillance-drone-for-print-2349880'] },
  ],
  facts: ({ all, floor10 }) => {
    const pr = all.filter(isPrint);
    const n = f => floor10(pr.filter(f).length) + '+';
    return [
      [floor10(pr.length) + '+', 'models prepared for 3D printing'],
      [n(r => /statue|bust|sculpture|figurine|moai|sphinx|buddha|guanyin/i.test(r.name)), 'statues, busts and sculptures'],
      [n(r => r.category === 'animals-creatures'), 'animals and creatures'],
      [n(r => r.category === 'medical-3d-models' || /epithelium|cell|skull|skeleton/i.test(r.name)), 'anatomy and teaching models'],
    ];
  },
  intro: ({ picked, all, floor10 }) => `        <p>The 3D Molier studio makes a separate line of models for 3D printing. Each one is reworked from a studio model into closed, solid geometry and supplied as an STL file, with "for 3D Print" or "for Print" in its name. There are ${floor10(all.filter(isPrint).length)}+ of them in the catalog, and this page shows ${picked.length} hand-picked examples.</p>\n${P2}`,
  uses: [
    ['Open the STL in your slicer', 'The print file is STL. Load it into your slicer and set the size you want: the same statue works as a desk piece or a larger display print.'],
    ['Check thin parts at your scale', 'Scaling down thins everything. Fingers, blades, antennas and barrels are the first parts to fail on a small print, so check them in the slicer preview.'],
    ['Plan supports and orientation', 'Overhangs such as outstretched arms, horns and open jaws need supports. Busts, bolts and flat-based pieces print with few or none.'],
    ['Colour comes after printing', 'A print file carries shape, not colour. The pictures show the rendered version; plan for filament colour or painting.'],
  ],
  licence: ({ picked, edCount }) => `        <p>Both marketplace licences let you use a model in your own work, and neither lets you resell or share the model file itself. Printing an object for your own use, for teaching or for a display is one thing. Selling printed copies is commercial use and needs a <b>Royalty Free</b> model at the least; read the TurboSquid licence terms for physical reproductions before you sell prints.</p>
        <p>On this page ${picked.length - edCount} of the ${picked.length} models are Royalty Free and ${edCount} are Editorial Uses Only. The licence of each model is shown under its picture, and the TurboSquid listing is the authoritative source. Details are on the <a href="/license/">licence page</a>.</p>`,
  faq: (c) => [
    ['Are these models ready to print?', 'Yes. Models with "for 3D Print" or "for Print" in the name are prepared for printing by the studio and supplied as STL. You still choose the scale, orientation and supports for your own printer and material.'],
    ['Which file formats do I get?', 'STL is the print file. Some listings add a 3ds Max scene. The exact list is on each TurboSquid product page, which every model page links to.'],
    ['Do the files include colour or textures?', 'Treat them as single-colour shapes. The pictures show a rendered material to make the form readable; the print takes its colour from the filament, the resin or your paint.'],
    ['What about the other models in the catalog?', 'The rest of the catalog is built for rendering and simulation. Those models have accurate shape and scale, but they need mesh repair and wall thickness before they print. If the one you need is not in the print line, the studio can prepare it.'],
    ['Can you prepare a model for printing?', 'Yes. The studio takes custom orders, including a print-ready version of any catalog model or a new object from your references. Use the <a href="/custom-order/">custom order form</a> and name the model.'],
    faqHeavy(c),
  ],
  browse: [
    ['/industries/medical/', 'Medical and anatomy'],
    ['/industries/architecture/', 'Architecture and landmarks'],
    ['/categories/toys-games/', 'Toys and games'],
    ['/custom-order/', 'Order a print-ready model'],
  ],
};
