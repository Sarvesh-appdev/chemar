const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

const DIRS = [
  'public/catalog',
  'public/molfiles',
  'public/modelfiles',
  'public/scenes',
];

for (const dir of DIRS) {
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
}

// Ensure admin.json exists so session management works cleanly
const adminDefault = path.join(ROOT, 'routes/auth/admin.json.default');
const adminFile = path.join(ROOT, 'routes/auth/admin.json');
if (!fs.existsSync(adminFile) && fs.existsSync(adminDefault)) {
  fs.copyFileSync(adminDefault, adminFile);
}

// 1. Copy 3D OBJ/MTL model assets already present in the repository
const modelCopies = [
  ['uploads/obj/962.mol.obj', 'public/modelfiles/Water-1.obj'],
  ['uploads/mtl/962.mol.mtl', 'public/modelfiles/Water-1.mtl'],
  ['public/jmol-16.1.41/tylenol.obj', 'public/modelfiles/Tylenol-2.obj'],
  ['public/jmol-16.1.41/tylenol.mtl', 'public/modelfiles/Tylenol-2.mtl'],
];

for (const [srcRel, destRel] of modelCopies) {
  const src = path.join(ROOT, srcRel);
  const dest = path.join(ROOT, destRel);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
  }
}

// Update mtllib references in copied .obj files so they match renamed .mtl files
const waterObjPath = path.join(ROOT, 'public/modelfiles/Water-1.obj');
if (fs.existsSync(waterObjPath)) {
  const txt = fs.readFileSync(waterObjPath, 'utf8').replace('mtllib 962.mol.mtl', 'mtllib Water-1.mtl');
  fs.writeFileSync(waterObjPath, txt, 'utf8');
}
const tylenolObjPath = path.join(ROOT, 'public/modelfiles/Tylenol-2.obj');
if (fs.existsSync(tylenolObjPath)) {
  const txt = fs.readFileSync(tylenolObjPath, 'utf8').replace('mtllib tylenol.mtl', 'mtllib Tylenol-2.mtl');
  fs.writeFileSync(tylenolObjPath, txt, 'utf8');
}

// 2. Seed .mol files (including 5280795.mol from public/frontPageMolecule)
const frontMol = path.join(ROOT, 'public/frontPageMolecule/5280795.mol');
if (fs.existsSync(frontMol)) {
  fs.copyFileSync(frontMol, path.join(ROOT, 'public/molfiles/5280795.mol'));
}

const sampleMols = {
  '962.mol': `962
  ChemAR-Demo 3D

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.7572   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.7572   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
M  END
`,
  '297.mol': `297
  ChemAR-Demo 3D

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6291    0.6291    0.6291 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6291   -0.6291    0.6291 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6291    0.6291   -0.6291 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6291   -0.6291   -0.6291 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
M  END
`,
  '702.mol': `702
  ChemAR-Demo 3D

  9  8  0  0  0  0  0  0  0  0999 V2000
   -1.1869   -0.1945    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.2528    0.3025    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1353   -0.8180    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8555    0.6710    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3924   -0.7931    0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3924   -0.7931   -0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4369    0.9163    0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4369    0.9163   -0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0430   -0.4785    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
  1  6  1  0  0  0  0
  2  3  1  0  0  0  0
  2  7  1  0  0  0  0
  2  8  1  0  0  0  0
  3  9  1  0  0  0  0
M  END
`,
  '241.mol': `241
  ChemAR-Demo 3D

 12 12  0  0  0  0  0  0  0  0999 V2000
    1.3950    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6975    1.2081    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6975    1.2081    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3950    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6975   -1.2081    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6975   -1.2081    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.4820    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2410    2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2410    2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4820    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2410   -2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2410   -2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  2  3  1  0  0  0  0
  3  4  2  0  0  0  0
  4  5  1  0  0  0  0
  5  6  2  0  0  0  0
  6  1  1  0  0  0  0
  1  7  1  0  0  0  0
  2  8  1  0  0  0  0
  3  9  1  0  0  0  0
  4 10  1  0  0  0  0
  5 11  1  0  0  0  0
  6 12  1  0  0  0  0
M  END
`,
  '1983.mol': `1983
  ChemAR-Demo 3D

 20 20  0  0  0  0  0  0  0  0999 V2000
    3.8509    0.4516    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4547    1.0315   -0.2950 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4515   -1.2368   -0.0154 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0680   -0.9163   -0.0108 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8588   -1.9598   -0.0894 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4150    0.3910    0.0725 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.2279   -1.7039   -0.0837 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7850    0.6540    0.0785 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.7000   -0.3950    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0499   -0.0154   -0.1486 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.5419    0.0442   -0.1235 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4910   -2.9825   -0.1554 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2933    1.2130    0.1342 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9362   -2.5259   -0.1454 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1445    1.6805    0.1446 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0110   -2.0846    0.0749 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.9522   -0.8920   -0.5171 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.9309    0.8588   -0.7429 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.8981    0.1945    0.9001 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.6213    0.9854    0.0568 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  9  1  0  0  0  0
  1 20  1  0  0  0  0
  2 10  2  0  0  0  0
  3  4  1  0  0  0  0
  3 10  1  0  0  0  0
  3 16  1  0  0  0  0
  4  5  2  0  0  0  0
  4  6  1  0  0  0  0
  5  7  1  0  0  0  0
  5 12  1  0  0  0  0
  6  8  2  0  0  0  0
  6 13  1  0  0  0  0
  7  9  2  0  0  0  0
  7 14  1  0  0  0  0
  8  9  1  0  0  0  0
  8 15  1  0  0  0  0
 10 11  1  0  0  0  0
 11 17  1  0  0  0  0
 11 18  1  0  0  0  0
 11 19  1  0  0  0  0
M  END
`
};

for (const [filename, content] of Object.entries(sampleMols)) {
  fs.writeFileSync(path.join(ROOT, 'public/molfiles', filename), content, 'utf8');
}

// 3. Seed Catalog JSON files
const molfileCatalog = {
  '962.mol': {
    name: 'Water',
    formula: 'H2O',
    description: 'Polar bent molecule with a 104.5 degree H-O-H bond angle.'
  },
  '297.mol': {
    name: 'Methane',
    formula: 'CH4',
    description: 'Simplest alkane featuring sp3 tetrahedral molecular geometry (109.5 degrees).'
  },
  '702.mol': {
    name: 'Ethanol',
    formula: 'C2H6O',
    description: 'Primary alcohol with a hydroxyl (-OH) functional group.'
  },
  '241.mol': {
    name: 'Benzene',
    formula: 'C6H6',
    description: 'Planar aromatic hydrocarbon ring with conjugated pi bonds.'
  },
  '1983.mol': {
    name: 'Acetaminophen (Tylenol)',
    formula: 'C8H9NO2',
    description: 'Common analgesic containing phenol and acetamide functional groups.'
  },
  '5280795.mol': {
    name: 'Ergocalciferol (Vitamin D2)',
    formula: 'C28H44O',
    description: 'Complex secosteroid molecule rendered on the ChemAR landing page.'
  }
};

fs.writeFileSync(
  path.join(ROOT, 'public/catalog/molfileCatalog.json'),
  JSON.stringify(molfileCatalog, null, 2),
  'utf8'
);

const modelFileCatalog = [
  {
    id: 1,
    name: 'Water (H2O)',
    description: 'Ball-and-stick 3D mesh exported from Jmol for AR worksheet visualization.',
    files: {
      obj: 'Water-1.obj',
      mtl: 'Water-1.mtl'
    }
  },
  {
    id: 2,
    name: 'Tylenol (Acetaminophen)',
    description: 'Full 3D molecular model of acetaminophen (C8H9NO2) exported from Jmol.',
    files: {
      obj: 'Tylenol-2.obj',
      mtl: 'Tylenol-2.mtl'
    }
  }
];

fs.writeFileSync(
  path.join(ROOT, 'public/catalog/modelFileCatalog.json'),
  JSON.stringify(modelFileCatalog, null, 2),
  'utf8'
);

const sceneCatalog = {
  'Tylenol_Structure_Lab.json': {
    name: 'Tylenol_Structure_Lab',
    desc: 'Interactive WebAR lesson showcasing Acetaminophen (C8H9NO2) functional groups over a Kanji worksheet.',
    sceneOwner: 'admin@dal.ca',
    studentAccessible: true
  },
  'Water_Molecule_Lesson.json': {
    name: 'Water_Molecule_Lesson',
    desc: 'Introductory polarity and bond-angle WebAR visualization of Water (H2O).',
    sceneOwner: 'admin@dal.ca',
    studentAccessible: true
  },
  'Molecular_Comparison_Lab.json': {
    name: 'Molecular_Comparison_Lab',
    desc: 'Side-by-side 3D AR comparison of Water (H2O) and Acetaminophen (C8H9NO2).',
    sceneOwner: 'admin@dal.ca',
    studentAccessible: true
  }
};

fs.writeFileSync(
  path.join(ROOT, 'public/catalog/sceneCatalog.json'),
  JSON.stringify(sceneCatalog, null, 2),
  'utf8'
);

// 4. Seed Scene JSON files
const scenes = {
  'Tylenol_Structure_Lab.json': {
    name: 'Tylenol_Structure_Lab',
    desc: 'Interactive WebAR lesson showcasing Acetaminophen (C8H9NO2) functional groups over a Kanji worksheet.',
    pngFile: 'lesson1.png',
    trackingMarker: { position: { x: 2.5, y: 2.5, z: 0 } },
    studentAccessible: true,
    molecules: [
      {
        Title: 'Tylenol (Acetaminophen)',
        position: { x: 0, y: 0, z: 0.5 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 0.15, y: 0.15, z: 0.15 },
        modelInfo: modelFileCatalog[1]
      }
    ]
  },
  'Water_Molecule_Lesson.json': {
    name: 'Water_Molecule_Lesson',
    desc: 'Introductory polarity and bond-angle WebAR visualization of Water (H2O).',
    pngFile: 'lesson1.png',
    trackingMarker: { position: { x: 2.5, y: 2.5, z: 0 } },
    studentAccessible: true,
    molecules: [
      {
        Title: 'Water (H2O)',
        position: { x: 0, y: 0, z: 0.5 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 0.35, y: 0.35, z: 0.35 },
        modelInfo: modelFileCatalog[0]
      }
    ]
  },
  'Molecular_Comparison_Lab.json': {
    name: 'Molecular_Comparison_Lab',
    desc: 'Side-by-side 3D AR comparison of Water (H2O) and Acetaminophen (C8H9NO2).',
    pngFile: 'lesson1.png',
    trackingMarker: { position: { x: 2.5, y: 2.5, z: 0 } },
    studentAccessible: true,
    molecules: [
      {
        Title: 'Water (H2O)',
        position: { x: -1.1, y: 0, z: 0.5 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 0.25, y: 0.25, z: 0.25 },
        modelInfo: modelFileCatalog[0]
      },
      {
        Title: 'Tylenol (Acetaminophen)',
        position: { x: 0.9, y: 0, z: 0.5 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 0.14, y: 0.14, z: 0.14 },
        modelInfo: modelFileCatalog[1]
      }
    ]
  }
};

for (const [filename, data] of Object.entries(scenes)) {
  fs.writeFileSync(path.join(ROOT, 'public/scenes', filename), JSON.stringify(data, null, 2), 'utf8');
}

console.log('Seeded ChemAR demo data successfully:');
console.log(' - Molecules (.mol):', Object.keys(molfileCatalog).length);
console.log(' - 3D Models (.obj/.mtl):', modelFileCatalog.length);
console.log(' - AR Scenes (.json):', Object.keys(sceneCatalog).length);
