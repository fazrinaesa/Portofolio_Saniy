import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, BookOpen, FileText, Download, ExternalLink, RefreshCw } from 'lucide-react';
import { Project } from '../data';

interface AntabogaDetailProps {
  project: Project;
  resolveStickerImage: (pathStr: string) => string;
  setZoomImage: (imgUrl: string | null) => void;
}

export const AntabogaDetail: React.FC<AntabogaDetailProps> = ({
  project,
  resolveStickerImage,
  setZoomImage,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const characters = project.characterImages || [
    "/src/assets/images/aruna.png",
    "/src/assets/images/antaboga.png",
    "/src/assets/images/ashkii.png",
    "/src/assets/images/mahesa.png",
    "/src/assets/images/naga.png"
  ];

  const characterMeta = [
    { name: "Aruna", role: "Main Protagonist", desc: "A brave young truth-seeker with burning determination to save his village from an eternal curse." },
    { name: "Antaboga", role: "Mythological Spiritual Dragon", desc: "Earth protector deity in the form of a grand dragon who masters the deepest spiritual powers of the archipelago." },
    { name: "Ashkii", role: "Aruna’s True Friend", desc: "A loyal and genius supporting character who formulates perfect strategies throughout the mystical journey." },
    { name: "Mahesa", role: "Stout Royal Knight", desc: "The protector of the sacred temple gates with unwavering loyalty to preserve the custom territories." },
    { name: "Naga Muda", role: "Earth Protector Lineage", desc: "A symbol of spiritual regeneration promising the return of the ancestral land's fertility." }
  ];

  const nextSlide = () => {
    if (characters.length === 0) return;
    setActiveSlide((prev) => (prev + 1) % characters.length);
  };

  const prevSlide = () => {
    if (characters.length === 0) return;
    setActiveSlide((prev) => (prev - 1 + characters.length) % characters.length);
  };

  const accentColor = project.colorAccent || '#CC7878';

  return (
    <div 
      className="flex-grow p-6 md:p-8 space-y-12 overflow-y-auto bg-brand-cream/80 dark:bg-zinc-950/80 text-brand-brown dark:text-zinc-100 scroll-smooth pb-16"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* Editorial Header Section */}
      <div 
        className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[220px] shadow-xl"
        style={{ 
          background: `linear-gradient(135deg, ${accentColor}, #8C4747)` 
        }}
      >
        <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display select-none pointer-events-none">
          MYTH
        </div>
        <div className="space-y-3 relative z-10 text-left">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-[#FFEFA6]/90 font-bold block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit">
            ✦ Design Lead &amp; Visual Designer
          </span>
          <h4 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight leading-tight text-white drop-shadow-sm">
            {project.title}
          </h4>
          <p className="text-white/80 text-xs md:text-sm font-sans max-w-xl leading-relaxed">
            Modern Reimagining of Antaboga Mythology: Combining Semi-Flat Illustrations, Sequential Panels, and Local Art Aesthetics.
          </p>
        </div>
      </div>

      {/* SEKSI 1: UNDUHAN BERKAS MASTER & DOKUMEN CETAK (Premium Buttons Row) */}
      <div className="space-y-4 text-left">
        <div className="space-y-1 border-b border-brand-brown/10 pb-3 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#CC7878]/15 text-[#CC7878] border border-[#CC7878]/20"
            >
              MAIN DOCUMENTS &middot; GOOGLE DRIVE ARCHIVE
            </span>
            <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight mt-1">
              Master Files &amp; Print Document Download
            </h5>
          </div>
          <p className="text-xs text-brand-brown/60 dark:text-zinc-400">
            Direct access to official print-ready modules
          </p>
        </div>

        {/* 3 Interactive Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Tombol 1: Storybook Content (Core Highlight) */}
          <a
            href={project.storybookContentPdfUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-[#CC7878] to-[#9E5353] text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-[#CC7878]/20"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-white/15 rounded-xl text-white">
                <BookOpen className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
            </div>
            <div className="mt-8 text-left space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FFD7C4]/90 block">CORE CONTENT</span>
              <span className="text-sm font-bold block">Read Storybook Content (PDF)</span>
              <span className="text-[10px] text-white/70 block font-normal leading-relaxed">Full-page layout featuring illustrations &amp; dialogue texts.</span>
            </div>
          </a>

          {/* Tombol 2: Hardcover Layout */}
          <a
            href={project.hardcoverPdfUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between p-5 rounded-2xl bg-white/80 dark:bg-zinc-900 text-brand-brown dark:text-zinc-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-brand-brown/10 dark:border-zinc-800"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-[#CC7878]/10 rounded-xl text-[#CC7878]">
                <FileText className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-brand-brown/30 dark:text-zinc-400 group-hover:text-brand-brown/70 transition-colors" />
            </div>
            <div className="mt-8 text-left space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#CC7878] block">HARDCOVER</span>
              <span className="text-sm font-bold block text-brand-brown dark:text-zinc-100">View Hardcover Layout</span>
              <span className="text-[10px] text-brand-brown/60 dark:text-zinc-400 block font-normal leading-relaxed">Spread specifications for front &amp; back cover.</span>
            </div>
          </a>

          {/* Tombol 3: Box Packaging Layout */}
          <a
            href={project.boxPdfUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between p-5 rounded-2xl bg-white/80 dark:bg-zinc-900 text-brand-brown dark:text-zinc-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-brand-brown/10 dark:border-zinc-800"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-brand-cream-dark/60 rounded-xl text-brand-brown">
                <Download className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-brand-brown/30 dark:text-zinc-400 group-hover:text-brand-brown/70 transition-colors" />
            </div>
            <div className="mt-8 text-left space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-brown/60 dark:text-zinc-400 block">EXCLUSIVE BOX</span>
              <span className="text-sm font-bold block text-brand-brown dark:text-zinc-100">View Packaging Box Pattern</span>
              <span className="text-[10px] text-brand-brown/60 dark:text-zinc-400 block font-normal leading-relaxed">Layout of the protective container &amp; collector's certificate.</span>
            </div>
          </a>
        </div>
      </div>

      {/* SEKSI 2: EKSKLUSIF ILUSTRASI TOKOH: "SWIPE AESTHETIC" CAROUSEL */}
      <div className="space-y-4 text-left">
        <div className="flex items-center justify-between border-b border-brand-brown/10 pb-3">
          <div className="space-y-1">
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#CC7878]/15 text-[#CC7878] border border-[#CC7878]/20"
            >
              SECTION 02 &middot; MAIN CHARACTER GALLERY
            </span>
            <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight">
              Component Design Exploration &amp; Character Gallery
            </h5>
          </div>
          <p className="text-xs text-[#CC7878] font-bold hidden sm:block">
            Curated Gallery Interface
          </p>
        </div>

        {/* Swipe Carousel with pastel backgrounds */}
        {characters.length > 0 && (
          <div className="relative group rounded-3xl overflow-hidden bg-brand-cream-dark/15 dark:bg-zinc-900/40 p-5 border border-[#CC7878]/10 dark:border-zinc-800 shadow-lg">
            <div className="relative aspect-[16/10] md:aspect-[16/9] flex flex-col md:flex-row items-center justify-center overflow-hidden rounded-2xl bg-white/90 dark:bg-zinc-900 p-4 md:p-8">
              
              {/* Character Illustration Frame */}
              <div className="w-full md:w-1/2 h-44 sm:h-64 md:h-full flex items-center justify-center relative bg-gradient-to-tr from-[#FFF7F4] to-[#FFF9F3] dark:from-zinc-950 dark:to-zinc-900 rounded-2xl p-4 md:p-8 border border-[#CC7878]/5 dark:border-zinc-800">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeSlide}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="w-full h-full flex items-center justify-center cursor-zoom-in relative"
                    onClick={() => setZoomImage(resolveStickerImage(characters[activeSlide]))}
                  >
                    <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolveStickerImage(characters[activeSlide])} 
                      alt={characterMeta[activeSlide]?.name || `Character ${activeSlide + 1}`} 
                      className="max-h-full max-w-full object-contain hover:scale-[1.06] transition-transform duration-500 rounded-xl"
                      referrerPolicy="no-referrer"
                    />

                    {/* Zoom Icon hint */}
                    <div className="absolute bottom-2 right-2 bg-white/80 hover:bg-white text-[#CC7878] p-2 rounded-full shadow-md backdrop-blur-sm transition-all duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Character Meta Details */}
              <div className="w-full md:w-1/2 p-4 md:p-8 flex flex-col justify-center space-y-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2 text-left"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#CC7878]/90 font-black block bg-[#CC7878]/10 px-2.5 py-0.5 rounded w-fit">
                      {characterMeta[activeSlide]?.role}
                    </span>
                    <h6 className="font-display font-black text-xl md:text-3xl text-brand-brown dark:text-zinc-100 tracking-tight leading-none">
                      {characterMeta[activeSlide]?.name}
                    </h6>
                    <p className="font-sans text-xs md:text-sm text-brand-brown/80 dark:text-zinc-400 leading-relaxed pt-2">
                      {characterMeta[activeSlide]?.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Arrow Controllers for desktop/mobile ease */}
                <div className="flex gap-2.5 pt-4">
                  <button 
                    onClick={prevSlide}
                    className="p-2 sm:p-2.5 rounded-xl bg-brand-cream dark:bg-zinc-800 hover:bg-[#CC7878] hover:text-white text-[#CC7878] shadow-sm border border-[#CC7878]/10 dark:border-zinc-700 transition-all duration-300 cursor-pointer"
                    aria-label="Previous character"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 h-5" />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="p-2 sm:p-2.5 rounded-xl bg-brand-cream dark:bg-zinc-800 hover:bg-[#CC7878] hover:text-white text-[#CC7878] shadow-sm border border-[#CC7878]/10 dark:border-zinc-700 transition-all duration-300 cursor-pointer"
                    aria-label="Next character"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Line Pagination Navigation Bar */}
            <div className="mt-4 flex items-center justify-center gap-1.5 px-6">
              {characters.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className="h-1 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: activeSlide === idx ? '40px' : '8px',
                    backgroundColor: activeSlide === idx ? accentColor : '#CBD5E1',
                  }}
                  aria-label={`Select character slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* METRIC HIGHLIGHTS & OUTCOMES */}
      <div className="bg-brand-cream-dark/30 dark:bg-zinc-900/30 border border-brand-brown/10 dark:border-zinc-800 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <span>✦</span>
            <span>Project Impact &amp; Reception</span>
          </h6>
          <div className="bg-white/70 dark:bg-zinc-900 border border-[#CC7878]/15 dark:border-zinc-800 rounded-2xl p-4 flex gap-3.5 shadow-sm">
            <span className="text-2xl pt-0.5">📈</span>
            <div className="space-y-1">
              <span className="font-sans font-bold text-[10px] text-[#CC7878] uppercase tracking-widest block">
                Tested Reader Evaluation
              </span>
              <p className="font-sans text-xs text-brand-brown/90 dark:text-zinc-300 leading-relaxed font-semibold">
                {project.impact} ease of story comprehension thanks to fresh panel visualization and proportional text layout.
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
              "Guiding the design team in maintaining soft, semi-flat digital brushstroke consistency in each panel.",
              "Formulating a warm, child-friendly pastel color palette to evoke a peaceful emotional response.",
              "Perfecting smooth narrative transitions from the myth of the great spiritual dragon to the hero's journey of self-discovery."
            ].map((bullet, idx) => (
              <li key={idx} className="flex gap-2 text-xs text-brand-brown/85 dark:text-zinc-350 leading-relaxed">
                <span className="text-[#CC7878] mt-1 font-bold select-none text-[9px]">✔</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
