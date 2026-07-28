import React from 'react';
import { motion } from 'motion/react';
import { Maximize2, Sparkles, BookOpen, Layers, ShoppingBag, Palette, Layout, Award, Tag } from 'lucide-react';
import { Project } from '../data';

interface StickerPackDetailProps {
  project: Project;
  resolveStickerImage: (pathStr: string) => string;
  setZoomImage: (imgUrl: string | null) => void;
}

export const StickerPackDetail: React.FC<StickerPackDetailProps> = ({
  project,
  resolveStickerImage,
  setZoomImage,
}) => {
  // Postcards & principal mockups inside project.brandingImages
  const postcards = project.brandingImages?.filter((img) => 
    img.toLowerCase().includes('postcard')
  ) || [];

  const mainStickerSheet = project.brandingImages?.find((img) => 
    img.toLowerCase().includes('stiker')
  ) || '';

  const stickers = project.stickerItems || [];

  // Generate cute, creative titles for the 19 die-cut stickers to impress the recruiter
  const stickerTitles = [
    "Si JALU Character", "Cheerful Expression", "Flora Ornament Sticker", "Nusantara Culture Icon", 
    "Happiness Badge", "Creativity Symbol", "Inspirational Typography", "Mocca Friends Colleagues", 
    "Warm Greetings", "Lucky Star", "Adventure Cloud", "Passion for Learning", 
    "Sustainability Icon", "Harmony Message", "Traditional Guide Arrow", "Friendly Face", 
    "Earth Protector", "Ethnic Strokes", "Spectacular Outro"
  ];

  const accentColor = project.colorAccent || '#E07A5F';

  return (
    <div 
      className="flex-grow p-6 md:p-8 space-y-12 overflow-y-auto bg-brand-cream/80 dark:bg-zinc-950/80 text-brand-brown dark:text-zinc-100 scroll-smooth pb-16"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* Playful & Editorial Header Section */}
      <div 
        className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[220px] shadow-xl"
        style={{ 
          background: `linear-gradient(135deg, ${accentColor}, #B85A42)` 
        }}
      >
        <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display select-none pointer-events-none">
          MERCH
        </div>
        <div className="space-y-3 relative z-10 text-left">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-[#FFEFA6]/90 font-bold block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit">
            ✦ {project.role}
          </span>
          <h4 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight leading-tight text-white drop-shadow-sm">
            {project.title}
          </h4>
          <p className="text-white/80 text-xs md:text-sm font-sans max-w-xl leading-relaxed">
            Exploration of creative branding through precision die-cut stickers and contemporary art-style postcards.
          </p>
        </div>
      </div>

      {/* SEKSI 1: PREMIUM POSTCARD COUPLING */}
      <div className="space-y-4 text-left">
        <div className="space-y-1 border-b border-brand-brown/10 pb-3 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#E07A5F]/15 text-[#E07A5F] border border-[#E07A5F]/20"
            >
              SECTION 01 &middot; POSTCARD DOCUMENTATION
            </span>
            <h5 className="font-display font-bold text-lg text-brand-brown tracking-tight mt-1">
              Premium Postcard Coupling Showcase
            </h5>
          </div>
          <p className="text-xs text-brand-brown/60">
            Hover / Tap for realistic 3D effects
          </p>
        </div>

        {/* Postcards layout (2 columns) with dynamic hover-lift and rotation */}
        {postcards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {postcards.map((postImg, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-zinc-900 rounded-3xl p-5 border border-brand-brown/10 dark:border-zinc-800 shadow-lg hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl transition-all duration-300 ease-out cursor-zoom-in group flex flex-col justify-between"
                onClick={() => setZoomImage(resolveStickerImage(postImg))}
              >
                <div className="aspect-[4/3] bg-gradient-to-tr from-[#FFF9F6] to-[#FAF5F0] dark:from-zinc-950 dark:to-zinc-900 rounded-2xl overflow-hidden flex items-center justify-center p-4 relative shadow-inner">
                  <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolveStickerImage(postImg)} 
                    alt={`Maket Postcard ${idx + 2}`} 
                    className="max-h-full max-w-full object-contain rounded-lg drop-shadow-md group-hover:scale-[1.04] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-[#E07A5F] text-white text-[8px] font-mono tracking-widest uppercase font-bold py-1 px-2.5 rounded-full shadow-sm">
                    POSTCARD {idx === 0 ? "FRONT PREVIEW" : "PRODUCT PERSPECTIVE"}
                  </div>
                </div>

                <div className="mt-4 text-left space-y-1">
                  <span className="font-mono text-[8.5px] text-[#E07A5F] font-black tracking-widest block uppercase">
                    INTEGRATED MOCKUP PRODUCT {idx + 1}
                  </span>
                  <span className="font-sans text-sm font-bold text-brand-brown dark:text-zinc-100 block">
                    {idx === 0 ? "Independent Cultural Postcard" : "Back Layout Detail & Postmark"}
                  </span>
                  <p className="font-sans text-xs text-brand-brown/75 dark:text-zinc-300 leading-relaxed font-normal">
                    {idx === 0 
                      ? "Highlighting warm terracotta tones with friendly, iconic Sundanese cultural illustrations for international collectors." 
                      : "The reverse side provides a spacious handwritten greeting area, paired with classic ethnic border accents."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Narrative context */}
        <p className="text-xs md:text-sm text-[#5C4A3C] dark:text-zinc-300 leading-relaxed bg-white/40 dark:bg-zinc-900/40 p-4 rounded-2xl border border-brand-brown/5 dark:border-zinc-800">
          {project.description}
        </p>
      </div>

      {/* SEKSI 2: AESTHETIC VERTICAL SCROLL STICKER BOX */}
      <div className="space-y-4 text-left">
        <div className="space-y-1 border-b border-brand-brown/10 pb-3 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#E07A5F]/15 text-[#E07A5F] border border-[#E07A5F]/20"
            >
              SECTION 02 &middot; COMPLETE DIE-CUT COLLECTION
            </span>
            <h5 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 tracking-tight mt-1">
              Individual Die-Cut Sticker Design Collection
            </h5>
          </div>
          <p className="text-xs text-brand-brown/65 dark:text-zinc-400">
            Use scroll within the sticker box below &amp; touch to zoom
          </p>
        </div>

        {/* Vertical Scrollbox - 4 Columns grid max-h-500px */}
        {stickers.length > 0 && (
          <div className="bg-[#FAF5F0] dark:bg-zinc-950 rounded-3xl p-6 border border-brand-brown/15 dark:border-zinc-800 shadow-inner">
            <div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[520px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[#E07A5F]/35"
              style={{ scrollbarWidth: 'thin' }}
            >
              {stickers.map((stickerPath, idx) => {
                const resolvedSticker = resolveStickerImage(stickerPath);
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.1, y: -4 }}
                    transition={{ type: "spring", stiffness: 350, damping: 20 }}
                    onClick={() => setZoomImage(resolvedSticker)}
                    className="bg-gradient-to-tr from-white dark:from-zinc-900 to-[#FAF6F2] dark:to-zinc-900/50 hover:bg-white dark:hover:bg-zinc-800 rounded-2xl p-3 border border-[#E07A5F]/15 hover:border-[#E07A5F]/40 dark:border-zinc-800 shadow-sm hover:shadow-md cursor-zoom-in flex flex-col justify-between space-y-3 relative group"
                    style={{ backgroundColor: 'rgba(224, 122, 95, 0.04)' }}
                  >
                    {/* Frame */}
                    <div className="aspect-square flex items-center justify-center p-3.5 bg-white/60 dark:bg-zinc-950/80 rounded-xl border border-brand-brown/5 dark:border-zinc-800 shadow-inner group-hover:scale-95 transition-transform duration-300">
                      <img loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} src={resolvedSticker} 
                        alt={stickerTitles[idx] || `Stiker ${idx + 1}`} 
                        className="max-h-full max-w-full object-contain filter drop-shadow-md group-hover:drop-shadow-lg"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Badge count info inside card */}
                    <div className="text-center">
                      <span className="font-mono text-[8px] text-[#E07A5F] font-black tracking-widest uppercase block mb-0.5">
                        ITEM #{idx + 1}
                      </span>
                      <span className="font-sans text-[10px] font-bold text-brand-brown dark:text-zinc-200 block truncate">
                        {stickerTitles[idx] || `Die-Cut Sticker ${idx + 1}`}
                      </span>
                    </div>

                    {/* Tiny hover magnification hint */}
                    <div className="absolute top-2 right-2 bg-white/90 text-[#E07A5F] p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-2.5 h-2.5" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* METRICS & BRANDING IMPACT */}
      <div className="bg-brand-cream-dark/30 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-[#E07A5F]" />
            <span>Aesthetic Quality &amp; Production</span>
          </h6>
          <div className="bg-white/70 dark:bg-zinc-900 border border-[#E07A5F]/15 dark:border-zinc-800 rounded-2xl p-4 flex gap-3.5 shadow-sm">
            <span className="text-2xl pt-0.5">📦</span>
            <div className="space-y-1">
              <span className="font-sans font-bold text-[10px] text-[#E07A5F] uppercase tracking-widest block">
                Retail-Ready Physical Implementation
              </span>
              <p className="font-sans text-xs text-brand-brown/90 dark:text-zinc-300 leading-relaxed font-semibold">
                {project.impact}. Utilizing premium quality matte lamination to ensure scratch resistance and waterproof durability.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h6 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5">
            <Layout className="w-3.5 h-3.5 text-[#E07A5F]" />
            <span>Design Construction Specifications</span>
          </h6>
          <ul className="space-y-1.5">
            {[
              "Designing cutting lines (outlines) with a high-precision tolerance of ±1.5mm to prevent industrial die-cutter offset errors.",
              "Utilizing optimized RGB-to-pure-CMYK color conversion with stellar pigment endurance on premium stock materials.",
              "Vibrant, resolution-independent vector art styles that marry Gen-Z visuals with sustainable local souvenir utilities."
            ].map((bullet, idx) => (
              <li key={idx} className="flex gap-2 text-xs text-brand-brown/85 dark:text-zinc-350 leading-relaxed">
                <span className="text-[#E07A5F] mt-1 font-bold select-none text-[9px]">✔</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
