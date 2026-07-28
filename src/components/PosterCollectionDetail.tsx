import React from 'react';
import { motion } from 'motion/react';
import { Maximize2, Sparkles, BookOpen, AlertCircle, TrendingUp, Compass, Award } from 'lucide-react';
import { Project } from '../data';

interface PosterCollectionDetailProps {
  project: Project;
  resolveStickerImage: (pathStr: string) => string;
  setZoomImage: (imgUrl: string | null) => void;
}

export const PosterCollectionDetail: React.FC<PosterCollectionDetailProps> = ({
  project,
  resolveStickerImage,
  setZoomImage,
}) => {
  const posters = project.projectImages || [];
  
  // Custom Metadata for each of the 3 posters to give recruiters an insightful reading experience.
  const posterMeta = [
    {
      title: "Stop Global Warming & Climate Change",
      aspect: "Green Campaign Highlight",
      desc: "High-impact environmental poster featuring a burning Earth sheltered under a giant umbrella of collective awareness. Emphasizes stark embers contrasting against a deep obsidian background to leverage psychological shock value and trigger youthful climate education.",
      path: "/src/assets/images/poster1.jpg",
      badge: "SOCIAL CAMPAIGN"
    },
    {
      title: "Digital Literacy & Smart Generation",
      aspect: "Technology Adaptability Campaign",
      desc: "Features a dynamic visual representation of a student connected to an infinite web of digital resources. Implements curved futuristic sweeps blended with high-contrast warm cyan and orange hues to broadcast the message of mindful digital integration with a modern touch.",
      path: "/src/assets/images/poster2.png",
      badge: "FEATURED WORK"
    },
    {
      title: "Education Crisis: Learning Loss Infographic",
      aspect: "Complex Data Simplification",
      desc: "Visual representation comparing scholastic statistics following the global pandemic. Incorporates creative flowcharts, clean data grids, and functional iconography easily readable by teachers without sifting through exhaustive textbooks.",
      path: "/src/assets/images/Infografis_Saniy-01.png",
      badge: "DATA VISUALIZATION"
    }
  ];

  const accentColor = project.colorAccent || '#6B4226';

  return (
    <div 
      className="flex-grow p-6 md:p-8 space-y-12 overflow-y-auto bg-brand-cream/80 dark:bg-zinc-950/80 text-brand-brown dark:text-zinc-100 scroll-smooth pb-16"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* Editorial Header Banner */}
      <div 
        className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[220px] shadow-xl"
        style={{ 
          background: `linear-gradient(135deg, ${accentColor}, #4A2B15)` 
        }}
      >
        <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display select-none pointer-events-none">
          POSTER
        </div>
        <div className="space-y-3 relative z-10 text-left">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-[#FFEFA6]/90 font-bold block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit">
            ✦ {project.role}
          </span>
          <h4 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight leading-tight text-white drop-shadow-sm">
            {project.title}
          </h4>
          <p className="text-white/80 text-xs md:text-sm font-sans max-w-xl leading-relaxed">
            Connecting visual aesthetics, rigid yet fluid layouts, and persuasive rhetorical models structured for high-exposure outdoor media.
          </p>
        </div>
      </div>

      {/* SEKSI 1: PREMIUM WALL GALLERY */}
      <div className="space-y-4 text-left">
        <div className="space-y-1 border-b border-brand-brown/10 pb-3 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#6B4226]/12 text-[#6B4226] border border-[#6B4226]/20"
            >
              SECTION 01 &middot; DYNAMIC GALLERY
            </span>
            <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight mt-1">
              Creative Wall Gallery &mdash; Tap to Zoom
            </h5>
          </div>
          <p className="text-xs text-brand-brown/65 dark:text-zinc-400">
            3D hover depth &amp; high-fidelity magnification workflows
          </p>
        </div>

        {/* Narrative context */}
        <p className="text-xs md:text-sm text-[#5C4A3C] dark:text-zinc-300 leading-relaxed bg-white/30 dark:bg-zinc-900/40 p-4 rounded-2xl border border-brand-brown/5 dark:border-zinc-800">
          {project.description}
        </p>

        {/* Showcase Grid (3 Columns on desktop, 1 Column on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {posterMeta.map((item, idx) => {
            const resolvedPath = resolveStickerImage(item.path);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setZoomImage(resolvedPath)}
                className="bg-white dark:bg-zinc-900 rounded-3xl p-4 md:p-5 border border-brand-brown/10 dark:border-zinc-800 shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 ease-out cursor-zoom-in group flex flex-col h-full bg-gradient-to-b from-white dark:from-zinc-900 to-[#FDFBF7] dark:to-zinc-900/50"
              >
                {/* Poster Frame Container */}
                <div className="aspect-[3/4] bg-[#F7F3EE] dark:bg-zinc-950 rounded-2xl overflow-hidden flex items-center justify-center p-2 relative shadow-inner overflow-hidden">
                  <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolvedPath} 
                    alt={item.title} 
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-700 rounded-lg drop-shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Glassmorphism Badge */}
                  <span className="absolute top-3 left-3 bg-white/95 dark:bg-zinc-850 text-brand-brown dark:text-zinc-200 border border-brand-brown/10 dark:border-zinc-800 text-[8.5px] font-mono tracking-wider uppercase font-bold py-1 px-2.5 rounded-md shadow-sm">
                    {item.badge}
                  </span>

                  {/* Dark hover spotlight overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />
                  
                  {/* Exploding zoom trigger button */}
                  <div className="absolute bottom-3 right-3 bg-brand-brown text-white p-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Poster Specifications & Details */}
                <div className="mt-4 flex-grow flex flex-col justify-between text-left space-y-2">
                  <div className="space-y-1">
                    <span className="font-mono text-[8.5px] text-[#6B4226] dark:text-zinc-450 font-black tracking-widest block uppercase">
                      PROJECT SPECIFICATIONS {idx + 1}
                    </span>
                    <h6 className="font-sans text-sm font-bold text-brand-brown dark:text-zinc-100 leading-tight group-hover:text-[#6B4226] dark:group-hover:text-zinc-300 transition-colors duration-300">
                      {item.title}
                    </h6>
                  </div>
                  <p className="text-[11px] text-brand-brown/75 dark:text-zinc-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* METRIC HIGHLIGHTS & DESIGN IMPACT */}
      <div className="bg-brand-cream-dark/30 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-[#6B4226]" />
            <span>Campaign Outcomes &amp; Effectiveness</span>
          </h6>
          <div className="bg-white/70 dark:bg-zinc-900 border border-[#6B4226]/15 dark:border-zinc-800 rounded-2xl p-4 flex gap-3.5 shadow-sm">
            <span className="text-2xl pt-0.5">🎯</span>
            <div className="space-y-1">
              <span className="font-sans font-bold text-[10px] text-[#6B4226] uppercase tracking-widest block">
                Tested Visual Impact
              </span>
              <p className="font-sans text-xs text-brand-brown/90 dark:text-zinc-300 leading-relaxed font-semibold">
                {project.impact}. This accomplishment was driven by exceptional contrasts and a seamless infographic flow.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#6B4226]" />
            <span>Educational Methodology Approach</span>
          </h6>
          <ul className="space-y-1.5">
            {[
              "Ensuring primary headings maintain high-contrast legibility from a public viewing distance of 2-3 meters.",
              "Utilizing native high-pigment CMYK formulations to guarantee ink endurance during commercial offset print processes.",
              "Balancing the distribution of negative space to anchor user focus directly onto core call-to-action details."
            ].map((bullet, idx) => (
              <li key={idx} className="flex gap-2 text-xs text-brand-brown/85 dark:text-zinc-350 leading-relaxed">
                <span className="text-[#6B4226] mt-1 font-bold select-none text-[9px]">✔</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
