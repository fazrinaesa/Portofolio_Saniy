const fs = require('fs');

const code = fs.readFileSync('src/App.tsx', 'utf8');

const sTags = [
  { name: 'HERO', tag: '{/* HERO SECTION */}' },
  { name: 'FEATURED', tag: '{/* FEATURED HIGHLIGHTS SECTION */}' },
  { name: 'VISUAL_JOURNEY', tag: '{/* VISUAL JOURNEY SECTION (Galeri Momen)' },
  { name: 'PROJECTS', tag: '{/* PROJECTS SECTION */}' },
  { name: 'TRANS_PROJ_ABOUT', tag: '{/* Elegant Wavy Transition from projects to about */}' },
  { name: 'ABOUT', tag: '{/* ABOUT & DESIGNER INTUITION SECTION */}' },
  { name: 'TRANS_ABOUT_EXP', tag: '{/* Elegant Angled Cut Transition from about to experience */}' },
  { name: 'EXPERIENCE', tag: '{/* EXPERIENCE SECTION */}' },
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

// Build blocks
let blocks = {};
let currentIdx = code.indexOf('{/* HERO SECTION */}');
let beforeHero = code.substring(0, currentIdx);

for (let i = 0; i < sections.length; i++) {
  let start = sections[i].idx;
  let end = i + 1 < sections.length ? sections[i+1].idx : code.length;
  blocks[sections[i].name] = code.substring(start, end);
}

// User wants:
// Hero -> (About?) -> Experience -> Featured -> VisualJourney -> Projects -> Certificates -> Contact
let newCode = beforeHero;

// Wait, I will just build the exact string using the blocks:
newCode += blocks['HERO'];

// I will put ABOUT then EXPERIENCE here
if (blocks['TRANS_PROJ_ABOUT']) {
  // Let's change the comment
  blocks['TRANS_PROJ_ABOUT'] = blocks['TRANS_PROJ_ABOUT'].replace('projects to about', 'hero to about');
  newCode += blocks['TRANS_PROJ_ABOUT'];
}
newCode += blocks['ABOUT'];
if (blocks['TRANS_ABOUT_EXP']) {
  newCode += blocks['TRANS_ABOUT_EXP'];
}
newCode += blocks['EXPERIENCE'];

// Now Featured Case Studies. Needs a transition? It used to follow Hero directly. So no transition element before Featured highlights? Wait, originally Hero -> Featured didn't have one. We can just append Featured directly or use a wavy transition if we want it to look good. We'll just stick it in.
newCode += blocks['FEATURED'];

newCode += blocks['VISUAL_JOURNEY'];
newCode += blocks['PROJECTS'];

// Now Certificates
// Let's put a transition before certificates if there was one. Certificates didn't have a transition before it in the original code, but Projects -> About had one. Now Projects goes straight to Certificates. 
newCode += blocks['CERTIFICATES'];

newCode += blocks['TRANS_CERT_CONTACT'];
newCode += blocks['CONTACT'];
newCode += blocks['FOOTER'];

fs.writeFileSync('src/App.tsx', newCode);
console.log('Reordered successfully!');
