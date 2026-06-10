const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const T = [
  '    {/* CORE SECTIONS MATRIX (STRICT SKELETON WITH PLACEHOLDER INFORMATION FRAMES) */}',
  '        {/* HERO SECTION */}',
  '        {/* Elegant Angled Cut Transition from about to experience */}',
  '        {/* FEATURED HIGHLIGHTS SECTION */}',
  '        {/* VISUAL JOURNEY SECTION',
  '        {/* PROJECTS SECTION */}',
  '        {/* Elegant Wavy Transition from projects to about */}',
  '        {/* ABOUT & DESIGNER INTUITION SECTION */}',
  '        {/* EXPERIENCE SECTION */}',
  '        {/* CERTIFICATES SECTION */}',
  '        {/* Elegant Wavy Transition from certificates to contact */}',
  '        {/* CONTACT SECTION */}',
  '      </main>'
];

T.forEach(t => {
  console.log('INDEX:', code.indexOf(t), t.trim());
});
