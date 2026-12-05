/* Тема: 3D Models as a Base for 3D Printing -> /industries/3d-printing/. Честно: модели сделаны для рендера, к печати их надо готовить. */
import { P2, FAQ_FORMATS, faqHeavy, faqCustom, licenceMixed } from './_common.mjs';

export default {
  dir: '3d-printing',
  preview: '3d-printing-models',
  label: '3D Printing',
  title: '3D Models as a Base for 3D Printing: Anatomy, Historic Objects, Small Items and Parts | 3D Molier',
  desc: 'Hand-picked 3D models from the 3D Molier studio that suit 3D printing after preparation: skulls and bones, dental models, historic objects, small items and pipe fittings. What to check before you print.',
  h1: '3D Models as a Base for 3D Printing',
  licenceTitle: 'Licence: printing for yourself and selling prints are different things',
  browseTitle: 'More shapes worth printing',
  shot: {},
  groups: [
    { id: 'anatomy', h: 'Skulls, bones and dental models',
      more: ['/industries/medical/', 'Medical and anatomy page'],
      text: 'Teaching objects that are useful to hold: a skull, a hand, a pelvis, dental models, animal skulls and jaws. Bones are compact shapes without thin sheets or wires, which makes them the more practical printing candidates in the catalog. They are illustrative models built from references, not patient scans.',
      slugs: ['male-human-skull-1023427', 'human-hand-bones-1023475', 'female-pelvis-skeleton-1023480', 'dental-mold-995607', 'lower-teeth-medical-model-with-dental-implant-1428835', 'bengal-tiger-skull-1285547', 'great-white-shark-jaw-bone-3d-model-1168353', 'human-tooth-anatomy-1230174'] },
    { id: 'historic', h: 'Statues and historic objects',
      more: ['/industries/architecture/', 'Architecture page'],
      text: 'Recognisable solid shapes for display pieces and classroom props: the Sphinx, the mask of Tutankhamun, the Ark of the Covenant, the Liberty Bell, a classical column and a bronze bell. Surface detail that lives only in the texture will not print; detail that is modelled will.',
      slugs: ['great-sphinx-of-giza-898890', 'mask-of-tutankhamun-1402555', 'ark-of-covenant-1845821', 'liberty-bell-with-yoke-1423780', 'ionic-column-greco-roman-1052262', 'antique-bronze-bell-1423803'] },
    { id: 'small', h: 'Small objects and game pieces',
      more: ['/categories/toys-games/', 'All toys and games'],
      text: 'Simple compact shapes: dice, a poker chip, a nesting doll set, a key and a sea shell.',
      slugs: ['6-edged-dice-1070029', 'blank-poker-chip-1199621', 'matryoshka-doll-set-1292085', 'old-key-1220230', 'sea-shell-with-pearl-1242132'] },
    { id: 'parts', h: 'Mechanical shapes',
      more: ['/industries/industrial-equipment/', 'Industrial equipment page'],
      text: 'Pipes and pipe fittings as visual references and demonstration pieces. These are visual models: dimensions are realistic, but threads and tolerances are not engineered, so do not expect printed parts to fit real hardware.',
      slugs: ['pvc-pipes-and-fitting-75d-896756', 'five-different-pvc-fittings-51d-896753'] },
  ],
  facts: ({ all, floor10 }) => {
    const n = f => floor10(all.filter(f).length) + '+';
    return [
      [n(r => /skull|skeleton|bone/i.test(r.name)), 'skulls, skeletons and bones'],
      [n(r => /dental|tooth|teeth/i.test(r.name)), 'dental models'],
      [n(r => /statue|sculpture|bust|monument/i.test(r.name)), 'statues and sculptures'],
      [n(r => r.category === 'toys-games'), 'toys and game pieces'],
    ];
  },
  intro: ({ picked }) => `        <p>This page is a hand-picked selection of ${picked.length} models from the 3D Molier studio catalog that make a good starting point for 3D printing. One thing first, plainly: these models were built for rendering, not for printing. They are not sold as print-ready files. What they offer is accurate shape and real-world scale; turning them into a printable part is a preparation job, described below.</p>\n${P2}`,
  uses: [
    ['Make it watertight', 'A render model can have open edges, overlapping parts and zero-thickness surfaces. A slicer needs one closed solid. Run the mesh through a repair or remesh tool first.'],
    ['Add wall thickness', 'Thin details such as cloth, leaves, wires and blades have no thickness in a render model and must be thickened or removed.'],
    ['Convert the format', 'Listings include OBJ and FBX. Export to STL or 3MF from your 3D software; scale is in centimetres.'],
    ['Reduce where needed', 'High polygon counts are fine for printing up to a point. Decimate very heavy meshes so the slicer stays responsive.'],
  ],
  licence: ({ picked, edCount }) => `        <p>Both marketplace licences let you use a model in your own work, and neither lets you resell or share the model file itself. Printing an object for your own use, for teaching or for a display is one thing. Selling printed copies is commercial use and needs a <b>Royalty Free</b> model at the least; read the TurboSquid licence terms for physical reproductions before you sell prints.</p>
        <p>On this page ${picked.length - edCount} of the ${picked.length} models are Royalty Free and ${edCount} are Editorial Uses Only. The licence of each model is shown under its picture, and the TurboSquid listing is the authoritative source. Details are on the <a href="/license/">licence page</a>.</p>`,
  faq: (c) => [
    ['Are these models ready to print?', 'No. They are rendering models. Expect to repair the mesh, add thickness to thin parts and export to STL or 3MF before slicing.'],
    ['Do you supply STL files?', 'STL is not a standard format in the listings. OBJ and FBX are, and both convert to STL in any 3D package.'],
    ['Can you prepare a model for printing?', 'Yes. The studio takes custom orders, including a watertight, print-ready version of a catalog model. Use the <a href="/custom-order/">custom order form</a> and name the model.'],
    faqHeavy(c),
    FAQ_FORMATS,
  ],
  browse: [
    ['/industries/medical/', 'Medical and anatomy'],
    ['/industries/architecture/', 'Architecture and landmarks'],
    ['/categories/toys-games/', 'Toys and games'],
    ['/custom-order/', 'Order a print-ready model'],
  ],
};
