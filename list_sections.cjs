const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const markers = [
  '{/* HERO SECTION */}',
  '{/* FEATURED HIGHLIGHTS SECTION */}',
  '{/* VISUAL JOURNEY SECTION',
  '{/* PROJECTS SECTION */}',
  '{/* ABOUT & DESIGNER INTUITION SECTION */}',
  '{/* EXPERIENCE SECTION */}',
  '{/* CERTIFICATES SECTION */}',
  '{/* CONTACT SECTION */}'
];

markers.forEach(m => {
  let idx = code.indexOf(m);
  console.log(`${m.replace('{/*', '').replace('*/}', '').trim()}: ${idx}`);
});
