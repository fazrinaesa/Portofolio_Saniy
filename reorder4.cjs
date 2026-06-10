const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const sTags = [
  { name: 'HERO', tag: '{/* HERO SECTION */}' },
  { name: 'TRANS_HERO_ABOUT', tag: '{/* Elegant Wavy Transition from hero to about */}' },
  { name: 'ABOUT', tag: '{/* ABOUT & DESIGNER INTUITION SECTION */}' },
  { name: 'TRANS_ABOUT_EXP', tag: '{/* Elegant Angled Cut Transition from about to experience */}' },
  { name: 'EXPERIENCE', tag: '{/* EXPERIENCE SECTION */}' },
  { name: 'FEATURED', tag: '{/* FEATURED HIGHLIGHTS SECTION */}' },
  { name: 'VISUAL_JOURNEY', tag: '{/* VISUAL JOURNEY SECTION (Galeri Momen)' },
  { name: 'PROJECTS', tag: '{/* PROJECTS SECTION */}' },
  { name: 'CERTIFICATES', tag: '{/* CERTIFICATES SECTION */}' },
  { name: 'TRANS_CERT_CONTACT', tag: '{/* Elegant Wavy Transition from certificates to contact */}' },
  { name: 'CONTACT', tag: '{/* CONTACT SECTION */}' },
  { name: 'FOOTER', tag: '{/* FOOTER */}' }
];

const sections = [];
sTags.forEach(st => {
  let idx = code.indexOf(st.tag);
  if (idx === -1) {
    if (st.name === 'VISUAL_JOURNEY') {
       idx = code.indexOf('{/* VISUAL JOURNEY SECTION');
    }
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

// User wants order:
// HERO
// EXPERIENCE
// FEATURED
// VISUAL_JOURNEY
// PROJECTS
// ABOUT
// CERTIFICATES
// CONTACT
// FOOTER

let newCode = beforeHero;
newCode += blocks['HERO'];

// We can put TRANS_ABOUT_EXP (Angled cut) between HERO and EXPERIENCE or just put EXPERIENCE directly 
// Wait, the angled cut was used between about and experience previously.
// I'll put it between HERO and EXPERIENCE, maybe renamed to hero to experience
if (blocks['TRANS_ABOUT_EXP']) {
  blocks['TRANS_ABOUT_EXP'] = blocks['TRANS_ABOUT_EXP'].replace('about to experience', 'hero to experience');
  // I will just omit the transition if it looks weird, let's keep it
  newCode += blocks['TRANS_ABOUT_EXP'];
}

newCode += blocks['EXPERIENCE'];
newCode += blocks['FEATURED'];
newCode += blocks['VISUAL_JOURNEY'];
newCode += blocks['PROJECTS'];

if (blocks['TRANS_HERO_ABOUT']) {
  blocks['TRANS_HERO_ABOUT'] = blocks['TRANS_HERO_ABOUT'].replace('hero to about', 'projects to about');
  newCode += blocks['TRANS_HERO_ABOUT'];
}

newCode += blocks['ABOUT'];

newCode += blocks['CERTIFICATES'];

newCode += blocks['TRANS_CERT_CONTACT'];
newCode += blocks['CONTACT'];
newCode += blocks['FOOTER'];

fs.writeFileSync('src/App.tsx', newCode);
console.log('Reordered successfully!');
