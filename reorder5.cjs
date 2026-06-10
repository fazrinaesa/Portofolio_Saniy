const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const sTags = [
  { name: 'HERO', tag: '{/* HERO SECTION */}' },
  { name: 'TRANS_HERO_EXP', tag: '{/* Elegant Angled Cut Transition from hero to experience */}' }, // if it exists
  { name: 'EXPERIENCE', tag: '{/* EXPERIENCE SECTION */}' },
  { name: 'FEATURED', tag: '{/* FEATURED HIGHLIGHTS SECTION */}' },
  { name: 'VISUAL_JOURNEY', tag: '{/* VISUAL JOURNEY SECTION (Galeri Momen)' },
  { name: 'PROJECTS', tag: '{/* PROJECTS SECTION */}' },
  { name: 'TRANS_PROJ_ABOUT', tag: '{/* Elegant Wavy Transition from projects to about */}' },
  { name: 'ABOUT', tag: '{/* ABOUT & DESIGNER INTUITION SECTION */}' },
  { name: 'CERTIFICATES', tag: '{/* CERTIFICATES SECTION */}' },
  { name: 'TRANS_CERT_CONTACT', tag: '{/* Elegant Wavy Transition from certificates to contact */}' },
  { name: 'CONTACT', tag: '{/* CONTACT SECTION */}' },
  { name: 'FOOTER', tag: '{/* FOOTER */}' }
];

const sections = [];
sTags.forEach(st => {
  let idx = code.indexOf(st.tag);
  if (idx === -1 && st.name === 'VISUAL_JOURNEY') {
      idx = code.indexOf('{/* VISUAL JOURNEY SECTION');
  }
  if (idx !== -1) sections.push({ name: st.name, idx: idx, tag: st.tag });
});

sections.sort((a, b) => a.idx - b.idx);

let blocks = {};
let currentIdx = code.indexOf('{/* HERO SECTION */}');
let beforeHero = code.substring(0, currentIdx);

for (let i = 0; i < sections.length; i++) {
  let start = sections[i].idx;
  let end = i + 1 < sections.length ? sections[i+1].idx : code.length;
  blocks[sections[i].name] = code.substring(start, end);
}

// Ensure the angled transition isn't missed if it got a weird name. Let's just find anything between hero and exp.
// Based on current file layout:
// HERO -> TRANS_HERO_EXP -> EXP -> FEATURED -> VIS_JOURNEY -> PROJ -> TRANS_PROJ_ABOUT -> ABOUT -> CERT -> TRANS_CERT_CONTACT -> CONTACT -> FOOTER

// The required order:
// HERO
// EXPERIENCE
// CERTIFICATES
// FEATURED
// VISUAL_JOURNEY
// PROJECTS
// ABOUT
// CONTACT
// FOOTER

let newCode = beforeHero;
newCode += blocks['HERO'];

if (blocks['TRANS_HERO_EXP']) {
  newCode += blocks['TRANS_HERO_EXP'];
}
newCode += blocks['EXPERIENCE'];

// Certificate right after Experience
newCode += blocks['CERTIFICATES'];

newCode += blocks['FEATURED'];
newCode += blocks['VISUAL_JOURNEY'];
newCode += blocks['PROJECTS'];

if (blocks['TRANS_PROJ_ABOUT']) {
  newCode += blocks['TRANS_PROJ_ABOUT'];
}

newCode += blocks['ABOUT'];

if (blocks['TRANS_CERT_CONTACT']) {
  // Let's modify the comment to be from about to contact
  blocks['TRANS_CERT_CONTACT'] = blocks['TRANS_CERT_CONTACT'].replace('certificates to contact', 'about to contact');
  // the text color of the wavy svg matches the light background above it
  // ABOUT is bg-brand-cream-dark/60  = text-[#EBE6E0] or something similar? Actually previous transition had text-[#FEFEFE]. It's fine since it's light theme.
  newCode += blocks['TRANS_CERT_CONTACT']; 
}

newCode += blocks['CONTACT'];
newCode += blocks['FOOTER'];

fs.writeFileSync('src/App.tsx', newCode);
console.log('Reordered successfully!');
