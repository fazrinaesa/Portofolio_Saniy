const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const t1_start = content.indexOf('{/* Elegant Wavy Transition from projects to experience */}');
const t1_end = content.indexOf('{/* EXPERIENCE SECTION */}');
const exp_start = t1_end;
const exp_end = content.indexOf('{/* CERTIFICATES SECTION */}');
const cert_start = exp_end;
const cert_end = content.indexOf('{/* Elegant Angled Cut Transition from experience to about */}');
const t2_start = cert_end;
const t2_end = content.indexOf('{/* ABOUT & DESIGNER INTUITION SECTION */}');
const about_start = t2_end;
const about_end = content.indexOf('{/* Elegant Wavy Transition from about to contact */}');
const t3_start = about_end;
const t3_end = content.indexOf('{/* CONTACT SECTION */}');

const before = content.substring(0, t1_start);
const after = content.substring(t3_end);

const experienceSection = content.substring(exp_start, exp_end);
const certificatesSection = content.substring(cert_start, cert_end);
const aboutSection = content.substring(about_start, about_end);

const newT1 = `        {/* Elegant Wavy Transition from projects to about */}
        <div className="relative w-full overflow-hidden leading-[0] bg-brand-cream-dark/60 dark:bg-zinc-900/40 pointer-events-none select-none">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="relative block w-full h-10 text-[#FAF6F0] dark:text-zinc-950 fill-current">
            <path d="M0,0 Q300,50 600,20 T1200,40 L1200,0 L0,0 Z" />
          </svg>
        </div>

        `;

const newT2 = `        {/* Elegant Angled Cut Transition from about to experience */}
        <div className="relative w-full overflow-hidden leading-[0] bg-brand-offwhite dark:bg-zinc-950 pointer-events-none select-none">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="relative block w-full h-10 text-[#F0EAE0] dark:text-[#18181b] fill-current">
            <path d="M0,0 L1200,50 L1200,0 L0,0 Z" />
          </svg>
        </div>

        `;

const newT3 = `        {/* Elegant Wavy Transition from certificates to contact */}
        <div className="relative w-full overflow-hidden leading-[0] bg-gradient-to-r from-[#3D2B1F] to-[#6B4226] pointer-events-none select-none">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="relative block w-full h-12 text-[#FEFEFE] dark:text-zinc-950 fill-current">
            <path d="M0,40 Q300,10 600,35 T1200,15 L1200,60 L0,60 Z" />
          </svg>
        </div>

        `;

const finalContent = before + newT1 + aboutSection + newT2 + experienceSection + certificatesSection + newT3 + after;

fs.writeFileSync('src/App.tsx', finalContent);
console.log('Reordered sections successfully.');
