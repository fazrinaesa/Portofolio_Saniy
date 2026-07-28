import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, Check, Heart, Shield, BookOpen } from 'lucide-react';
import { Project } from '../data';

interface IketSundaDetailProps {
  project: Project;
  resolveStickerImage: (pathStr: string) => string;
  setZoomImage: (imgUrl: string | null) => void;
}

export const IketSundaDetail: React.FC<IketSundaDetailProps> = ({
  project,
  resolveStickerImage,
  setZoomImage,
}) => {
  // Filter mockups for Section 1
  const mockups = project.projectImages?.filter((p) =>
    p.toLowerCase().includes('mockup')
  ) || [];

  // Filter artboards for Section 2
  const artboards = project.projectImages?.filter((p) =>
    p.toLowerCase().includes('artboard')
  ) || [];

  // Finding photo for Section 3
  const realProductPhoto = project.projectImages?.find((p) =>
    p.toLowerCase().includes('113141')
  ) || '';

  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    if (mockups.length === 0) return;
    setActiveSlide((prev) => (prev + 1) % mockups.length);
  };

  const prevSlide = () => {
    if (mockups.length === 0) return;
    setActiveSlide((prev) => (prev - 1 + mockups.length) % mockups.length);
  };

  const accentColor = project.colorAccent || '#3574BB';

  return (
    <div 
      className="flex-grow p-6 md:p-8 space-y-12 overflow-y-auto bg-brand-cream/80 dark:bg-zinc-950/80 text-brand-brown dark:text-zinc-100 scroll-smooth pb-16"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* Title & Header Section */}
      <div 
        className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[220px] shadow-xl"
        style={{ 
          background: `linear-gradient(135deg, ${accentColor}, #1D3A6F)` 
        }}
      >
        <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display select-none pointer-events-none">
          BOX
        </div>
        <div className="space-y-3 relative z-10 text-left">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-[#FFEFA6]/90 font-bold block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit">
            ✦ {project.role}
          </span>
          <h4 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight leading-tight text-white drop-shadow-sm">
            {project.title}
          </h4>
          <p className="text-white/80 text-xs md:text-sm font-sans max-w-xl leading-relaxed">
            Metamorphosis of traditional packaging into a preservation medium for modern Sundanese craft.
          </p>
        </div>
      </div>

      {/* SEKSI 1: HERO SHOWCASE & SWIPE AESTHETIC */}
      <div className="space-y-4 text-left">
        <div className="flex items-center justify-between border-b border-brand-brown/10 pb-3">
          <div className="space-y-1">
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#3574BB]/15 text-[#3574BB] border border-[#3574BB]/20"
            >
              SECTION 01 &middot; 3D VISUALIZATION
            </span>
            <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight">
              Premium Swipe Carousel
            </h5>
          </div>
          <p className="text-xs text-brand-brown/60 hidden sm:block">
            Pinch &amp; Drag to Explore
          </p>
        </div>

        {/* Carousel Container */}
        {mockups.length > 0 && (
          <div className="relative group rounded-3xl overflow-hidden bg-white/80 dark:bg-zinc-900/90 p-4 border border-[#3574BB]/10 dark:border-zinc-800 shadow-lg">
            <div className="relative aspect-[16/10] md:aspect-[16/9] flex items-center justify-center overflow-hidden rounded-2xl bg-[#F4F7FB] dark:bg-zinc-850/60">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeSlide}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="w-full h-full flex items-center justify-center cursor-zoom-in relative p-6 md:p-12"
                  onClick={() => setZoomImage(resolveStickerImage(mockups[activeSlide]))}
                >
                  <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolveStickerImage(mockups[activeSlide])} 
                    alt={`Mockup ${activeSlide + 1}`} 
                    className="max-h-full max-w-full object-contain hover:scale-[1.04] transition-transform duration-500 rounded-lg drop-shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating badge info count */}
                  <div className="absolute bottom-3 left-4 bg-black/60 text-white text-[10px] font-mono px-2.5 py-1 rounded-full backdrop-blur-sm">
                    {activeSlide + 1} / {mockups.length}
                  </div>

                  {/* Icon hint zoom */}
                  <div className="absolute top-3 right-3 bg-white/80 hover:bg-white text-brand-brown p-2 rounded-full shadow-md backdrop-blur-sm transition-all duration-200">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-[#3574BB] hover:text-white text-[#3574BB] shadow-md border border-[#3574BB]/10 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-[#3574BB] hover:text-white text-[#3574BB] shadow-md border border-[#3574BB]/10 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Line Pagination Indicator */}
            <div className="mt-4 flex items-center justify-center gap-1.5 px-6">
              {mockups.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className="h-1 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: activeSlide === idx ? '36px' : '8px',
                    backgroundColor: activeSlide === idx ? accentColor : '#CBD5E1',
                  }}
                  aria-label={`Select slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Narrative context */}
        <p className="text-xs md:text-sm text-[#5C4A3C] dark:text-zinc-300 leading-relaxed bg-white/40 dark:bg-zinc-900/40 p-4 rounded-2xl border border-brand-brown/5 dark:border-zinc-800">
          {project.description}
        </p>
      </div>

      {/* SEKSI 2: POLA CETAK & DECONSTRUCTION */}
      <div className="space-y-4 text-left">
        <div className="space-y-1 border-b border-brand-brown/10 pb-3">
          <span 
            className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#3574BB]/15 text-[#3574BB] border border-[#3574BB]/20"
          >
            SECTION 02 &middot; PACKAGING TEMPLATE
          </span>
          <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight">
            Worksheets &amp; Packaging Pattern Details
          </h5>
          <p className="text-xs text-brand-brown/65 dark:text-zinc-400">
            Deconstruction analysis of folding box cover patterns and Sundanese batik motifs from high-fidelity vector traces.
          </p>
        </div>

        {/* Split grid display */}
        {artboards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {artboards.map((artboardPath, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-zinc-900 rounded-3xl p-4 border border-[#3574BB]/10 dark:border-zinc-800 shadow-md hover:-translate-y-2 transition-all duration-300 cursor-zoom-in group flex flex-col justify-between"
                onClick={() => setZoomImage(resolveStickerImage(artboardPath))}
              >
                <div className="aspect-[4/3] bg-[#F8FAFC] dark:bg-zinc-850/60 rounded-2xl overflow-hidden flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolveStickerImage(artboardPath)} 
                    alt={`Artboard ${idx + 1}`} 
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <span className="font-mono text-[8px] text-[#3574BB] font-black tracking-widest block uppercase">
                    PRINT ARTBOARD {idx + 1}
                  </span>
                  <span className="font-sans text-xs font-bold text-brand-brown dark:text-zinc-200 block">
                    {idx === 0 ? "Top Pattern & Side Ornamentation" : "Base Pattern & Locking Structure"}
                  </span>
                  <p className="text-[10px] text-brand-brown/60 leading-relaxed font-sans">
                    {idx === 0 
                      ? "Highlighting iconic indigo blue brand harmony with intricate traditional floral details." 
                      : "Glue-free custom locking template, simplifying flat pack assembly for local business crafts."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SEKSI 3: DOKUMENTASI PRODUK NYATA */}
      <div className="space-y-4 text-left">
        <div className="space-y-1 border-b border-brand-brown/10 pb-3">
          <span 
            className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#3574BB]/15 text-[#3574BB] border border-[#3574BB]/20"
          >
            SECTION 03 &middot; ACTUAL DELIVERABLE
          </span>
          <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight">
            Physical Product Showcase
          </h5>
          <p className="text-xs text-brand-brown/65 dark:text-zinc-400">
            The actual physical print resulting from prototypes before mass-production.
          </p>
        </div>

        {/* Centered Highlight Grid */}
        {realProductPhoto && (
          <div className="flex justify-center">
            <div 
              className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-[#3574BB]/15 dark:border-zinc-800/80 shadow-xl hover:-translate-y-2 transition-all duration-300 max-w-lg w-full cursor-zoom-in group"
              onClick={() => setZoomImage(resolveStickerImage(realProductPhoto))}
            >
              <div className="aspect-square bg-[#F8FAFC] dark:bg-zinc-850/60 rounded-2xl overflow-hidden flex items-center justify-center p-3 relative">
                <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolveStickerImage(realProductPhoto)} 
                  alt="Foto Produk Nyata" 
                  className="max-h-full max-w-full object-contain rounded-xl shadow-sm group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                
                <span className="absolute top-3 right-3 bg-[#3574BB] text-white text-[8px] font-mono tracking-widest uppercase font-bold py-1 px-2 rounded-full shadow-sm">
                  ✓ FINAL PRODUCT
                </span>
              </div>
              
              <div className="mt-4 space-y-2 text-center sm:text-left">
                <span className="font-mono text-[8.5px] text-[#3574BB] uppercase font-black tracking-widest block">
                  PHYSICAL ACTUALIZATION &middot; FINISHED PACKAGING
                </span>
                <span className="font-sans text-sm font-bold text-brand-brown dark:text-zinc-200 block">
                  Finished Printed Box &amp; Iket Sunda
                </span>
                <p className="font-sans text-xs text-[#5C4A3C] dark:text-zinc-300 leading-relaxed">
                  Prototypes successfully manufactured on customized heavy cardstock utilizing high pigment ink values to encase traditional batik headwear beautifully.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* METRIC HIGHLIGHTS & OUTCOMES */}
      <div className="bg-brand-cream-dark/30 dark:bg-zinc-900/30 border border-brand-brown/10 dark:border-zinc-800 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <span>✦</span>
            <span>Strategic Impact</span>
          </h6>
          <div className="bg-white/60 dark:bg-zinc-900 border border-[#3574BB]/15 dark:border-zinc-800 rounded-2xl p-4 flex gap-3.5 shadow-sm">
            <span className="text-2xl pt-0.5">🎯</span>
            <div className="space-y-1">
              <span className="font-sans font-bold text-[10px] text-[#3574BB] uppercase tracking-widest block">
                Verified Outcomes
              </span>
              <p className="font-sans text-xs text-brand-brown/90 dark:text-zinc-300 leading-relaxed font-semibold">
                {project.impact}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <span>✦</span>
            <span>Design Execution Methods</span>
          </h6>
          <ul className="space-y-1.5">
            {[
              "Drafting 100% custom flat-pack cutting templates (die-lines) to accelerate local assembly workflows.",
              "Re-vectorizing ethnic Sundanese botanical flourishes to guarantee absolute crispness in high-volume offset printing.",
              "Applying sustainable layout margins, successfully minimizing high-grade paper scrap residues down to ≤5% waste."
            ].map((bullet, idx) => (
              <li key={idx} className="flex gap-2 text-xs text-brand-brown/85 dark:text-zinc-350 leading-relaxed">
                <span className="text-[#3574BB] mt-1 font-bold select-none text-[9px]">✔</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
