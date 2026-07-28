/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Menu, X, Compass, Layers, User, Briefcase, Mail, Linkedin, Instagram, MessageCircle, ChevronDown, Sparkles, Play, BookOpen, ExternalLink, Award, Check, GraduationCap, ChevronLeft, ChevronRight, Map, FileText, Download, Sun, Moon, Globe, Medal } from 'lucide-react';
import { ALL_PROJECTS, Project, personalInfo, visualJourneyData, type JourneyItem, experiences, education, visualCertificates, textCertificates } from './data';

const IketSundaDetail = lazy(() => import('./components/IketSundaDetail').then(module => ({ default: module.IketSundaDetail })));
const AntabogaDetail = lazy(() => import('./components/AntabogaDetail').then(module => ({ default: module.AntabogaDetail })));
const PosterCollectionDetail = lazy(() => import('./components/PosterCollectionDetail').then(module => ({ default: module.PosterCollectionDetail })));
const StickerPackDetail = lazy(() => import('./components/StickerPackDetail').then(module => ({ default: module.StickerPackDetail })));
import saniyAvatar1 from './assets/images/Foto Saniy-01.png';
import saniyAvatar2 from './assets/images/Foto Saniy-02.png';
import flowchartImg from './assets/images/Flowchart Deris-01.png';
import iconImg from './assets/images/ICON-01.png';
import derisImg from './assets/images/Deris.jpg';
import logoDerisPutih from './assets/images/Logo Deris Putih.png';
import wireframeImg from './assets/images/wireframe-01.png';

// Wolbachia Campaign images
import wolbachiaBanner1 from './assets/images/banner-1.jpg';
import wolbachiaBanner2 from './assets/images/banner-02.jpg';
import wolbachiaInfo1 from './assets/images/Infografis-01.jpg';
import wolbachiaInfo2 from './assets/images/Infografis-02.jpg';

// Instagram Feed images
import woliFeed1 from './assets/images/FEED-01.jpg';
import woliFeed2 from './assets/images/FEED-02.jpg';
import woliFeed3 from './assets/images/FEED-03.jpg';
import woliFeed4 from './assets/images/FEED-04.jpg';
import woliFeed5 from './assets/images/FEED-05.jpg';
import woliFeed6 from './assets/images/FEED-06.jpg';
import woliFeed7 from './assets/images/FEED-07.jpg';
import woliFeed8 from './assets/images/FEED_Artboard 8.jpg';
import woliFeed9 from './assets/images/FEED_Artboard 9.jpg';
import woliFeed10 from './assets/images/FEED_Artboard 10.jpg';
import woliFeed11 from './assets/images/FEED-11.jpg';
import woliFeed12 from './assets/images/FEED-12.jpg';

// Print Campaign Leaflet images
import wolbachiaLeaflet1 from './assets/images/Leafletdesign-01.jpg';
import wolbachiaLeaflet2 from './assets/images/Leafletdesign-02.jpg';
import wolbachiaBrosur1 from './assets/images/brosur1.jpg';
import wolbachiaBrosur2 from './assets/images/brosur2.jpg';

// Merchant Deployment images
import merchantKeychain from './assets/images/Gantungan kunci mockup-02.png';
import merchantMug from './assets/images/Mug.jpg';
import merchantTotebag from './assets/images/Totebag Mockup.jpg';
import merchantSticker from './assets/images/Stiker-01.png';

// Campaign Posters
import campaignPoster1 from './assets/images/Poster-01.jpg';
import campaignPoster2 from './assets/images/Poster-02.jpg';

// Mascot image
import wolbachiaMascot from './assets/images/MaskotWoli.png';

// Bandung Kawasaki assets
import jaluLogo from './assets/images/Desain Jalu.png';
import img8160 from './assets/images/IMG_8160.png';
import img8190 from './assets/images/IMG_8190.png';
import img8194 from './assets/images/IMG_8194.png';
import img8195 from './assets/images/IMG_8195.png';
import img8196 from './assets/images/IMG_8196.png';
import img8197 from './assets/images/IMG_8197.png';
import img8202 from './assets/images/IMG_8202.png';
import img8203 from './assets/images/IMG_8203.png';
import img8209 from './assets/images/IMG_8209.png';
import img8210 from './assets/images/IMG_8210.png';
import img8211 from './assets/images/IMG_8211.png';
import img8212 from './assets/images/IMG_8212.png';
import img8213 from './assets/images/IMG_8213.png';
import img8214 from './assets/images/IMG_8214.png';
import img8215 from './assets/images/IMG_8215.png';
import imgSep01 from './assets/images/IMG_20240907_060933.jpg';
import imgSep02 from './assets/images/IMG_20240907_060950.jpg';
import pdfThumbnail from './assets/images/Thumbnail_PDF.png';
import tumblerImg from './assets/images/New Tumbler Si JALUu.jpg';


// Notebook Merch assets
import merch111 from './assets/images/111.png';
import merch333 from './assets/images/333.png';
import merchBuku1Belakang from '../Buku1_Belakang.png';
import merchBuku1Depan from '../Buku1_Depan.jpg';
import merchBuku2Belakang from '../Buku2_Belakang.png';
import merchBuku2Depan from './assets/images/Buku2_Depan.png';
import merchNotebookRing from '../Notebook_ring.jpg';

const getDriveId = (url: string | null | undefined): string | null => {
  if (!url) return null;
  const regExp = /\/file\/d\/([a-zA-Z0-9_-]+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
};

const resolveFeedImage = (pathStr: string): string => {
  if (pathStr.includes('FEED-01.jpg')) return woliFeed1;
  if (pathStr.includes('FEED-02.jpg')) return woliFeed2;
  if (pathStr.includes('FEED-03.jpg')) return woliFeed3;
  if (pathStr.includes('FEED-04.jpg')) return woliFeed4;
  if (pathStr.includes('FEED-05.jpg')) return woliFeed5;
  if (pathStr.includes('FEED-06.jpg')) return woliFeed6;
  if (pathStr.includes('FEED-07.jpg')) return woliFeed7;
  if (pathStr.includes('FEED_Artboard 8.jpg')) return woliFeed8;
  if (pathStr.includes('FEED_Artboard 9.jpg')) return woliFeed9;
  if (pathStr.includes('FEED_Artboard 10.jpg')) return woliFeed10;
  if (pathStr.includes('FEED-11.jpg')) return woliFeed11;
  if (pathStr.includes('FEED-12.jpg')) return woliFeed12;
  return pathStr;
};

const resolvePrintImage = (pathStr: string): string => {
  if (pathStr.includes('Leafletdesign-01.jpg')) return wolbachiaLeaflet1;
  if (pathStr.includes('Leafletdesign-02.jpg')) return wolbachiaLeaflet2;
  if (pathStr.includes('brosur1.jpg')) return wolbachiaBrosur1;
  if (pathStr.includes('brosur2.jpg')) return wolbachiaBrosur2;
  return pathStr;
};

const resolveMerchantImage = (pathStr: string): string => {
  if (pathStr.includes('Gantungan kunci') || pathStr.includes('mockup-02') || pathStr.includes('keychain')) return merchantKeychain;
  if (pathStr.includes('Mug') || pathStr.includes('mug')) return merchantMug;
  if (pathStr.includes('Totebag') || pathStr.includes('totebag')) return merchantTotebag;
  if (pathStr.includes('Stiker') || pathStr.includes('stiker')) return merchantSticker;
  return pathStr;
};

const resolveLogoImage = (pathStr: string | undefined): string => {
  if (!pathStr) return '';
  if (pathStr.includes('MaskotWoli.png') || pathStr.includes('wolbachia-maskot.png')) return wolbachiaMascot;
  if (pathStr.includes('Desain Jalu.png') || pathStr.includes('Desain Jalu') || pathStr.includes('Jalu')) return jaluLogo;
  if (pathStr.includes('Logo Cikapundung') || pathStr.includes('images/')) {
    return resolveStickerImage(pathStr);
  }
  return pathStr;
};

const resolveBookPreview = (pathStr: string | undefined): string => {
  if (!pathStr) return '';
  if (pathStr.includes('kiwari-book-cover') || pathStr.includes('book-cover') || pathStr.includes('IMG_8160')) return img8160;
  return pathStr;
};

// Eager-load semua gambar aset (diperlukan untuk resolveStickerImage yang sync)
// Cache via Map agar lookup lebih cepat dari O(n) object key scan
const stickerImages = import.meta.glob<{ default: string }>('./assets/images/**/*', { eager: true });

// Pre-index gambar by filename untuk lookup O(1) — menghindari scan O(n) setiap render
const imageIndex = new globalThis.Map<string, string>();
for (const [key, mod] of Object.entries(stickerImages)) {
  const filename = key.split('/').pop() || '';
  if (filename && !imageIndex.has(filename)) {
    imageIndex.set(filename, mod.default);
  }
  // Juga index by lowercase filename untuk case-insensitive lookup
  const filenameLower = filename.toLowerCase();
  if (filenameLower && !imageIndex.has(filenameLower)) {
    imageIndex.set(filenameLower, mod.default);
  }
}

const resolveStickerImage = (pathStr: string): string => {
  if (!pathStr) return '';
  
  // Extract filename only
  const filename = pathStr.split('/').pop() || '';
  if (!filename) return pathStr;
  
  // O(1) lookup via pre-built index (jauh lebih cepat dari Object.keys() scan)
  const direct = imageIndex.get(filename);
  if (direct) return direct;
  
  // Case-insensitive fallback
  const lower = filename.toLowerCase();
  const lowerMatch = imageIndex.get(lower);
  if (lowerMatch) return lowerMatch;
  
  // Extension-insensitive fallback (e.g. .jpg vs .jpeg)
  const dotIndex = filename.lastIndexOf('.');
  const baseName = dotIndex !== -1 ? filename.substring(0, dotIndex).toLowerCase() : filename.toLowerCase();
  for (const [key, val] of imageIndex.entries()) {
    const kDot = key.lastIndexOf('.');
    const kBase = kDot !== -1 ? key.substring(0, kDot).toLowerCase() : key.toLowerCase();
    if (kBase === baseName) return val;
  }
  
  return pathStr;
};

const resolvePosterImage = (pathStr: string): string => {
  if (pathStr.includes('Poster-01.jpg')) return campaignPoster1;
  if (pathStr.includes('Poster-02.jpg')) return campaignPoster2;
  return pathStr;
};

const resolveFeaturedProduct = (pathStr: string | undefined): string => {
  if (!pathStr) return '';
  if (pathStr.includes('New Tumbler')) return tumblerImg;
  return resolveStickerImage(pathStr);
};

const resolveNotebookImage = (pathStr: string): string => {
  if (!pathStr) return '';
  
  // Match by filename only (case-insensitive, ignore full path)
  const filename = pathStr.split('/').pop() || '';
  
  if (filename === '111.png') return merch111;
  if (filename === '333.png') return merch333;
  if (filename === 'Buku1_Belakang.png') return merchBuku1Belakang;
  if (filename === 'Buku1_Depan.jpg') return merchBuku1Depan;
  if (filename === 'Buku2_Belakang.png') return merchBuku2Belakang;
  if (filename === 'Buku2_Depan.png') return merchBuku2Depan;
  if (filename === 'Notebook_ring.jpg') return merchNotebookRing;
  
  return pathStr;
};


// =====================================================
// Custom useInView hook: lazy-render konten berat
// Hanya render/mount konten saat elemen masuk ke viewport
// Mencegah browser layout/paint konten yang belum terlihat
// =====================================================
function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setIsInView(true); // Fallback: selalu render jika IO tidak support
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect(); // Hanya perlu trigger sekali
      }
    }, { threshold: 0.05, rootMargin: '100px', ...options });

    const current = ref.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); observer.disconnect(); };
  }, []);

  return { ref, isInView };
}

// high-performance decimal count up utility component
function DecimalCountUp({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        const startTime = performance.now();
        const anim = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Easing out quadratic
          const easeProgress = progress * (2 - progress);
          setCount(parseFloat((easeProgress * value).toFixed(2)));
          if (progress < 1) {
            requestAnimationFrame(anim);
          } else {
            setCount(value);
          }
        };
        requestAnimationFrame(anim);
      }
    }, { threshold: 0.1 });

    const currentEl = elementRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }
    return () => {
      if (currentEl) {
        observer.unobserve(currentEl);
      }
      observer.disconnect();
    };
  }, [value, duration, hasAnimated]);

  return <span ref={elementRef} className="font-numeric">{count.toFixed(2)}</span>;
}

// premium Custom Cursor tracker that gracefully hides on touch displays
function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on mobile / touch systems
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.classList.contains('cursor-pointer') || 
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Target Dot */}
      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-brand-gold rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out"
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
      {/* Outer Halo ring */}
      <div 
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 mix-blend-difference border transition-all duration-350 ease-out ${
          isHovered 
            ? 'w-14 h-14 bg-white/30 border-transparent scale-100' 
            : 'w-7 h-7 bg-transparent border-brand-gold/45 scale-100'
        }`}
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
    </>
  );
}

function InteractiveLeaflet({ printCampaigns, setZoomImage }: { printCampaigns: string[]; setZoomImage: (img: string | null) => void }) {
  const [activeSide, setActiveSide] = useState<'front' | 'inside'>('front');

  const frontImg = resolvePrintImage(printCampaigns[0] || '');
  const insideImg = resolvePrintImage(printCampaigns[1] || '');

  return (
    <div className="space-y-5 text-left pt-2 pb-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
        <div className="space-y-1">
          <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] font-extrabold flex items-center gap-2">
            <span>✦</span>
            <span>Offline Print Media</span>
          </h5>
          <h4 className="font-display font-bold text-lg text-brand-brown leading-tight">
            Interactive Leaflet Design
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSide('front')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase transition-all duration-300 cursor-pointer ${
              activeSide === 'front'
                ? 'bg-[#3574BB] text-white shadow-sm'
                : 'bg-brand-cream-dark/50 text-[#5C4A3C] border border-brand-brown/10 hover:bg-brand-cream-dark hover:text-brand-brown'
            }`}
          >
            Front / Outer View
          </button>
          <button
            onClick={() => setActiveSide('inside')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase transition-all duration-300 cursor-pointer ${
              activeSide === 'inside'
                ? 'bg-[#3574BB] text-white shadow-sm'
                : 'bg-brand-cream-dark/50 text-[#5C4A3C] border border-brand-brown/10 hover:bg-brand-cream-dark hover:text-brand-brown'
            }`}
          >
            Inside / Interior View
          </button>
        </div>
      </div>

      {/* Brochure Container */}
      <div className="bg-brand-cream-dark/20 border border-brand-brown/15 p-4 md:p-6 rounded-3xl shadow-sm space-y-4">
        {/* Dynamic Presentation Window */}
        <div className="relative bg-white rounded-2xl border border-brand-brown/10 shadow-sm overflow-hidden aspect-[16/10] flex items-center justify-center group">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSide}
              initial={{ opacity: 0, x: activeSide === 'front' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeSide === 'front' ? 20 : -20 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="absolute inset-0 p-4 bg-[#FAFAFA]"
            >
              <div className="w-full h-full relative rounded-xl overflow-hidden shadow-inner border border-gray-100 flex items-center justify-center">
                <img loading="lazy" decoding="async" src={activeSide === 'front' ? frontImg : insideImg}
                  alt={activeSide === 'front' ? "Cover & Outer Folds" : "Internal Detailed Content & Guide"}
                  className="w-full h-full object-contain transition-transform duration-700 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Immersive Overlay info */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-mono font-bold text-white tracking-wider">
                  {activeSide === 'front' ? "Front Side (3-Panel Outer)" : "Inside Side (3-Panel Inner)"}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Quick Zoom Trigger Hover */}
          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center backdrop-blur-[1px] z-10 pointer-events-none">
            <button
              onClick={() => setZoomImage(activeSide === 'front' ? frontImg : insideImg)}
              className="bg-brand-cream text-brand-brown font-mono font-bold text-xs py-3 px-6 rounded-full shadow-lg pointer-events-auto hover:bg-[#3574BB] hover:text-white transition-all transform translate-y-3 group-hover:translate-y-0 duration-300 cursor-pointer"
            >
              🔍 Inspect Print Brochure
            </button>
          </div>
        </div>

        {/* Informative Annotations under the view */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-2">
          <div 
            onClick={() => setActiveSide('front')}
            className={`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
              activeSide === 'front'
                ? 'bg-white border-[#3574BB]/30 shadow-md scale-[1.01]'
                : 'bg-white/40 border-transparent hover:bg-white/70'
            }`}
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#3574BB] font-bold block mb-1">
              {activeSide === 'front' ? "👉 Active Side" : "Front Side"} &middot; Cover &amp; Outer Fold
            </span>
            <p className="text-[#5C4A3C]/90 leading-relaxed text-[11px]">
              Features the "Get to know Wolbachia" cover title, a warm greeting message, and primary healthcare info center contacts. Serves as the first visual anchor with a clean color palette.
            </p>
          </div>

          <div 
            onClick={() => setActiveSide('inside')}
            className={`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
              activeSide === 'inside'
                ? 'bg-white border-[#3574BB]/30 shadow-md scale-[1.01]'
                : 'bg-white/40 border-transparent hover:bg-white/70'
            }`}
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#3574BB] font-bold block mb-1">
              {activeSide === 'inside' ? "👉 Active Side" : "Inside Side"} &middot; Detailed Infographics &amp; Flow
            </span>
            <p className="text-[#5C4A3C]/90 leading-relaxed text-[11px]">
              Comprehensive core content containing informational transfer diagrams of mosquito releases, dengue fever (DHF) virus elimination process, and interactive FAQ sections for the public.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InteractiveMerchantSlider({ merchantDeployments, setZoomImage }: { merchantDeployments: string[]; setZoomImage: (img: string | null) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? merchantDeployments.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === merchantDeployments.length - 1 ? 0 : prev + 1));
  };

  const currentImg = resolveMerchantImage(merchantDeployments[currentIndex] || '');

  // Elegant English captions based on index or filename matching
  const getAssetDetails = (pathStr: string) => {
    if (pathStr.includes('Gantungan kunci')) {
      return {
        title: "Official Educational Keychain",
        description: "Special mascot-themed 'Woli' merchandise distributed to citizens during socialization events, designed to sustain daily campaign awareness."
      };
    }
    if (pathStr.includes('Mug')) {
      return {
        title: "Official Ceramic Mug Souvenir",
        description: "Static visual educational material placed on public service desks and community homes, showing child-friendly info about Dengue prevention."
      };
    }
    if (pathStr.includes('Totebag')) {
      return {
        title: "Environment-Themed Totebag",
        description: "An eco-friendly multi-purpose fabric bag, actively used by health volunteers during door-to-door neighborhood educational visits."
      };
    }
    if (pathStr.includes('Stiker')) {
      return {
        title: "Educational Family Decal",
        description: "Waterproof vinyl stickers affixed to household entryways and public venues as a self-guided reference for recognizing Wolbachia technology."
      };
    }
    return {
      title: "Physical Campaign Booth Documentation",
      description: "Real-world campaign application in local merchants and educational booths to maximize community engagement and acceptance."
    };
  };

  const details = getAssetDetails(merchantDeployments[currentIndex] || '');

  return (
    <div className="space-y-5 text-left pt-2 pb-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
        <div className="space-y-1">
          <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] font-extrabold flex items-center gap-2">
            <span>✦</span>
            <span>Booth Implementation &amp; Product Design</span>
          </h5>
          <h4 className="font-display font-bold text-lg text-brand-brown leading-tight">
            Field Application — Merchant &amp; Booth Deployment
          </h4>
        </div>
        
        {/* Navigation Info */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-[#5C4A3C]/70">
            Slide <strong className="text-brand-brown font-bold">{currentIndex + 1}</strong> of {merchantDeployments.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={prevSlide}
              className="p-1.5 rounded-full bg-brand-cream-dark/40 hover:bg-[#3574BB] hover:text-white border border-brand-brown/10 text-brand-brown transition-all duration-200 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="p-1.5 rounded-full bg-brand-cream-dark/40 hover:bg-[#3574BB] hover:text-white border border-brand-brown/10 text-brand-brown transition-all duration-200 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Slider card */}
      <div className="bg-brand-cream-dark/20 border border-brand-brown/15 p-4 md:p-6 rounded-3xl shadow-sm space-y-5">
        
        <div className="relative bg-white rounded-2xl border border-brand-brown/10 shadow-sm overflow-hidden aspect-[16/10] flex items-center justify-center group select-none">
          
          {/* Main Visual Frame with AnimatePresence */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute inset-0 p-4 bg-[#FAFAFA]"
            >
              <div className="w-full h-full relative rounded-xl overflow-hidden shadow-inner border border-gray-100 flex items-center justify-center bg-white">
                <img loading="lazy" decoding="async" src={currentImg}
                  alt={details.title}
                  className="w-full h-full object-contain transition-transform duration-700 hover:scale-[1.04]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Category Badge */}
                <span className="absolute top-3 left-3 bg-brand-brown/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-mono font-bold text-white tracking-wider">
                  OFFICIAL MERCHANDISE
                </span>

                {/* Floating Slide Count overlay */}
                <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold text-white/95">
                  {currentIndex + 1} / {merchantDeployments.length}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Overlay Hover details */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center backdrop-blur-[1.5px] z-20 pointer-events-none">
            <button
              onClick={() => setZoomImage(currentImg)}
              className="bg-brand-cream text-brand-brown font-mono font-bold text-xs py-3 px-6 rounded-full shadow-lg pointer-events-auto hover:bg-[#3574BB] hover:text-white transition-all transform translate-y-3 group-hover:translate-y-0 duration-300 cursor-pointer"
            >
              🔍 Zoom Field Documentation
            </button>
          </div>

          {/* Left Arrow inside frame */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-brand-brown shadow-md hover:scale-110 active:scale-95 transition-all duration-200 z-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow inside frame */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-brand-brown shadow-md hover:scale-110 active:scale-95 transition-all duration-200 z-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Caption & Metadata panel under Slider */}
        <div className="bg-white/85 rounded-2xl border border-brand-brown/10 p-4 text-left space-y-1.5 shadow-sm transition-all duration-300 hover:shadow">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3574BB]" />
            <h5 className="font-sans font-extrabold text-sm text-brand-brown tracking-tight">
              {details.title}
            </h5>
          </div>
          <p className="text-[#5C4A3C]/95 text-xs md:text-[13px] leading-relaxed">
            {details.description}
          </p>
        </div>

        {/* Multi-item thumbnail bar */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {merchantDeployments.map((item, idx) => {
            const resolvedThumb = resolveMerchantImage(item);
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-14 h-14 rounded-lg overflow-hidden border transition-all duration-300 cursor-pointer shrink-0 ${
                  currentIndex === idx
                    ? 'border-[#3574BB] ring-2 ring-[#3574BB]/20 scale-105 shadow-sm'
                    : 'border-brand-brown/20 opacity-60 hover:opacity-100'
                }`}
              >
                <img loading="lazy" decoding="async" src={resolvedThumb} 
                  alt={`Thumbnail ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            );
          })}
        </div>

        {/* Global Summary Footprint under Slider */}
        <div className="text-center pt-2 border-t border-brand-brown/10">
          <p className="font-sans text-[11px] text-[#5C4A3C]/80 italic max-w-xl mx-auto leading-relaxed">
            "Real-world campaign deployment across local merchants and educational booths to maximize community engagement."
          </p>
        </div>

      </div>
    </div>
  );
}

function InteractivePostersShowcase({ campaignPosters, setZoomImage }: { campaignPosters: string[]; setZoomImage: (img: string | null) => void }) {
  const getPosterDetails = (pathStr: string, index: number) => {
    if (pathStr.includes('Poster-01.jpg') || index === 0) {
      return {
        title: "Dengue Fever & Wolbachia Correlation Poster",
        subtitle: "PRIMARY EDUCATION",
        meta: "A2 Print Size",
        description: "Explaining the mechanism of how Wolbachia bacteria inside the Aedes aegypti mosquito body stunts Dengue virus replication, presenting scientific facts through friendly graphics."
      };
    }
    return {
      title: "Social Collaboration & Release Schedule Poster",
      subtitle: "CITIZEN SOCIALIZATION",
      meta: "A2 Print Size",
      description: "Contains a map of release locations, inspection guidelines for citizen breeding buckets, and invitations for health volunteers to support the program success at community levels."
    };
  };

  return (
    <div className="space-y-5 text-left pt-2 pb-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
        <div className="space-y-1">
          <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] font-extrabold flex items-center gap-2">
            <span>✦</span>
            <span>Outdoor Educational Media</span>
          </h5>
          <h4 className="font-display font-bold text-lg text-[#5C4A3C] leading-tight">
            Educational Media — Campaign Poster Gallery
          </h4>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#3574BB] bg-[#3574BB]/10 px-3 py-1 rounded-full font-bold">
          🖼️ Physical Gallery Collection
        </span>
      </div>

      <p className="text-xs text-[#5C4A3C]/80 leading-relaxed max-w-2xl">
        A collection of offline dynamic publication posters distributed across Community Halls, Public Health Centers, and local schools. Designed with a strong visual hierarchy to capture attention from afar and spark positive discussions.
      </p>

      {/* Frame Mockup Grid Showcase */}
      <div className={`grid gap-6 md:gap-8 pt-2 ${campaignPosters.length === 1 ? 'grid-cols-1 max-w-lg md:max-w-xl mx-auto w-full' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {campaignPosters.map((posterPath, idx) => {
          const resolvedImg = resolvePosterImage(posterPath);
          const details = getPosterDetails(posterPath, idx);

          return (
            <div 
              key={idx}
              className="group flex flex-col space-y-4 bg-brand-cream-dark/15 border border-brand-brown/10 p-4 md:p-5 rounded-3xl transition-all duration-300 hover:shadow-md w-full"
            >
              {/* Artistic Minimalist Frame (Pigura) */}
              <div className="relative bg-white border-[6px] md:border-[8px] border-[#eae4dd] shadow-lg rounded-xl overflow-hidden aspect-[3/4] flex items-center justify-center transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-[#e3dbc2]">
                {/* Contrast inner mat border */}
                <div className="absolute inset-0 border-2 border-brand-brown/5 pointer-events-none z-10" />
                
                {/* Poster Content Panel */}
                <div className="w-full h-full relative bg-[#FAF9F6] flex items-center justify-center p-1">
                  <img loading="lazy" decoding="async" src={resolvedImg}
                    alt={details.title}
                    className="w-full h-full object-contain filter saturate-[0.98] transition-all duration-500 group-hover:scale-[1.03] group-hover:saturate-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Glass Reflex Design Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 opacity-80 pointer-events-none" />
                </div>

                {/* Lightbox Trigger Icon Action Panel */}
                <div 
                  onClick={() => setZoomImage(resolvedImg)}
                  className="absolute inset-x-0 inset-y-0 bg-[#3574BB]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer backdrop-blur-[2px] z-20"
                >
                  <div className="w-12 h-12 rounded-full bg-white text-[#3574BB] flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-xl font-bold">🔍</span>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    Zoom Poster
                  </span>
                </div>

                {/* Floating Meta Tag */}
                <span className="absolute top-3 right-3 z-10 bg-black/70 backdrop-blur-sm px-2 py-0.5 rounded text-[8px] font-mono text-white tracking-widest uppercase">
                  {details.meta}
                </span>
              </div>

              {/* Informative description block underneath */}
              <div className="space-y-1.5 px-1 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] font-black tracking-widest text-[#3574BB] uppercase bg-white px-2 py-0.5 rounded border border-[#3574BB]/15">
                    {details.subtitle}
                  </span>
                  <span className="font-mono text-[9px] text-[#A69B8F] font-semibold">
                    High Resolution (PDF)
                  </span>
                </div>
                <h5 className="font-display font-extrabold text-sm text-brand-brown leading-snug group-hover:text-[#3574BB] transition-colors duration-200">
                  {details.title}
                </h5>
                <p className="text-[#5C4A3C]/90 text-xs leading-relaxed">
                  {details.description}
                </p>
                <button
                  onClick={() => setZoomImage(resolvedImg)}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#3574BB] hover:text-[#1e436d] pt-1 transition-colors group/btn cursor-pointer"
                >
                  <span>View Full Detail</span>
                  <span className="transform group-hover/btn:translate-x-1 transition-transform duration-150">&rarr;</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}

// =====================================================
// WolbachiaFeaturedVisuals: Komponen lazy-mount
// Panel visual kanan di Featured Case Studies 
// (12 feed + brosur + 2 leaflet = 15 gambar)
// Hanya di-render saat masuk viewport untuk mencegah lag
// =====================================================
interface WolbachiaVisualsProps {
  wolbachiaBrosur1: string;
  wolbachiaMascot: string;
  wolbachiaLeaflet1: string;
  wolbachiaLeaflet2: string;
  feedImages: string[];
  setActiveVideoUrl: (url: string | null) => void;
  setZoomImage: (img: string | null) => void;
}

function WolbachiaFeaturedVisuals({
  wolbachiaBrosur1,
  wolbachiaMascot,
  wolbachiaLeaflet1,
  wolbachiaLeaflet2,
  feedImages,
  setActiveVideoUrl,
  setZoomImage,
}: WolbachiaVisualsProps) {
  const { ref, isInView } = useInView({ rootMargin: '150px', threshold: 0.01 });

  return (
    <div ref={ref} className="lg:col-span-6 flex items-center justify-center relative py-6">
      {!isInView ? (
        // Skeleton placeholder: jaga layout height, animasi shimmer
        <div className="w-full bg-[#D8F0F7]/60 rounded-[2rem] border border-[#9DDBF2]/50 p-5 grid grid-cols-2 gap-4 animate-pulse" aria-hidden="true">
          {/* Skeleton panel 1: video */}
          <div className="col-span-2 aspect-[16/9] rounded-2xl bg-[#AEE1F5]/40" />
          {/* Skeleton panel 2: feed grid */}
          <div className="aspect-square rounded-xl bg-[#AEE1F5]/40" />
          {/* Skeleton panel 3: leaflet */}
          <div className="aspect-square rounded-xl bg-[#AEE1F5]/40" />
        </div>
      ) : (
        // Konten asli — hanya di-mount saat visible
        <>
          {/* Floating mascot character */}
          <div className="absolute top-2 right-4 bg-white border-2 border-brand-brown rounded-full px-3 py-1.5 text-xs font-mono font-bold text-brand-brown text-center shadow-md animate-bob hover:scale-110 hover:rotate-6 transition-all duration-300 z-20 flex items-center gap-2 select-none cursor-help">
            <img loading="lazy" decoding="async" src={wolbachiaMascot}
              alt="Woli Mascot"
              className="w-6 h-6 object-contain rounded-full shrink-0"
              referrerPolicy="no-referrer"
            />
            <span>Woli Mascot</span>
          </div>

          {/* Magazine styled mock panels */}
          <div className="w-full bg-[#D8F0F7] rounded-[2rem] border border-[#9DDBF2] p-5 shadow-inner grid grid-cols-2 gap-4">

            {/* Panel 1: Video Player Card */}
            <div
              onClick={() => setActiveVideoUrl("https://drive.google.com/file/d/1-5TsFPw2RAMpzu7O1M131ZB8W1PjR2Hl/view?usp=drive_link")}
              className="col-span-2 aspect-[16/9] rounded-2xl border border-brand-brown/15 relative overflow-hidden p-4 flex flex-col justify-between group/video cursor-pointer shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
            >
              <img loading="lazy" decoding="async" src={wolbachiaBrosur1}
                alt="Brosur Background"
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover/video:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#0C1E33]/45 z-[5] transition-colors duration-300 group-hover/video:bg-black/55" />
              <span className="font-mono text-[9px] text-[#AEE1F5] uppercase tracking-widest leading-none font-bold block z-10">
                ✦ Visual Asset 01: Character Campaign
              </span>
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-[#F29913]/90 text-[#352214] flex items-center justify-center shadow-lg transform transition-all group-hover/video:scale-110 group-hover/video:bg-[#FF8A8A] group-hover/video:text-white pointer-events-auto">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
              <div className="w-full text-center py-1 bg-black/45 backdrop-blur-sm rounded-lg border border-white/10 z-10 self-center">
                <span className="font-mono text-[9px] text-[#AEE1F5] uppercase font-bold tracking-wide">MAIN EXPLAINER MOTION GRAPHIC &bull; TAP TO WATCH</span>
              </div>
              <div className="flex items-center justify-between z-10">
                <span className="font-mono text-[9.5px] text-white/80 font-medium">High Definition Resolution</span>
                <span className="font-mono text-[9.5px] text-[#ffe082] font-semibold flex items-center gap-1">
                  <span>Google Drive Player</span>
                  <span>🎬</span>
                </span>
              </div>
            </div>

            {/* Panel 2: Instagram Feed Grid (12 gambar) */}
            <div className="aspect-square bg-white rounded-xl border border-brand-brown/10 p-3 flex flex-col justify-between hover:border-brand-brown transition-all duration-300">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] text-brand-orange uppercase font-bold tracking-wider leading-none">Instagram Carousel</span>
                <span className="font-mono text-[7px] text-brand-brown/40 block leading-none">12 Slides</span>
              </div>
              <div className="grid grid-cols-4 gap-1 my-1 overflow-hidden">
                {feedImages.map((imgSrc, idx) => (
                  <div
                    key={idx}
                    onClick={(e) => { e.stopPropagation(); setZoomImage(imgSrc); }}
                    className="aspect-square rounded bg-[#FAF6F0] overflow-hidden border border-brand-brown/5 hover:scale-110 transition-transform duration-200 cursor-zoom-in"
                  >
                    <img loading="lazy" decoding="async" src={imgSrc}
                      alt={`Feed ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <span className="font-mono text-[7.5px] text-brand-brown/50 block leading-none text-left">Click image to zoom</span>
            </div>

            {/* Panel 3: Print Leaflet */}
            <div className="aspect-square bg-white rounded-xl border border-brand-brown/10 p-3 flex flex-col justify-between hover:border-brand-brown transition-all duration-300">
              <span className="font-mono text-[8px] text-brand-gold uppercase font-bold tracking-wider leading-none">Print Leaflet</span>
              <div className="grid grid-cols-2 gap-1.5 my-1.5 flex-1 relative min-h-0">
                {/* Left: Inside Leaflet */}
                <div
                  onClick={(e) => { e.stopPropagation(); setZoomImage(wolbachiaLeaflet2); }}
                  className="relative rounded-lg overflow-hidden border border-brand-brown/10 bg-brand-cream/10 h-full flex items-center justify-center shadow-sm hover:scale-[1.04] duration-300 transition-all cursor-zoom-in group/leaf2"
                >
                  <img loading="lazy" decoding="async" src={wolbachiaLeaflet2}
                    alt="Leaflet Inside Panel"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center opacity-0 group-hover/leaf2:opacity-100 transition-opacity duration-200">
                    <span className="text-white text-[7px] font-mono uppercase tracking-wider">🔍 Inside</span>
                  </div>
                </div>
                {/* Right: Outside Leaflet */}
                <div
                  onClick={(e) => { e.stopPropagation(); setZoomImage(wolbachiaLeaflet1); }}
                  className="relative rounded-lg overflow-hidden border border-brand-brown/10 bg-brand-cream/10 h-full flex items-center justify-center shadow-sm hover:scale-[1.04] duration-300 transition-all cursor-zoom-in group/leaf1"
                >
                  <img loading="lazy" decoding="async" src={wolbachiaLeaflet1}
                    alt="Leaflet Outside Panel"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center opacity-0 group-hover/leaf1:opacity-100 transition-opacity duration-200">
                    <span className="text-white text-[7px] font-mono uppercase tracking-wider">🔍 Outside</span>
                  </div>
                </div>
              </div>
              <span className="font-mono text-[8px] text-brand-brown/40 block leading-none">Tri-Fold Brochure (Outer &amp; Inner Panels)</span>
            </div>

          </div>
        </>
      )}
    </div>
  );
}

const jaluBookPages = [
  { title: "Mascot Cover - Si Jalu", img: jaluLogo, category: "Character Cover", desc: "Si Jalu Mascot Logo & primary Identity, symbol of public communication and regional tourism education in Bandung." },
  { title: "Character Sketch Perspective", img: img8202, category: "Design Process", desc: "The initial sketch phase of designing the anatomy and friendly expression of Si Jalu to be loved by children." },
  { title: "Color Perspective & Finishing", img: img8203, category: "Coloring Process", desc: "Final touch of warm and friendly color saturation, describing local wisdom." },
  { title: "Hardcopy Printed Book", img: img8197, category: "Print Production", desc: "Hardcover printed fable book, the physical outcome of Bandung's regional tourism visualization." },
  { title: "Bandung Legend Fable", img: img8196, category: "Fable Content", desc: "Interactive fable narration about the origin of Bandung's ancestral land, beautifully packaged visually." },
  { title: "Book Story Content", img: img8194, category: "Book Content", desc: "Introduction to the stories of Si Jalu and his adventures in preserving local cultural literacy." },
  { title: "River History & Environment", img: img8195, category: "Historical Fable", desc: "Introductory page on integrated environmental sanitation to educate youth on maintaining clean water flow." },
  { title: "Cultural Geography Map", img: img8209, category: "Map Visualization", desc: "Interactive spatial visualization of nature conservation routes for environmental student education." },
  { title: "Kiwari World Layout", img: img8210, category: "Layout Finishing", desc: "Closing page of contemporary tourism multimedia synergy education." },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProjectCategory, setSelectedProjectCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [jaluBookPage, setJaluBookPage] = useState(0);
  const [jaluViewerTab, setJaluViewerTab] = useState<'interactive' | 'pdf'>('interactive');
  const [activeJourney, setActiveJourney] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const stickerCarouselRef = useRef<HTMLDivElement>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const getBrandingImg = (filename: string): string => {
    const foundPath = selectedProject?.brandingImages?.find(
      p => p.toLowerCase().endsWith(filename.toLowerCase())
    );
    if (foundPath) {
      return resolveStickerImage(foundPath);
    }
    return resolveStickerImage(`/src/assets/images/${filename}`);
  };

  // loading timeout trigger - dikurangi dari 1200ms ke 700ms untuk LCP lebih cepat
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  // Escape key binds to clear project modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setZoomImage(null);
        setActiveVideoUrl(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Monitor scrolling to alter navigation styling and back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      // Set header shrink state
      setIsScrolled(window.scrollY > 40);
      
      // Toggle back-to-top button
      setShowBackToTop(window.scrollY > 400);

      // Simple active link detection based on section scroll positions
      const sections = ['hero', 'featured', 'projects', 'experience', 'about', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      const offset = 80; // Offset for the fixed header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Layers },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  return (
    <div className="relative min-h-screen bg-brand-cream text-brand-brown dark:bg-zinc-950 dark:text-zinc-50 font-sans flex flex-col justify-between selection:bg-brand-gold selection:text-brand-brown antialiased transition-colors duration-300">
      
      {/* LOGO LOADING SCREEN */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="global-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-cream dark:bg-zinc-950"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="relative flex flex-col items-center gap-4 text-center p-6"
            >
          {/* Logo insignia with golden ring accent */}
          <div className="w-16 h-16 rounded-full bg-brand-brown text-brand-gold flex items-center justify-center font-display font-medium text-2xl border-2 border-brand-gold ring-8 ring-brand-brown/5 shadow-xl select-none relative overflow-hidden group">
                 <span className="relative z-10 font-bold">SF</span>
                 <div className="absolute inset-0 bg-brand-gold/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
               </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-brand-brown/50 font-bold block">
                Crafting Experiences &middot; Saniy Faza Fadhilah
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND DECORATION */}
      <div 
        id="bg-pattern" 
        className="fixed inset-0 bg-[linear-gradient(rgba(61,43,31,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(61,43,31,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none -z-10 dark:opacity-30" 
      />

      {/* HEADER NAVBAR */}
      <header 
        id="header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ease-out border-b ${
          isScrolled 
            ? 'py-3 bg-brand-cream/80 backdrop-blur-md border-brand-brown/10 shadow-[0_4px_30px_rgba(61,43,31,0.03)] dark:bg-zinc-950/80 dark:border-zinc-900/50' 
            : 'py-6 bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Saniy Faza Monogram Logo */}
          <a 
            href="#hero" 
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="flex items-center gap-3 group focus:outline-none"
            id="nav-logo"
            aria-label="Saniy Faza Home"
          >
            <div className="w-10 h-10 rounded-full bg-brand-brown border border-brand-brown/15 transition-transform duration-300 group-hover:scale-105 overflow-hidden flex items-center justify-center">
              <img loading="lazy" decoding="async" src={saniyAvatar1} 
                alt="Saniy Faza" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-sm tracking-tight leading-none text-brand-brown group-hover:text-brand-orange transition-colors">
                Saniy Faza
              </span>
              <span className="font-mono text-[9px] text-[#A69B8F] tracking-wider uppercase mt-0.5">
                Bandung, ID
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wide uppercase" id="desktop-menu">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-2 transition-colors cursor-pointer focus:outline-none font-medium ${
                    isActive 
                      ? 'text-brand-brown dark:text-white' 
                      : 'text-brand-brown/80 hover:text-brand-brown dark:text-zinc-300 dark:hover:text-white'
                  }`}
                  aria-label={`Go to ${link.label} section`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
            
            {/* Theme Toggle Button (Desktop) */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 ml-1 rounded-full bg-brand-brown/5 text-brand-brown hover:bg-brand-brown hover:text-brand-cream transition-all duration-300 cursor-pointer focus:outline-none flex items-center justify-center relative group dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:hover:text-white"
              title={theme === 'light' ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"}
              aria-label={theme === 'light' ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              ) : (
                <Sun className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 text-brand-gold" />
              )}
            </button>

            {/* Custom CTA highlight */}
            <button 
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2.5 bg-brand-brown text-brand-cream rounded-full border border-brand-brown hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-colors cursor-pointer shadow-sm"
              aria-label="Start collaboration"
            >
              Let&apos;s Build ➔
            </button>
          </nav>

          {/* Mobile Menu Actions Button */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Toggle Button (Mobile) */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2.5 rounded-full bg-brand-brown/5 text-brand-brown hover:bg-brand-brown hover:text-brand-cream transition-all duration-300 cursor-pointer focus:outline-none flex items-center justify-center dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:hover:text-white"
              title={theme === 'light' ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"}
              aria-label={theme === 'light' ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-brand-gold" />
              )}
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full bg-brand-brown/5 text-brand-brown hover:bg-brand-brown hover:text-brand-cream transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Options Menu"
              id="mobile-menu-trigger"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 transition-transform" />
              ) : (
                <Menu className="w-5 h-5 transition-transform" />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE DRAWER NAVIGATION MENU Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[70px] z-45 bg-brand-cream border-b border-brand-brown/15 shadow-xl p-6 md:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-4 font-sans text-sm tracking-wide uppercase">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                const Icon = link.icon;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center gap-3 w-full p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-brand-brown text-brand-cream border-brand-brown dark:bg-zinc-800 dark:text-white dark:border-zinc-700' 
                        : 'bg-brand-offwhite text-brand-brown/90 border-brand-brown/10 hover:border-brand-brown/20 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-brand-gold shrink-0" />
                    <span className="font-medium">{link.label}</span>
                  </button>
                );
              })}
              
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full text-center py-4 bg-brand-orange text-white rounded-2xl font-semibold uppercase tracking-widest mt-2 hover:bg-brand-brown transition-colors cursor-pointer"
              >
                Let&apos;s Work Together
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE SECTIONS MATRIX (STRICT SKELETON WITH PLACEHOLDER INFORMATION FRAMES) */}
      <main className="flex-grow w-full">
        
        {/* HERO SECTION */}
        <section 
          id="hero" 
          className="min-h-screen pt-28 pb-16 px-6 md:px-12 lg:px-24 flex flex-col justify-center border-b border-brand-brown/5 bg-brand-cream dark:bg-zinc-950 relative scroll-mt-20 overflow-hidden"
        >
          
          {/* Animated Blob Background Behind Right Image Panel */}
          <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] bg-brand-gold/10 rounded-full blur-2xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-6 md:py-10">
            
            {/* LEFT SIDE: PERSONALITY NARRATIVE & CONTACT PILLS */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left order-2 lg:order-1">
              
              {/* Opportunities Tag/Badge */}
              <div className="inline-flex items-center gap-2.5 bg-brand-gold/10 border border-brand-gold/25 px-4 py-2 rounded-full text-xs font-mono text-brand-brown dark:text-brand-gold/90 dark:bg-zinc-900/60 dark:border-zinc-800 font-semibold tracking-wide">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-gold"></span>
                </span>
                <span>✦ Available for Opportunities</span>
              </div>

              {/* Main Heading styled with correct typography and color contrast */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.15] relative">
                <span className="block animate-reveal opacity-0 font-serif font-bold text-[#352214] dark:text-zinc-100">
                  Saniy Faza
                </span>
                <span className="block animate-reveal reveal-delay-1 opacity-0 font-serif italic text-[#F29913] tracking-tight relative inline-block">
                  Fadhilah
                  {/* Hand-drawn coral pink vector underline loop */}
                  <span className="absolute -bottom-2.5 left-0 w-full h-3 text-[#FF8A8A] hidden sm:block pointer-events-none">
                    <svg viewBox="0 0 200 15" fill="none" className="w-[105%] h-full">
                      <path d="M4 11 Q 50 1, 100 8 T 194 5" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                      <path d="M10 7 Q 60 13, 130 5 T 184 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                    </svg>
                  </span>
                </span>
              </h1>

              {/* Subheading withjakarta sans medium weight */}
              <p className="font-sans font-medium text-lg sm:text-xl text-brand-brown-mid dark:text-zinc-300 tracking-wide animate-reveal reveal-delay-2 opacity-0">
                Visual Communication Designer • UI/UX • Brand Identity
              </p>

              {/* Description Paragraph */}
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#5C4A3C] dark:text-zinc-300 max-w-xl animate-reveal reveal-delay-3 opacity-0">
                Fresh graduate (GPA 3.79, Cum Laude) from Universitas Teknologi Bandung — I design user-centered experiences that bridge creativity, clarity, and measurable impact.
              </p>

              {/* CTA Triggers Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2 animate-reveal reveal-delay-4 opacity-0">
                <button
                  onClick={() => handleNavClick('projects')}
                  className="px-8 py-4 bg-brand-gold text-brand-brown font-mono font-bold text-xs uppercase tracking-widest rounded-full hover:bg-brand-orange hover:text-white hover:scale-105 active:scale-95 transition-all duration-350 cursor-pointer shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <span>View My Work</span>
                  <span>↓</span>
                </button>
                <a
                  href={personalInfo.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-transparent border-2 border-brand-brown text-brand-brown dark:border-zinc-700 dark:text-zinc-300 font-mono font-bold text-xs uppercase tracking-widest rounded-full hover:bg-brand-brown hover:text-brand-cream dark:hover:bg-zinc-800 dark:hover:text-white active:scale-95 transition-all duration-350 cursor-pointer"
                >
                  Download CV
                </a>
              </div>

              {/* Social Connections Pills */}
              <div className="flex flex-row items-center gap-3 pt-5 border-t border-brand-brown/10 w-full max-w-2xl mt-4 animate-reveal reveal-delay-4 opacity-0 overflow-x-auto scrollbar-none whitespace-nowrap">
                <span className="font-mono text-[10px] md:text-xs text-[#3D2B1F]/60 dark:text-zinc-400 uppercase tracking-widest font-black shrink-0">Link with me:</span>
                
                <div className="flex flex-row items-center gap-2.5 shrink-0">
                  {/* LinkedIn Badge link */}
                  <a 
                    href="https://www.linkedin.com/in/saniyfaza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A66C2]/5 hover:bg-[#0A66C2]/10 border border-[#0A66C2]/20 hover:scale-105 hover:shadow-md transition-all duration-300 shrink-0 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 dark:border-[#0A66C2]/30"
                    title="Connect on LinkedIn"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shadow-sm">
                      <Linkedin className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-display font-extrabold text-xs text-[#0A66C2] tracking-tight">LinkedIn</span>
                  </a>

                  {/* Instagram Badge link */}
                  <a 
                    href="https://www.instagram.com/saniyfaza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-tr from-[#833aba]/5 via-[#fd1d1d]/5 to-[#fcb045]/5 hover:from-[#833aba]/10 hover:via-[#fd1d1d]/10 hover:to-[#fcb045]/10 border border-[#833aba]/20 hover:scale-105 hover:shadow-md transition-all duration-300 shrink-0 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 dark:border-[#833aba]/30"
                    title="Connect on Instagram"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#833aba] via-[#fd1d1d] to-[#fcb045] text-white flex items-center justify-center shadow-sm">
                      <Instagram className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-display font-extrabold text-xs text-[#8134AF] tracking-tight">Instagram</span>
                  </a>

                  {/* Email Direct link */}
                  <a 
                    href="mailto:saniyfaza@gmail.com"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A73E8]/5 hover:bg-[#1A73E8]/10 border border-[#1A73E8]/20 hover:scale-105 hover:shadow-md transition-all duration-300 shrink-0 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 dark:border-[#1A73E8]/30"
                    title="Contact via Email"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#1A73E8] text-white flex items-center justify-center shadow-sm">
                      <Mail className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-display font-extrabold text-xs text-[#1A73E8] tracking-tight">Email</span>
                  </a>

                  {/* WhatsApp Message link */}
                  <a 
                    href="https://wa.me/6289609657538"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#25D366]/5 hover:bg-[#25D366]/10 border border-[#25D366]/20 hover:scale-105 hover:shadow-md transition-all duration-300 shrink-0 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 dark:border-[#25D366]/30"
                    title="Message Saniy on WhatsApp"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm">
                      <MessageCircle className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-display font-extrabold text-xs text-[#128C7E] tracking-tight">WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

            {/* RIGHT SIDE: MODERN PHOTOREALISTIC MINIMALIST PORTRAIT PLATE */}
            <div className="lg:col-span-5 flex justify-center relative py-12 px-4 lg:px-0 order-1 lg:order-2">
              
              {/* Soft ambient lighting glow behind the frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/10 to-brand-orange/5 w-80 h-80 md:w-96 md:h-96 rounded-full blur-2xl animate-morph pointer-events-none -z-10" />

              {/* Minimalist Golden & Pink Star Sparkles */}
              <div className="absolute top-4 left-6 animate-twinkle text-[#F29913] text-3xl select-none" style={{ animationDelay: '0s' }}>✦</div>
              <div className="absolute bottom-12 right-4 animate-twinkle text-[#FF8A8A] text-2xl select-none" style={{ animationDelay: '1.2s' }}>✦</div>
              <div className="absolute top-[45%] right-[-10px] animate-twinkle text-[#FF8A8A] text-xl select-none" style={{ animationDelay: '0.6s' }}>✦</div>
              <div className="absolute -top-6 right-1/4 animate-twinkle text-[#F29913] text-lg select-none" style={{ animationDelay: '1.8s' }}>★</div>

              {/* MINIMALIST ULTRA-THIN BORDER PORTRAIT FRAME */}
              <div className="relative w-80 h-[460px] sm:w-[350px] sm:h-[500px] lg:w-[390px] lg:h-[540px] flex items-center justify-center group overflow-visible transition-all duration-300">
                
                {/* 1. Main Portrait Frame with thin border & elegant drop shadow */}
                <div className="absolute inset-0 bg-[#FEFBF4] dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800/60 rounded-2xl shadow-[0_20px_50px_rgba(53,34,20,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden transition-all duration-500 group-hover:shadow-[0_25px_60px_rgba(53,34,20,0.16)] group-hover:scale-[1.01]">
                  
                  {/* Photo itself — LCP element: eager load + high priority agar muncul cepat */}
                  <img
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    src={saniyAvatar1} 
                    alt="Saniy Faza Fadhilah" 
                    className="w-full h-full object-cover select-none object-top transition-transform duration-700 ease-out group-hover:scale-104"
                    referrerPolicy="no-referrer"
                    draggable="false"
                  />
                  
                  {/* Studio lighting gradient overlays to harmonize Saniy with the warm off-white cream palette */}
                  <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#FEFBF4]/40 via-transparent to-transparent pointer-events-none mix-blend-normal" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-brown/10 via-transparent to-transparent pointer-events-none mix-blend-multiply" />
                  <div className="absolute inset-0 bg-[#F29913]/2 mix-blend-overlay pointer-events-none" />
                </div>

                {/* Vector Accent 1: Subtle pink wave element integrated near the bottom edge of the frame, under the lower card */}
                <div className="absolute bottom-3 left-4 w-24 h-6 text-[#FF8A8A] opacity-90 z-20 select-none pointer-events-none transition-transform duration-500 group-hover:translate-x-1">
                  <svg viewBox="0 0 100 25" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" className="w-full h-full">
                    <path d="M5 12 Q 25 3, 45 12 T 85 12" />
                  </svg>
                </div>

                {/* Vector Accent 2: Small orange flower icon subtly integrated in the bottom right corner of the frame */}
                <div className="absolute bottom-3 right-3.5 w-8 h-8 text-[#F29913] hover:rotate-90 transition-transform duration-500 z-30 select-none pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
                    <g fill="currentColor" stroke="#3D2B1F" strokeWidth="6">
                      <circle cx="50" cy="24" r="14" />
                      <circle cx="50" cy="76" r="14" />
                      <circle cx="24" cy="50" r="14" />
                      <circle cx="76" cy="50" r="14" />
                      <circle cx="32" cy="32" r="14" />
                      <circle cx="68" cy="68" r="14" />
                      <circle cx="32" cy="68" r="14" />
                      <circle cx="68" cy="32" r="14" />
                    </g>
                    <circle cx="50" cy="50" r="14" fill="#FFFFFF" stroke="#3D2B1F" strokeWidth="6" />
                  </svg>
                </div>

                {/* 2. Redesigned Premium Solid Card 1: 'Scholarship Awardee' (Top Right) */}
                <div className="absolute -top-4 -right-2 sm:-right-4 bg-white dark:bg-zinc-950 border border-brand-brown/15 dark:border-zinc-800/60 rounded-lg p-2.5 px-3.5 shadow-[0_12px_30px_-5px_rgba(53,34,20,0.12)] flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03] z-20 group/panel">
                  <div className="w-7 h-7 rounded bg-[#FAF7F2] dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 flex items-center justify-center shrink-0 shadow-sm leading-none">
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#3D52D5" />
                      <path d="M12 3.5L4.5 7.25L12 11L19.5 7.25L12 3.5Z" fill="#5F75FF" />
                      <path d="M6.5 11V14.5C6.5 16.5 9 18.5 12 18.5C15 18.5 17.5 16.5 17.5 14.5V11" fill="#2535B0" />
                      <path d="M7.5 11V14C7.5 15.5 9.5 17.5 12 17.5C14.5 17.5 16.5 15.5 16.5 14V11" fill="#1A2793" />
                      <path d="M19.5 8V14" stroke="#FF4D4D" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="19.5" cy="15.5" r="1.5" fill="#FFC72C" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-mono text-[7.5px] text-[#A69B8F] dark:text-zinc-400 uppercase tracking-widest leading-none mb-0.5 font-bold">ACCOLADE</span>
                    <span className="font-sans font-bold text-[10px] text-brand-brown dark:text-zinc-200 leading-none">Scholarship Awardee</span>
                  </div>
                </div>

                {/* 3. Redesigned Premium Solid Card 2: 'GPA 3.79' (Middle-Left) */}
                <div className="absolute top-[36%] -left-8 sm:-left-12 bg-white dark:bg-zinc-950 border border-brand-brown/15 dark:border-zinc-800/60 rounded-lg p-2.5 px-3.5 shadow-[0_12px_30px_-5px_rgba(53,34,20,0.12)] flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03] z-20 group/panel" style={{ animationDelay: '0.2s' }}>
                  <div className="w-7 h-7 rounded bg-[#FAF7F2] dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 flex items-center justify-center shrink-0 shadow-sm leading-none">
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 2L5 9H11L8 2Z" fill="#FF4D4D" />
                      <path d="M16 2L13 9H19L16 2Z" fill="#FF4D4D" />
                      <path d="M12 2L10 9H14L12 2Z" fill="#3B82F6" />
                      <circle cx="12" cy="15" r="6" fill="#FFC72C" stroke="#D97706" strokeWidth="0.75" />
                      <circle cx="12" cy="15" r="4.5" fill="#FFE27A" />
                      <path d="M12 12.5L12.8 14.2L14.7 14.5L13.3 15.8L13.6 17.7L12 16.8L10.4 17.7L10.7 15.8L9.3 14.5L11.2 14.2L12 12.5Z" fill="#FFC72C" opacity="0.9" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-mono text-[7.5px] text-[#A69B8F] dark:text-zinc-400 uppercase tracking-widest leading-none mb-0.5 font-bold">GRAD GPA</span>
                    <span className="font-sans font-bold text-[10px] text-brand-brown dark:text-zinc-200 leading-none">GPA <DecimalCountUp value={3.79} /> • Cum Laude</span>
                  </div>
                </div>

                {/* 4. Redesigned Premium Solid Card 3: 'International Collaboration Project' (Lower-Left over sleeve area) */}
                <div className="absolute bottom-[16%] -left-12 sm:-left-18 bg-white dark:bg-zinc-950 border border-brand-brown/15 dark:border-zinc-800/60 rounded-lg p-2.5 px-3.5 shadow-[0_12px_30px_-5px_rgba(53,34,20,0.12)] flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03] z-20 group/panel" style={{ animationDelay: '0.4s' }}>
                  <div className="w-7 h-7 rounded bg-[#FAF7F2] dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 flex items-center justify-center shrink-0 shadow-sm text-brand-brown dark:text-zinc-300">
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 animate-spin-slow" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="9" fill="#1D4ED8" />
                      <circle cx="12" cy="12" r="9" fill="#3B82F6" opacity="0.85" />
                      <g clipPath="url(#globe-clip-portrait)">
                        <path d="M4 6C4 6 7 5 8 7C9 9 7 11 9 12C11 13 10 15 10 15C10 15 7 14 5 12C3 10 3 8 4 6Z" fill="#10B981" />
                        <path d="M9 14C11 15 11 18 10 20C9 21 8 20 8 18C8 16 9 15 9 14Z" fill="#10B981" />
                        <path d="M14 5C17 4 20 6 19 9C18 11 21 12 20 14C19 16 16 15 15 17C14 19 12 18 12 16C12 14 14 13 13 11C12 9 12 7 14 5Z" fill="#059669" />
                        <path d="M18 17C19 17 20 18 19 19C18 20 17 19 18 17Z" fill="#10B981" />
                      </g>
                      <path d="M3 12H21" stroke="#FFFFFF" strokeWidth="0.75" strokeLinecap="round" opacity="0.3" />
                      <path d="M12 3V21" stroke="#FFFFFF" strokeWidth="0.75" strokeLinecap="round" opacity="0.3" />
                      <path d="M5 8.5C5 8.5 8 10 12 10C16 10 19 8.5 19 8.5" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.25" />
                      <path d="M5 15.5C5 15.5 8 14 12 14C16 14 19 15.5 19 15.5" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.25" />
                      <defs>
                        <clipPath id="globe-clip-portrait">
                          <circle cx="12" cy="12" r="9" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-mono text-[7.5px] text-[#A69B8F] dark:text-zinc-400 uppercase tracking-widest leading-none mb-0.5 font-bold">COLLABORATION</span>
                    <span className="font-sans font-bold text-[10px] text-brand-brown dark:text-zinc-200 leading-none whitespace-nowrap">International Collaboration Project</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* BOTTOM SCROLL CHEVRON INDICATOR */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-none text-center">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#A69B8F] font-bold">
              Scroll to explore
            </span>
            <ChevronDown className="w-4 h-4 text-[#A69B8F] animate-scroll-arrow" />
          </div>

        </section>

        {/* Elegant Angled Cut Transition from hero to experience */}
        <div className="relative w-full overflow-hidden leading-[0] bg-brand-cream dark:bg-zinc-950 pointer-events-none select-none">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="relative block w-full h-10 text-[#F0EAE0] dark:text-[#18181b] fill-current">
            <path d="M0,0 L1200,50 L1200,0 L0,0 Z" />
          </svg>
        </div>

        {/* EXPERIENCE SECTION */}
        <section 
          id="experience" 
          className="py-24 px-6 md:px-12 lg:px-24 border-b border-brand-brown/5 bg-brand-offwhite relative scroll-mt-20 overflow-hidden"
        >
          {/* Subtle decorative background detail */}
          <div className="absolute right-[-10%] top-[30%] w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* SECTION HEADER */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-3xl space-y-3 pb-6 border-b border-brand-brown/10 text-left w-full"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-brand-gold font-semibold block">
                ✦ Background
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-none text-brand-brown dark:text-zinc-100">
                Experience & <span className="text-brand-orange italic font-normal">Education</span>
              </h2>
            </motion.div>

            {/* TWO-COLUMN LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* LEFT COLUMN: PROFESSIONAL TIMELINE (Lg col span 7) */}
              <div className="lg:col-span-7 space-y-10 relative">
                <h3 className="font-display text-2xl font-bold text-brand-brown dark:text-zinc-100 flex items-center gap-2">
                  <span>💼 Professional Chronicle</span>
                </h3>

                {/* Vertical connecting line - placed inside the relative container with exact matching left offset */}
                <div className="space-y-12 pl-4 relative">
                  <div className="absolute left-[36px] sm:left-[40px] top-6 bottom-8 w-0.5 bg-brand-gold/30 -translate-x-1/2" />

                  {experiences.map((exp, idx) => (
                    <motion.div 
                      key={exp.id}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="relative pl-10 sm:pl-12 flex gap-4 md:gap-6 group"
                    >
                      {/* Map Dot aligned vertical with custom logo frame - perfect center-offset lock */}
                      <div className="absolute left-[20px] sm:left-[24px] top-5 md:top-6 w-3.5 h-3.5 rounded-full bg-brand-gold border-2 border-brand-cream ring-4 ring-brand-gold/15 transition-transform group-hover:scale-125 duration-350 -translate-x-1/2" />
                      
                      {/* Premium rounded logo box */}
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white dark:bg-white border border-brand-brown/10 dark:border-zinc-200 shadow-sm flex items-center justify-center shrink-0 overflow-hidden select-none transition-all duration-300 group-hover:shadow-md group-hover:scale-105" title={exp.company}>
                        <img loading="lazy" decoding="async" src={resolveStickerImage(exp.logoUrl)} 
                          alt={`${exp.company} Logo`}
                          className="object-contain w-full h-full p-2 select-none"
                          draggable="false"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="space-y-2 text-left">
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] uppercase font-bold text-brand-brown/40 dark:text-zinc-400 block">{exp.period}</span>
                          <h4 className="font-display font-extrabold text-lg text-brand-brown dark:text-zinc-100 leading-none">{exp.company}</h4>
                          <span className="font-sans font-semibold text-sm text-brand-gold block">{exp.role}</span>
                        </div>
                        <ul className="list-disc list-outside pl-4 space-y-1.5 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 font-semibold">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: ACADEMICS, TOOLS & CREDENTIALS (Lg col span 5) */}
              <div className="lg:col-span-5 space-y-10 text-left">
                
                {/* EDUCATION CARD MODULE */}
                <div className="space-y-5">
                  <h3 className="font-display text-2xl font-bold text-brand-brown dark:text-zinc-100 flex items-center gap-2">
                    <span>🎓 Scholar Chronicles</span>
                  </h3>

                  {education.map((edu) => (
                    <div key={edu.id} className="bg-white dark:bg-zinc-900 border-2 border-brand-gold/35 dark:border-zinc-800/80 rounded-[2rem] p-6 md:p-8 shadow-md relative overflow-hidden space-y-6">
                      {/* Tiny accent background shape */}
                      <div className="absolute top-0 right-0 w-20 h-20 bg-brand-gold/10 rounded-bl-[2rem] pointer-events-none" />

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-2">
                          <span className="font-mono text-[9px] uppercase tracking-wider bg-brand-gold/15 dark:bg-zinc-800/80 text-[#AA720C] dark:text-brand-gold font-extrabold px-3 py-1 rounded-full border border-brand-gold/25 block w-fit">
                            Sumber Akademis
                          </span>
                          <h4 className="font-display font-black text-xl text-brand-brown dark:text-zinc-100 leading-snug">
                            {edu.institution}
                          </h4>
                          <p className="font-sans font-medium text-sm text-brand-brown-mid dark:text-zinc-300">
                            {edu.degree}
                          </p>
                          <p className="font-mono text-xs text-brand-brown/40 dark:text-zinc-400">
                            {edu.period}
                          </p>
                        </div>

                        {/* Modern Rounded Box for University Logo */}
                        <div className="w-16 h-16 rounded-xl bg-white dark:bg-white border border-brand-brown/10 dark:border-zinc-200 shadow-sm flex items-center justify-center shrink-0 self-start sm:self-center overflow-hidden p-2">
                          <img loading="lazy" decoding="async" src={resolveStickerImage(edu.logoUrl)} 
                            alt={`${edu.institution} Logo`}
                            className="object-contain w-full h-full select-none"
                            draggable="false"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      {/* Animated GPA Progress metric indicator */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-end font-mono text-[11px] font-extrabold text-brand-brown dark:text-zinc-100 uppercase">
                          <span>IPK Kumulatif</span>
                          <span className="text-brand-orange text-sm">GPA <DecimalCountUp value={3.79} /> / 4.00</span>
                        </div>
                        <div className="w-full bg-brand-cream-dark/50 dark:bg-zinc-800/60 h-3.5 rounded-full overflow-hidden border border-brand-brown/5 relative">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "94.75%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-brand-gold to-brand-orange rounded-full"
                          />
                        </div>
                        <div className="font-mono text-[10px] text-right font-medium text-brand-brown-mid dark:text-zinc-400 italic leading-none pl-1 select-none">
                          ✦ {edu.details}
                        </div>
                      </div>

                      {/* Scholarship Endorsement banner */}
                      <div className="bg-brand-orange/5 dark:bg-[#3E2723]/30 border border-brand-orange/20 dark:border-[#FFD537]/20 rounded-2xl p-4 flex gap-3">
                        <span className="text-2xl shrink-0">🏆</span>
                        <p className="font-sans text-[11px] leading-relaxed text-[#6B321E] dark:text-amber-200">
                          <strong className="font-bold">Penerima Beasiswa Penuh</strong> — Diapresiasi atas keunggulan akademik dari Semester 1 hingga kelulusan.
                        </p>
                      </div>

                    </div>
                  ))}
                </div>

                {/* SKILLS MULTI-LEVEL MATRICES */}
                <div className="space-y-6 pt-2">
                  <h3 className="font-display text-2xl font-bold text-brand-brown dark:text-zinc-100">
                    ✨ Arsenal & Mindset
                  </h3>

                  {/* Skill Group 1: Tools custom badges representation */}
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#A69B8F] font-bold block">
                      // Design Instruments (Classics & New-age)
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 items-stretch">
                      
                      {/* Figma */}
                      <div className="bg-[#F24E1E]/5 hover:bg-[#F24E1E]/10 border border-[#F24E1E]/15 rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all hover:scale-105 select-none h-full" title="Figma UI/UX Interface Design">
                        <div className="h-12 w-12 flex items-center justify-center mb-2 flex-shrink-0">
                          <svg className="w-12 h-12 flex-shrink-0" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 28.5C19 25.4614 21.4614 23 24.5 23C27.5386 23 30 25.4614 30 28.5C30 31.5386 27.5386 34 24.5 34C21.4614 34 19 31.5386 19 28.5Z" fill="#1ABC9C"/>
                            <path d="M9 42.75C9 39.7114 11.4614 37.25 14.5 37.25C17.5386 37.25 20 39.7114 20 42.75C20 45.7886 17.5386 48.25 14.5 48.25C11.4614 48.25 9 45.7886 9 42.75Z" fill="#0ACF83"/>
                            <path d="M9 28.5C9 25.4614 11.4614 23 14.5 23H20V34H14.5C11.4614 34 9 31.5386 9 28.5Z" fill="#A259FF"/>
                            <path d="M9 14.25C9 11.2114 11.4614 8.75 14.5 8.75H20V19.75H14.5C11.4614 19.75 9 17.2886 9 14.25Z" fill="#F24E1E"/>
                            <path d="M19 8.75H24.5C27.5386 8.75 30 11.2114 30 14.25C30 17.2886 27.5386 19.75 24.5 19.75H19V8.75Z" fill="#FF7262"/>
                          </svg>
                        </div>
                        <span className="font-sans text-[10px] font-bold text-[#F24E1E]/85">Figma</span>
                      </div>

                      {/* Adobe Illustrator */}
                      <div className="bg-[#FF9A00]/5 hover:bg-[#FF9A00]/10 border border-[#FF9A00]/15 rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all hover:scale-105 select-none h-full" title="Adobe Illustrator Vector Artwork">
                        <div className="h-12 w-12 flex items-center justify-center mb-2 flex-shrink-0">
                          <svg className="w-12 h-12 flex-shrink-0" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="256" cy="256" r="240" fill="#201100"/>
                            <circle cx="256" cy="256" r="220" stroke="#FF9A00" strokeWidth="24" fill="none"/>
                            <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="220" fill="#FF9A00">Ai</text>
                          </svg>
                        </div>
                        <span className="font-sans text-[10px] font-bold text-[#FF9A00]/85">Illustrator</span>
                      </div>

                      {/* Adobe Photoshop */}
                      <div className="bg-[#31A8FF]/5 hover:bg-[#31A8FF]/10 border border-[#31A8FF]/15 rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all hover:scale-105 select-none h-full" title="Adobe Photoshop Image Manipulation">
                        <div className="h-12 w-12 flex items-center justify-center mb-2 flex-shrink-0">
                          <svg className="w-12 h-12 flex-shrink-0" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="256" cy="256" r="240" fill="#00182E"/>
                            <circle cx="256" cy="256" r="220" stroke="#31A8FF" strokeWidth="24" fill="none"/>
                            <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="220" fill="#31A8FF">Ps</text>
                          </svg>
                        </div>
                        <span className="font-sans text-[10px] font-bold text-[#00A2FF]/85">Photoshop</span>
                      </div>

                      {/* Adobe After Effects */}
                      <div className="bg-[#9999FF]/5 hover:bg-[#9999FF]/10 border border-[#9999FF]/15 rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all hover:scale-105 select-none h-full" title="Adobe After Effects Motion VFX">
                        <div className="h-12 w-12 flex items-center justify-center mb-2 flex-shrink-0">
                          <svg className="w-12 h-12 flex-shrink-0" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="256" cy="256" r="240" fill="#13002B"/>
                            <circle cx="256" cy="256" r="220" stroke="#9999FF" strokeWidth="24" fill="none"/>
                            <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="220" fill="#9999FF">Ae</text>
                          </svg>
                        </div>
                        <span className="font-sans text-[10px] font-bold text-[#8766FF]/85">After Effects</span>
                      </div>

                      {/* Adobe Premiere Pro */}
                      <div className="bg-[#EA77FF]/5 hover:bg-[#EA77FF]/10 border border-[#EA77FF]/15 rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all hover:scale-105 select-none h-full" title="Adobe Premiere Pro Cinema Editing">
                        <div className="h-12 w-12 flex items-center justify-center mb-2 flex-shrink-0">
                          <svg className="w-12 h-12 flex-shrink-0" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="256" cy="256" r="240" fill="#1D002B"/>
                            <circle cx="256" cy="256" r="220" stroke="#EA77FF" strokeWidth="24" fill="none"/>
                            <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="220" fill="#EA77FF">Pr</text>
                          </svg>
                        </div>
                        <span className="font-sans text-[10px] font-bold text-[#E254FF]/85">Premiere</span>
                      </div>

                      {/* HiPaint */}
                      <div className="bg-brand-gold/5 hover:bg-brand-gold/10 border border-brand-gold/20 rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all hover:scale-105 select-none h-full" title="HiPaint Digital Illustrate Workspace">
                        <div className="h-12 w-12 flex items-center justify-center mb-2 flex-shrink-0">
                          <svg className="w-12 h-12 flex-shrink-0" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="256" cy="256" r="240" fill="#0D0d0D"/>
                            {/* Vibrant paint brush swoop stroke representing HiPaint APK icon */}
                            <path d="M120 380 C 180 340, 240 430, 320 320 C 380 240, 390 140, 320 180 C 260 210, 280 280, 210 300 C 150 320, 120 220, 100 150" 
                                  stroke="url(#hpgrad)" strokeWidth="50" strokeLinecap="round" fill="none"/>
                            <g transform="translate(320, 120) rotate(45)">
                              <path d="M0 -10 L15 30 L-15 30 Z" fill="#E5C158" />
                              <path d="M-15 30 L-10 80 L10 80 L15 30 Z" fill="#CCCCCC" />
                              <path d="M-10 80 L-5 120 L5 120 L10 80 Z" fill="#333" />
                              <path d="M-5 120 L0 135 L5 120 Z" fill="#FF4B4B" />
                            </g>
                            <defs>
                              <linearGradient id="hpgrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#FF4B4B"/>
                                <stop offset="35%" stopColor="#FFA600"/>
                                <stop offset="70%" stopColor="#31D08B"/>
                                <stop offset="100%" stopColor="#00A2FF"/>
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                        <span className="font-sans text-[10px] font-bold text-[#B07300]">HiPaint</span>
                      </div>

                    </div>
                  </div>

                  {/* Skill Group 2: Core Philosophy tag clouds */}
                  <div className="space-y-3 pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#A69B8F] font-bold block">
                      // Foundational Disciplines & Methods
                    </span>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        'UI/UX Design', 'Visual Communication', 'Brand Identity', 
                        'Information Design', 'Motion Graphics', 'Illustration', 
                        'User Research', 'Usability Testing', 'Design Thinking', 
                        'Analytical Thinking', 'Cross-functional Collaboration'
                      ].map((skill, index) => (
                        <span 
                          key={index}
                          className="group px-3 py-1.5 bg-white dark:bg-zinc-900/60 border border-brand-brown/10 dark:border-zinc-800 hover:border-brand-gold/50 dark:hover:border-brand-gold/50 hover:shadow-sm transition-all duration-300 rounded-full text-xs font-sans font-medium text-brand-brown/90 dark:text-zinc-300 flex items-center justify-center cursor-default hover:-translate-y-0.5"
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-gold/70 group-hover:bg-brand-gold mr-2 shrink-0 transition-all" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skill Group 3: Certifications */}
                  <div className="space-y-4 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#A69B8F] font-bold block">
                      // Verified Qualifications & Metrics
                    </span>
                    <div className="grid grid-cols-1 gap-3.5">
                      
                      {/* Cert 1 */}
                      <div className="group bg-gradient-to-r from-white via-white to-brand-cream/10 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4 rounded-2xl flex items-start gap-4 hover:shadow-md hover:border-brand-gold/30 transition-all duration-300">
                        <div className="p-2.5 rounded-xl bg-brand-gold/10 text-brand-gold shrink-0 border border-brand-gold/20 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-gold group-hover:text-brand-cream" style={{ contentVisibility: 'auto' }}>
                          <Medal className="w-4 h-4 text-brand-gold group-hover:text-brand-cream transition-colors duration-300" />
                        </div>
                        <div className="space-y-1 text-left">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans font-bold text-xs text-brand-brown dark:text-zinc-100">
                              BNSP Certification — Junior Graphic Designer
                            </span>
                            <span className="bg-brand-orange/10 text-brand-orange text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-brand-orange/10 shrink-0">
                              State License
                            </span>
                          </div>
                          <p className="font-sans text-[10px] text-brand-brown/70 dark:text-zinc-400 leading-relaxed">
                            National Professional Certification Authority (Badan Nasional Sertifikasi Profesi) standard design endorsement.
                          </p>
                        </div>
                      </div>

                      {/* Cert 2 */}
                      <div className="group bg-gradient-to-r from-white via-white to-brand-cream/10 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4 rounded-2xl flex items-start gap-4 hover:shadow-md hover:border-brand-gold/30 transition-all duration-300">
                        <div className="p-2.5 rounded-xl bg-brand-gold/10 text-brand-gold shrink-0 border border-brand-gold/20 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-gold group-hover:text-brand-cream">
                          <Award className="w-4 h-4 text-brand-gold group-hover:text-brand-cream transition-colors duration-300" />
                        </div>
                        <div className="space-y-1 text-left">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans font-bold text-xs text-brand-brown dark:text-zinc-100">
                              Adobe Certified Professional
                            </span>
                            <span className="bg-[#4D61FC]/10 text-[#4D61FC] text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-[#4D61FC]/10 shrink-0">
                              Licensed
                            </span>
                          </div>
                          <p className="font-sans text-[10px] text-brand-brown/70 dark:text-zinc-400 leading-relaxed">
                            Adobe Illustrator & Photoshop Licensed Professional credentials, validated by Multimatics standard.
                          </p>
                        </div>
                      </div>

                      {/* Cert 3 */}
                      <div className="group bg-gradient-to-r from-white via-white to-brand-cream/10 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4 rounded-2xl flex items-start gap-4 hover:shadow-md hover:border-brand-gold/30 transition-all duration-300">
                        <div className="p-2.5 rounded-xl bg-brand-gold/10 text-brand-gold shrink-0 border border-brand-gold/20 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-gold group-hover:text-brand-cream">
                          <Globe className="w-4 h-4 text-brand-gold group-hover:text-brand-cream transition-colors duration-300" />
                        </div>
                        <div className="space-y-1 text-left">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans font-bold text-xs text-brand-brown dark:text-zinc-100">
                              TOEFL English Proficiency Certification
                            </span>
                            <span className="bg-brand-gold/15 text-[#B07300] dark:text-brand-gold text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-brand-gold/25 shrink-0">
                              Global standard
                            </span>
                          </div>
                          <p className="font-sans text-[10px] text-brand-brown/70 dark:text-zinc-400 leading-relaxed">
                            Certified competence level in English vocabulary usage, global communication flows, and active phrasing.
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

              </div>
              
            </div>

          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section 
          id="certificates" 
          className="py-24 px-6 md:px-12 lg:px-24 border-b border-brand-brown/5 bg-brand-cream-light/10 relative scroll-mt-20 overflow-hidden dark:bg-zinc-950 dark:border-zinc-900"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          {/* Subtle decorative background detail */}
          <div className="absolute left-[-5%] top-[10%] w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* SECTION HEADER */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-3xl space-y-3 pb-6 border-b border-brand-brown/10 text-left w-full mx-auto md:mx-0"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-brand-gold font-semibold block">
                ✦ Credentials
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-none text-brand-brown dark:text-zinc-100">
                Certifications &amp; <span className="text-brand-orange italic font-normal">Competency</span>
              </h2>
            </motion.div>

            {/* BARIS PERTAMA: 3 KARTU VISUAL SERTIFIKAT */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visualCertificates.map((cert, idx) => (
                <motion.a
                  key={cert.id}
                  href={cert.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group flex flex-col bg-white border border-brand-brown/10 dark:bg-zinc-900 dark:border-zinc-800 rounded-[2rem] p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  {/* Container Image aspect-[4/3] object-cover */}
                  <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-brand-brown/5 dark:border-zinc-800 relative bg-brand-cream-light/30">
                    <img loading="lazy" decoding="async" src={resolveStickerImage(cert.imageUrl)}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      draggable="false"
                      referrerPolicy="no-referrer"
                    />
                    {/* Hover eye overlay detail */}
                    <div className="absolute inset-0 bg-brand-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/90 text-brand-brown flex items-center justify-center shadow-md">
                        <ExternalLink className="w-5 h-5 text-brand-orange" />
                      </div>
                    </div>
                  </div>

                  {/* Text details below content */}
                  <div className="mt-4 text-left flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base text-brand-brown dark:text-zinc-100 leading-snug group-hover:text-brand-orange transition-colors duration-200">
                        {cert.title}
                      </h4>
                      <p className="font-sans text-xs text-brand-brown-mid/70 dark:text-zinc-300 mt-1 font-semibold">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* BARIS KEDUA: KARTU TOEFL */}
            {textCertificates.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-12 bg-white border border-brand-brown/10 dark:bg-zinc-900 dark:border-zinc-800 rounded-[2rem] p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-6 text-left"
              >
                {/* Lencana / Medali Minimalis di paling kiri */}
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/15 text-[#AA720C] dark:text-brand-gold flex items-center justify-center shrink-0 border border-brand-gold/25 shadow-xs">
                  <Award className="w-7 h-7 stroke-[2px]" />
                </div>

                {/* Susunan Teks di Sebelah Kanan */}
                <div className="space-y-1.5 flex-grow">
                  <span className="font-mono text-[9px] uppercase tracking-wider bg-brand-gold/15 text-[#AA720C] font-extrabold px-3 py-1 rounded-full border border-brand-gold/25 block w-fit">
                    Language &amp; Academics
                  </span>
                  <h4 className="font-display font-extrabold text-xl text-brand-brown dark:text-zinc-100 leading-snug">
                    {cert.title}
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 font-sans text-xs font-semibold text-brand-brown-mid dark:text-zinc-300">
                    <span className="text-brand-orange">{cert.issuer}</span>
                    <span className="hidden sm:inline text-brand-brown/20">•</span>
                    <p className="text-brand-brown-mid/75 dark:text-zinc-400">
                      {cert.scoreOrDetail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </section>

                {/* FEATURED HIGHLIGHTS SECTION */}
        <section 
          id="featured" 
          className="py-24 px-6 md:px-12 lg:px-24 border-b border-brand-brown/5 bg-brand-cream relative scroll-mt-20 overflow-hidden"
        >
          {/* Subtle Dynamic Dot Grid Overlay Background */}
          <div className="absolute inset-0 bg-[radial-gradient(var(--brown-dark)_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.015] pointer-events-none" />

          {/* Rotated Edge Title Banner (Subtle and classy for wide desktop layouts) */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-2 pointer-events-none text-brand-brown/15 origin-left -rotate-90 select-none">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold whitespace-nowrap">
              ✦ FEATURED CREATIONS
            </span>
          </div>

          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* SECTION HEADER */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-3xl space-y-3"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-brand-orange font-semibold block">
                ✦ Highlighted Work
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-none text-brand-brown">
                Featured <span className="text-brand-gold italic font-normal">Case Studies</span>
              </h2>
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#5C4A3C]/80 dark:text-zinc-300">
                Impactful solutions bridging user experience, visual communication design, and deep cross-cultural civic narratives.
              </p>
            </motion.div>

            {/* FEATURED CARDS CONTAINER GRID (STACKED FOR MAX IMPACT) */}
            <div className="space-y-16">

              {/* WOLBACHIA INITIATIVE CARD */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center bg-gradient-to-br from-[#C8EAF5] via-[#E9F6FB] to-brand-cream dark:from-zinc-900/90 dark:via-zinc-950/90 dark:to-zinc-900/90 border-2 border-brand-brown/15 dark:border-zinc-800 p-8 md:p-12 lg:p-14 rounded-[3rem] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(61,43,31,0.08)] transition-all duration-350 relative overflow-hidden group">
                
                {/* Decorative background circle reflection */}
                <div className="absolute top-1/2 right-0 w-80 h-80 bg-white/20 rounded-full blur-3xl -z-10" />

                {/* Left Side Content (45% size allocation in grid layout) */}
                <div className="lg:col-span-6 space-y-6 flex flex-col items-start text-left">
                  
                  {/* Category Pill Tag */}
                  <span className="font-mono text-[10px] uppercase tracking-wider bg-white/60 dark:bg-zinc-800/85 border border-brand-brown/10 dark:border-zinc-700/50 px-3.5 py-1.5 rounded-full text-brand-brown dark:text-zinc-200 font-semibold shadow-sm">
                    Public Communication • Motion Design 🎨
                  </span>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3.5xl font-semibold text-brand-brown dark:text-zinc-100 tracking-tight leading-tight">
                      Public Communication Campaign — Wolbachia Mosquito Technology
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-brand-brown-mid dark:text-zinc-300 font-bold">
                      ROLE: Visual Communication Designer
                    </p>
                  </div>

                  {/* Comprehensive Case Narrative text block */}
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#5C4A3C] dark:text-zinc-300">
                    A strategic, audience-centered public communication campaign designed to educate the general public on Wolbachia mosquito technology. Developed intuitive infographic materials, motion graphics, and animated explainer videos by optimizing information hierarchies to translate complex scientific data into accessible, easily understood visual storytelling.
                  </p>

                  {/* Impact Highlight Stats Banner Box */}
                  <div className="w-full bg-[#E5F5FA] dark:bg-zinc-950/45 border border-[#AEE1F5] dark:border-zinc-800 rounded-2xl p-4 flex items-center gap-3">
                    <span className="text-2xl">🎯</span>
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-xs text-brand-brown dark:text-zinc-200 leading-snug">Public Campaign Impact</span>
                      <span className="font-mono text-[11px] font-semibold text-[#173A66] dark:text-zinc-300">
                        Increased public comprehension of the Wolbachia concept by 75-85%, validated through in-depth post-campaign evaluations across both digital and physical touchpoints.
                      </span>
                    </div>
                  </div>

                  {/* Deliverables Meta Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["Public Communication", "Infographics", "Motion Graphics", "Information Hierarchy"].map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono bg-brand-brown/5 dark:bg-zinc-800 border border-brand-brown/10 dark:border-zinc-700/50 px-2.5 py-1 rounded-full text-brand-brown/75 dark:text-zinc-300">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Direct Action triggers row */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <button
                      onClick={() => {
                        const wp = ALL_PROJECTS.find(p => p.id === 'wolbachia-mosquito');
                        if (wp?.videoUrl) {
                          setActiveVideoUrl(wp.videoUrl);
                        }
                      }}
                      className="px-6 py-3.5 bg-brand-brown text-brand-cream font-mono font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-brand-orange hover:text-white transition-all shadow-sm flex items-center gap-2 cursor-pointer focus:outline-none"
                    >
                      <Play className="w-3.5 h-3.5 fill-current animate-pulse text-[#FFEFA6]" />
                      <span>Watch Motion Video</span>
                    </button>
                    <button
                      onClick={() => {
                        const wp = ALL_PROJECTS.find(p => p.id === 'wolbachia-mosquito');
                        if (wp) {
                          setSelectedProject(wp);
                        }
                      }}
                      className="px-6 py-3.5 bg-transparent border-2 border-brand-brown text-brand-brown font-mono font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-brand-brown hover:text-brand-cream transition-all flex items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <span>View Full Case Study</span>
                      <span>→</span>
                    </button>
                  </div>

                  {/* Interactive Palette Dots overlay */}
                  <div className="flex items-center gap-2 pt-4 border-t border-brand-brown/10 w-full">
                    <span className="font-mono text-[9px] text-brand-brown/40 uppercase tracking-widest">Selected Palette:</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#AEE1F5] border border-brand-brown/10" title="#AEE1F5" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#173A66] border border-brand-brown/10" title="#173A66" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#FEFBE8] border border-brand-brown/10" title="#FEFBE8" />
                  </div>

                </div>

                {/* Right Side Visual Showcase Collage - LAZY MOUNTED via IntersectionObserver */}
                {/* Mencegah browser decode/paint 14+ gambar sekaligus saat page load */}
                <WolbachiaFeaturedVisuals
                  wolbachiaBrosur1={wolbachiaBrosur1}
                  wolbachiaMascot={wolbachiaMascot}
                  wolbachiaLeaflet1={wolbachiaLeaflet1}
                  wolbachiaLeaflet2={wolbachiaLeaflet2}
                  feedImages={[woliFeed1, woliFeed2, woliFeed3, woliFeed4, woliFeed5, woliFeed6, woliFeed7, woliFeed8, woliFeed9, woliFeed10, woliFeed11, woliFeed12]}
                  setActiveVideoUrl={setActiveVideoUrl}
                  setZoomImage={setZoomImage}
                />
              </div>

              {/* BKG GOVERNMENT COLLABORATION CARD */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center bg-gradient-to-br from-[#D4EED4] via-[#F1FAF1] to-brand-cream dark:from-zinc-900/90 dark:via-zinc-950/90 dark:to-zinc-900/90 border-2 border-brand-brown/15 dark:border-zinc-800 p-8 md:p-12 lg:p-14 rounded-[3rem] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(61,43,31,0.08)] transition-all duration-350 relative overflow-hidden group">
                
                {/* Decorative background circle reflection */}
                <div className="absolute top-1/2 left-0 w-80 h-80 bg-white/20 rounded-full blur-3xl -z-10" />

                {/* Left Side: Overlapping Jalu Logo & Premium Tumbler Product Visual Showcase */}
                <div className="lg:col-span-6 order-2 lg:order-1 flex items-center justify-center relative py-6 min-h-[360px] md:min-h-[440px]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Floating mascot banner absolute helper */}
                  <div className="absolute top-2 left-4 bg-[#3E2723] border-2 border-[#FFD537] rounded-all rounded-full px-4 py-1.5 text-xs font-mono font-bold text-white text-center shadow-lg animate-bob-delayed hover:scale-110 hover:-rotate-3 transition-all z-20 flex items-center gap-1.5 select-none cursor-pointer">
                    <span className="text-lg">🐸</span>
                    <span className="text-[#FFEFA6]">Si Jalu Mascot System</span>
                  </div>

                  {/* Collage Wrapper */}
                  <div className="relative w-full max-w-[460px] aspect-[4/3] flex items-center justify-center">
                    
                    {/* Element 1: Big Jalu Logo Canvas (Behind) */}
                    <div 
                      onClick={() => setZoomImage(jaluLogo)}
                      className="absolute left-4 top-8 w-[68%] aspect-square bg-[#3E2723] rounded-[2.5rem] border-4 border-[#FFD537]/30 shadow-2xl p-6 flex flex-col items-center justify-center select-none cursor-zoom-in transform -rotate-6 transition-all duration-500 ease-out hover:scale-[1.05] hover:rotate-[-2deg] active:scale-95 group-hover:shadow-[#3E2723]/30 z-10"
                    >
                      <img loading="lazy" decoding="async" src={jaluLogo} 
                        alt="Desain Jalu Main Logo" 
                        className="max-h-[85%] max-w-[85%] object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)]"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-3 text-[9px] font-mono tracking-widest text-[#FFD537] font-semibold">
                        OFFICIAL JALU LOGO
                      </span>
                    </div>

                    {/* Element 2: Premium Tumbler Si JALUu (Front Overlap) */}
                    <div 
                      onClick={() => setZoomImage(tumblerImg)}
                      className="absolute right-4 bottom-4 w-[54%] aspect-[3/4.2] bg-white dark:bg-zinc-900 rounded-[2rem] border-4 border-[#2E7D32]/20 dark:border-emerald-990/20 shadow-2xl overflow-hidden select-none cursor-zoom-in transform rotate-6 transition-all duration-500 ease-out hover:scale-[1.06] hover:rotate-[2deg] active:scale-95 z-20"
                    >
                      <img loading="lazy" decoding="async" src={tumblerImg} 
                        alt="New Tumbler Si JALUu Product" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-4 pt-12 text-left">
                        <span className="font-mono text-[8.5px] uppercase tracking-wider block font-black text-[#FFD537] leading-none mb-1">
                          ✦ EXCLUSIVE MERCHANDISE
                        </span>
                        <h4 className="font-sans text-[11px] sm:text-xs font-black text-white leading-tight">
                          Premium Tumbler Si Jalu
                        </h4>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Right Side Content (45% size allocation in grid layout) */}
                <div className="lg:col-span-6 order-1 lg:order-2 space-y-6 flex flex-col items-start text-left" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Category Pill Tag */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider bg-white/60 dark:bg-zinc-800/85 border border-brand-brown/10 dark:border-zinc-700/50 px-3.5 py-1.5 rounded-full text-brand-brown dark:text-zinc-200 font-semibold shadow-sm">
                      Educational Design • International Collaboration 🌏
                    </span>
                    <span className="font-sans font-bold text-[9.5px] uppercase tracking-widest px-3 py-1.5 rounded-full bg-[#1B5E20]/15 dark:bg-emerald-950/40 text-[#1B5E20] dark:text-emerald-400 border border-[#1B5E20]/20 dark:border-emerald-900/50 shadow-sm animate-pulse">
                      🌟 BKG Project Highlight
                    </span>
                  </div>

                  <div className="space-y-3">
                    {/* Bandung Kawasaki Gesuidou Project Premium Badge */}
                    <div className="inline-flex items-center gap-1.5 bg-[#3E2723] text-[#FFEFA6] px-4 py-1.5 rounded-xl border border-[#FFEFA6]/20 font-sans font-black text-[9.5px] uppercase tracking-widest shadow-md">
                      <span className="w-1.5 h-1.5 bg-[#FFD537] rounded-full sm:inline-block animate-ping"></span>
                      <span>Bandung Kawasaki Gesuidou Project (BKG Project)</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-brown dark:text-zinc-100 tracking-tight leading-tight uppercase">
                      BKG Project — Si Jalu Educational Book
                    </h3>
                    <p className="font-mono text-[11.5px] uppercase tracking-wider text-brand-brown-mid dark:text-zinc-300 font-black">
                      ROLE: Visual Communication Designer
                    </p>
                  </div>

                  {/* Comprehensive Case Narrative text block */}
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#5C4A3C] dark:text-zinc-300 font-medium">
                    Designed an educational illustrated storybook for an international collaboration between the Bandung City Government and Kawasaki City, Japan. This project simplifies the comprehension of domestic wastewater management for elementary school students through child-friendly and interactive visual stories.
                  </p>

                  {/* Impact Highlight Stats Banner Box */}
                  <div className="w-full bg-[#EAF8EA] dark:bg-zinc-950/45 border border-[#BCDCBC] dark:border-zinc-800 rounded-2xl p-4 flex items-center gap-3 shadow-md">
                    <span className="text-3xl shrink-0">🎯</span>
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-xs text-[#1B5E20] dark:text-emerald-400 uppercase tracking-wider mb-0.5">Educational &amp; Knowledge Impact</span>
                      <span className="font-mono text-[11px] font-semibold text-[#1B5E20] dark:text-zinc-300 leading-relaxed">
                        80% increase in vocabulary comprehension &amp; wastewater management concepts among elementary students during active public campaigns.
                      </span>
                    </div>
                  </div>

                  {/* Deliverables Meta Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Illustration', "Children&apos;s Book", 'International', 'Government'].map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono bg-brand-brown/5 dark:bg-zinc-800 text-brand-brown/75 dark:text-zinc-300 border border-brand-brown/10 dark:border-zinc-700/50 px-2.5 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Direct Action triggers row */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <a
                      href="https://drive.google.com/file/d/1Frvf-zvbIhxfqhNXL5li9H8zse5MJ8JU/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-brand-brown text-brand-cream font-mono font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-brand-orange hover:text-white transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Illustrated Book</span>
                    </a>
                    <button
                      onClick={() => {
                        const project = ALL_PROJECTS.find(p => p.id === 'bandung-kawasaki');
                        if (project) {
                          setSelectedProject(project);
                        }
                      }}
                      className="px-6 py-3.5 bg-transparent border-2 border-brand-brown dark:border-zinc-700 text-brand-brown dark:text-zinc-200 font-mono font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-brand-brown hover:text-brand-cream dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-all flex items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <span>View Full Case Study</span>
                      <span>→</span>
                    </button>
                  </div>

                  {/* Interactive Palette Dots overlay */}
                  <div className="flex items-center gap-2 pt-4 border-t border-brand-brown/10 w-full">
                    <span className="font-mono text-[9px] text-brand-brown/40 uppercase tracking-widest">Selected Palette:</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#479644] border border-brand-brown/10" title="#479644" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#209BD7] border border-brand-brown/10" title="#209BD7" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F3EC38] border border-brand-brown/10" title="#F3EC38" />
                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* VISUAL JOURNEY SECTION (Galeri Momen) - Dipastikan berada SETELAH Featured dan SEBELUM Projects  */}
        <section 
          id="visual-journey" 
          className="cv-auto py-24 px-6 md:px-12 lg:px-24 border-b border-brand-brown/5 bg-brand-cream-light/35 relative overflow-hidden"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          {/* Subtle Dot Grid background matching site style */}
          <div className="absolute inset-0 bg-[radial-gradient(var(--brown-dark)_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.012] pointer-events-none" />

          <div className="max-w-7xl mx-auto text-center space-y-12 relative z-10">
            {/* Header Area */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-xl mx-auto space-y-2.5"
            >
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-brand-orange font-bold block">
                ✦ VISUALS
              </span>
              <h2 className="font-display text-3xl sm:text-4.5xl md:text-5xl font-extrabold tracking-tight text-brand-brown leading-tight">
                Moment Gallery
              </h2>
              <p className="font-sans text-xs sm:text-sm md:text-base text-brand-brown-mid/70 leading-relaxed font-semibold">
                A visual journey of academic and professional milestones and achievements.
              </p>
            </motion.div>

            {/* 3D Coverflow Carousel Container */}
            <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center">
              
              {/* Swipeable Motion Drag Container */}
              <motion.div 
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -60) {
                    setActiveJourney((prev) => (prev + 1) % visualJourneyData.length);
                  } else if (info.offset.x > 60) {
                    setActiveJourney((prev) => (prev - 1 + visualJourneyData.length) % visualJourneyData.length);
                  }
                }}
                className="w-full relative h-[420px] md:h-[510px] overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
                style={{ perspective: 1200 }}
              >
                {visualJourneyData.map((item, idx) => {
                  const getNormalizedJourneyOffset = (index: number) => {
                    let diff = index - activeJourney;
                    const half = Math.floor(visualJourneyData.length / 2);
                    while (diff > half) diff -= visualJourneyData.length;
                    while (diff < -half) diff += visualJourneyData.length;
                    return diff;
                  };

                  const offset = getNormalizedJourneyOffset(idx);
                  const absOffset = Math.abs(offset);
                  
                  // Responsiveness visibility logic
                  const isVisible = isMobile ? absOffset <= 1 : absOffset <= 2;
                  if (!isVisible) return null;

                  // Positions calculation
                  let translateX = 0;
                  let rotateY = 0;
                  let scale = 1;
                  let zIndex = 10;
                  let opacity = 1;
                  let blur = "blur(0px)";

                  if (offset === 0) {
                    translateX = 0;
                    rotateY = 0;
                    scale = 1;
                    zIndex = 40;
                    opacity = 1;
                    blur = "blur(0px)";
                  } else if (offset === -1) {
                    translateX = isMobile ? -140 : -260;
                    rotateY = isMobile ? 12 : 32;
                    scale = isMobile ? 0.8 : 0.82;
                    zIndex = 30;
                    opacity = isMobile ? 0.45 : 0.65;
                    blur = "blur(1.5px)";
                  } else if (offset === 1) {
                    translateX = isMobile ? 140 : 260;
                    rotateY = isMobile ? -12 : -32;
                    scale = isMobile ? 0.8 : 0.82;
                    zIndex = 30;
                    opacity = isMobile ? 0.45 : 0.65;
                    blur = "blur(1.5px)";
                  } else if (offset === -2) {
                    translateX = -430;
                    rotateY = 45;
                    scale = 0.68;
                    zIndex = 20;
                    opacity = 0.25;
                    blur = "blur(2.5px)";
                  } else if (offset === 2) {
                    translateX = 430;
                    rotateY = -45;
                    scale = 0.68;
                    zIndex = 20;
                    opacity = 0.25;
                    blur = "blur(2.5px)";
                  }

                  return (
                    <motion.div
                      key={item.id}
                      style={{
                        transformStyle: "preserve-3d",
                        zIndex,
                      }}
                      animate={{
                        x: translateX,
                        scale,
                        rotateY,
                        opacity,
                        filter: blur,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 160,
                        damping: 22,
                      }}
                      onClick={() => {
                        if (offset === 0) {
                          setZoomImage(resolveStickerImage(item.imageUrl));
                        } else {
                          setActiveJourney(idx);
                        }
                      }}
                      className={`absolute rounded-[2.5rem] bg-brand-cream border-[5px] border-white/95 shadow-xl overflow-hidden select-none transition-shadow duration-350 ${
                        isMobile ? 'w-[280px] h-[370px]' : 'w-[325px] h-[435px]'
                      } ${offset === 0 ? 'shadow-[0_25px_50px_rgba(61,43,31,0.22)] ring-1 ring-brand-brown/10 cursor-zoom-in' : 'shadow-lg shadow-black/10 cursor-pointer'}`}
                    >
                      <div className="w-full h-full relative">
                        <img loading="lazy" decoding="async" src={resolveStickerImage(item.imageUrl)}
                          alt={item.title}
                          className="w-full h-full object-cover select-none"
                          draggable="false"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Perfect gradient overlay for dark contrast readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent pointer-events-none" />

                        {/* Description content */}
                        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col items-start text-left pointer-events-none select-none">
                          <span className="font-mono text-[9px] font-black uppercase tracking-widest bg-brand-orange text-white px-2.5 py-1 rounded-full shadow-xs mb-2.5">
                            {item.category}
                          </span>
                          <h4 className="font-display font-extrabold text-[#FAF6F0] leading-snug text-sm sm:text-base tracking-tight mb-1">
                            {item.title}
                          </h4>
                          <p className="font-sans text-[10.5px] sm:text-[11px] text-[#FAF6F0]/85 leading-relaxed font-normal line-clamp-3">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Navigation Arrows (Sides overlays, pointerEvents: "auto") */}
              <div className="absolute top-[40%] -translate-y-1/2 inset-x-0 flex justify-between px-1 md:px-5 pointer-events-none z-50">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveJourney((prev) => (prev - 1 + visualJourneyData.length) % visualJourneyData.length);
                  }}
                  className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/85 hover:bg-white border border-brand-brown/10 flex items-center justify-center text-brand-brown hover:text-brand-orange shadow-md transition-all duration-300 pointer-events-auto cursor-pointer focus:outline-none"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveJourney((prev) => (prev + 1) % visualJourneyData.length);
                  }}
                  className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/85 hover:bg-white border border-brand-brown/10 flex items-center justify-center text-brand-brown hover:text-brand-orange shadow-md transition-all duration-300 pointer-events-auto cursor-pointer focus:outline-none"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Dots Indicator */}
              <div className="flex justify-center items-center gap-2.5 mt-8 select-none">
                {visualJourneyData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveJourney(idx)}
                    className={`h-2.5 rounded-full transition-all duration-350 cursor-pointer focus:outline-none ${
                      idx === activeJourney 
                        ? 'w-7 bg-brand-orange shadow-xs' 
                        : 'w-2.5 bg-brand-brown/20 hover:bg-brand-brown/40'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section 
          id="projects" 
          className="cv-auto py-24 px-6 md:px-12 lg:px-24 border-b border-brand-brown/5 bg-brand-cream relative scroll-mt-20 overflow-hidden"
        >
          {/* Decorative subtle visual grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(var(--brown-dark)_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.012] pointer-events-none" />

          <div className="max-w-7xl mx-auto space-y-12">
            
            {/* SECTION HEADER */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-brand-brown/10 w-full"
            >
              <div className="space-y-2 text-left">
                <span className="font-mono text-xs uppercase tracking-widest text-brand-orange font-semibold block">
                  ✦ Full Portfolio
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-none text-brand-brown">
                  All <span className="text-brand-gold italic font-normal">Work</span>
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#5C4A3C]/80 dark:text-zinc-300 max-w-xl">
                  Across UI/UX, Branding, Public Communication, and Editorial design systems.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase text-brand-brown/40 dark:text-zinc-500 self-start md:self-end">
                {ALL_PROJECTS.length} designs catalogued
              </span>
            </motion.div>

            {/* INTERACTIVE ROUTED FILTER TABS */}
            <div className="flex flex-wrap items-center gap-2 pb-2" id="project-filters">
              {['All', 'UI/UX', 'Branding & Identity', 'Public Communication', 'Editorial'].map((category) => {
                const isActive = selectedProjectCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedProjectCategory(category)}
                    className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 focus:outline-none cursor-pointer ${
                      isActive
                        ? 'bg-brand-gold text-brand-brown shadow-md scale-102 border-transparent'
                        : 'bg-transparent text-brand-brown/70 dark:text-zinc-300 border-2 border-brand-brown/15 dark:border-zinc-800 hover:border-brand-brown dark:hover:border-zinc-500 hover:text-brand-brown dark:hover:text-white'
                    }`}
                    aria-label={`Show ${category} projects`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* PROJECTS MULTI-COLUMN INTERACTION GRID */}
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4"
              id="projects-grid"
            >
              <AnimatePresence mode="popLayout">
                {ALL_PROJECTS
                  .filter(project => selectedProjectCategory === 'All' || project.category === selectedProjectCategory)
                  .map((project) => {
                    const hasVisualShowcase = !!project.featuredImage || (project.previewThumbnails && project.previewThumbnails.length > 0);
                    return (
                      <motion.article
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className={`bg-brand-cream-dark/30 dark:bg-zinc-900/30 hover:bg-white dark:hover:bg-zinc-800 rounded-3xl border border-brand-brown/10 dark:border-zinc-800 p-6 flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(61,43,31,0.06)] transition-all duration-350 relative overflow-hidden group cursor-pointer ${
                          hasVisualShowcase ? 'md:col-span-2 md:flex-row md:items-stretch gap-6' : ''
                        }`}
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      >
                        {/* Dynamic Top accent color bar */}
                        <div 
                          className="absolute top-0 left-0 right-0 h-1.5"
                          style={{ backgroundColor: project.colorAccent }}
                        />

                        {/* Sisi Kiri: Teks Informasi */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="space-y-4">
                            {/* Category and aesthetic indicator badge */}
                            <div className="flex items-center justify-between gap-2 pt-2">
                              <span 
                                className="text-[9px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full border"
                                style={{ 
                                  backgroundColor: `${project.colorAccent}15`, 
                                  color: project.colorAccent === '#FFD537' ? '#D49603' : project.colorAccent,
                                  borderColor: `${project.colorAccent}35`
                                }}
                              >
                                {project.category}
                              </span>
                              {project.id === 'ui-ux-project' ? (
                                <img loading="lazy" decoding="async" src={logoDerisPutih} 
                                  alt="Deris Active Product Logo" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#2E5A88]/20 bg-black p-1 shadow-md transition-transform duration-300 hover:scale-[1.08]"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'wolbachia-mosquito' ? (
                                <img loading="lazy" decoding="async" src={wolbachiaMascot} 
                                  alt="Maskot Wolbachia Mosquito" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#3574BB]/20 bg-white p-1 shadow-md transition-transform duration-300 hover:scale-[1.08]"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (project.id === 'bandung-kiwari' || project.id === 'bandung-kawasaki') ? (
                                <img loading="lazy" decoding="async" src={jaluLogo} 
                                  alt="Logo Bandung Kawasaki" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#3E2723]/20 bg-white p-1 shadow-md transition-transform duration-300 hover:scale-[1.08]"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'teras-cikapundung' ? (
                                <img loading="lazy" decoding="async" src={resolveLogoImage(project.logoUrl)} 
                                  alt="Logo Cikapundung" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#2E7D32]/20 bg-white p-1 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'deris-startup' ? (
                                <img loading="lazy" decoding="async" src={resolveLogoImage(project.logoUrl) || derisImg} 
                                  alt="Logo Deris" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#FFD537]/30 bg-[#000000] p-2.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'seruni-vco' ? (
                                <img loading="lazy" decoding="async" src={resolveLogoImage(project.logoUrl)} 
                                  alt="Logo Seruni VCO" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#518F50]/20 bg-white p-2.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'mocca-friends' ? (
                                <img loading="lazy" decoding="async" src={resolveLogoImage(project.logoUrl)} 
                                  alt="Logo Mocca Friends" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#F05223]/25 bg-white p-1.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'putra-buluh' ? (
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.logoUrl)} 
                                  alt="Logo Putra Buluh" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#EF7D24]/25 bg-white p-1.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1 block"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'smpn2-margahayu' ? (
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.logoUrl)} 
                                  alt="Logo SMPN 2 Margahayu" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#0661C4]/25 bg-white p-1.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1 block"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'iket-sunda' ? (
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.logoUrl || '')} 
                                  alt="Box Packaging Iket Sunda" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#3574BB]/25 bg-white p-1.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1 block"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'antaboga' ? (
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.logoUrl || '')} 
                                  alt="Logo Antaboga" 
                                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl border border-[#CC7878]/25 bg-white p-1.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1 block"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'poster-collection' ? (
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.logoUrl || '')} 
                                  alt="Koleksi Poster Kontemporer" 
                                  className="w-24 h-36 object-cover rounded-xl border border-[#6B4226]/25 bg-white p-1 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1 block"
                                  referrerPolicy="no-referrer"
                                />
                              ) : project.id === 'sticker-pack-merch' ? (
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.logoUrl || '')} 
                                  alt="Sticker Pack Merchandising" 
                                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-xl border border-[#E07A5F]/25 bg-white p-1.5 shadow-md transition-all duration-300 hover:scale-[1.08] group-hover:scale-[1.12] group-hover:-translate-y-1 block"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.colorAccent }} />
                              )}
                            </div>

                            {/* Titles and Context */}
                            <div className="space-y-1">
                              <h3 className="font-display font-medium text-lg text-brand-brown dark:text-zinc-100 leading-snug group-hover:text-brand-orange transition-colors text-left font-semibold">
                                {project.title}
                              </h3>
                              <p className="font-sans italic text-xs text-brand-brown-mid/80 dark:text-zinc-300 font-medium text-left">
                                {project.role}
                              </p>
                            </div>

                            {/* Multi-line Description with custom text clamp */}
                            <p className="font-sans text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed line-clamp-3 text-left">
                              {project.description}
                            </p>

                            {/* Standout Compelling Impact stats metric */}
                            <div className="bg-brand-cream/50 dark:bg-zinc-950/40 border border-brand-brown/5 dark:border-zinc-800 rounded-xl p-3 flex items-center gap-2.5">
                              <span className="text-sm shrink-0">🎯</span>
                              <span className="font-sans font-bold text-[11px] text-[#A06C18] dark:text-brand-gold text-left">
                                {project.impact}
                              </span>
                            </div>
                          </div>

                          {/* Card Footer tags and action buttons */}
                          <div className="space-y-4 pt-4 border-t border-brand-brown/5 dark:border-zinc-800 mt-5">
                            {/* Miniature Tag list */}
                            <div className="flex flex-wrap gap-1">
                              {project.tags.map((tag, idx) => (
                                <span 
                                  key={idx} 
                                  className="text-[8px] font-mono font-bold uppercase bg-brand-brown-mid dark:bg-zinc-800 text-[#FAF6F0] dark:text-zinc-200 px-2 py-0.5 rounded border dark:border-zinc-700/50"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {/* Dynamic Trigger actionable bottom bar */}
                            <div className="pt-2 text-left">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedProject(project);
                                }}
                                className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-brand-brown dark:text-zinc-200 uppercase tracking-widest hover:text-brand-orange group/btn transition-colors cursor-pointer focus:outline-none"
                              >
                                <span>{project.id === 'ui-ux-project' ? 'Explore Case Study' : 'Explore Case Study'}</span>
                                <span className="group-hover/btn:translate-x-1.5 transition-transform duration-250">➔</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Sisi Kanan: Visual Showcase Area (Asimetris) */}
                        {hasVisualShowcase && (
                          <div 
                            className={`w-full md:w-[240px] lg:w-[280px] shrink-0 relative overflow-hidden flex items-center justify-center p-3 rounded-2xl bg-brand-cream-dark/20 border border-brand-brown/5 mt-4 md:mt-0 select-none ${
                              project.featuredImage 
                                ? "h-80 md:h-auto self-stretch" 
                                : "h-auto self-center"
                            }`}
                          >
                            {project.featuredImage ? (
                              /* KASUS WOLBACHIA: Single visual panel besar */
                              <div className="w-full h-full relative rounded-xl overflow-hidden shadow-sm">
                                <img loading="lazy" decoding="async" src={resolveStickerImage(project.featuredImage)}
                                  alt={project.title}
                                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] rounded-xl"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                                <div className="absolute inset-0 ring-1 ring-black/5 rounded-xl pointer-events-none" />
                                <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-[#3574BB] border border-[#3574BB]/20 text-[7.5px] font-mono tracking-widest uppercase font-extrabold py-0.5 px-1.5 rounded shadow-sm">
                                  Dokumentasi Luring
                                </span>
                              </div>
                            ) : project.previewThumbnails && project.previewThumbnails.length >= 2 ? (
                              /* KASUS BANDUNG KAWASAKI: Dibagi 2 Atas Bawah (Vertikal) */
                              <div className="relative w-full flex flex-col gap-3 py-1 select-none">
                                {/* Foto Pertama */}
                                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border-[3px] border-white bg-white shadow-md transition-all duration-300 ease-out group-hover:scale-[1.02] group-hover:shadow-lg">
                                  <img loading="lazy" decoding="async" src={resolveStickerImage(project.previewThumbnails[0])} 
                                    alt="Dokumentasi Implementasi 1" 
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                                {/* Foto Kedua */}
                                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border-[3px] border-white bg-white shadow-md transition-all duration-300 ease-out group-hover:scale-[1.02] group-hover:shadow-lg">
                                  <img loading="lazy" decoding="async" src={resolveStickerImage(project.previewThumbnails[1])} 
                                    alt="Dokumentasi Implementasi 2" 
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              </div>
                            ) : null}
                          </div>
                        )}

                      </motion.article>
                    );
                  })}
              </AnimatePresence>
            </motion.div>

          </div>
        </section>

        {/* Elegant Wavy Transition from projects to about */}
        <div className="relative w-full overflow-hidden leading-[0] bg-brand-cream-dark/60 dark:bg-zinc-900/40 pointer-events-none select-none">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="relative block w-full h-10 text-[#FAF6F0] dark:text-zinc-950 fill-current">
            <path d="M0,0 Q300,50 600,20 T1200,40 L1200,0 L0,0 Z" />
          </svg>
        </div>

        {/* ABOUT & DESIGNER INTUITION SECTION */}
        <section 
          id="about" 
          className="cv-auto py-24 px-6 md:px-12 lg:px-24 border-b border-brand-brown/5 bg-brand-cream-dark/60 dark:bg-zinc-900/40 relative scroll-mt-20 overflow-hidden"
        >
          {/* Subtle Dynamic grid backgrounds */}
          <div className="absolute inset-x-0 bottom-0 top-[60%] bg-[linear-gradient(rgba(61,43,31,0.015)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: 40% Width Allocation - Illustrated Profile Cards */}
            <div className="lg:col-span-5 space-y-6 flex flex-col items-center lg:items-stretch text-center">
              
              {/* Clean Vertical Portrait Frame with ultra-thin border & elegant drop shadow */}
              <div className="relative w-80 h-[420px] sm:w-[350px] sm:h-[460px] group overflow-visible mx-auto transition-all duration-300">
                
                {/* Subtle, semi-transparent technical grid pattern directly behind the photo frame as a background layer */}
                <div 
                  className="absolute -inset-8 -z-20 rounded-3xl opacity-[0.35] dark:opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(163, 137, 89, 0.12) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(163, 137, 89, 0.12) 1px, transparent 1px)
                    `,
                    backgroundSize: '16px 16px',
                  }}
                />

                {/* Sleek, ultra-thin vertical metallic accent lines with fine nodes for a premium executive feel */}
                <div className="absolute top-[-30px] bottom-[-30px] left-[-8px] w-[1px] bg-gradient-to-b from-transparent via-[#B5945B]/60 dark:via-[#D4AF37]/50 to-transparent -z-10 pointer-events-none" />
                <div className="absolute top-[-50px] bottom-[-15px] right-[-8px] w-[1px] bg-gradient-to-b from-transparent via-[#B5945B]/50 dark:via-[#D4AF37]/45 to-transparent -z-10 pointer-events-none" />
                
                {/* Tech node indicator dots on the metallic lines */}
                <div className="absolute left-[-10px] top-[25%] w-[5px] h-[5px] rounded-full bg-[#B5945B] dark:bg-[#D4AF37] border border-white dark:border-zinc-900 pointer-events-none -z-10 shadow-sm" />
                <div className="absolute right-[-10px] bottom-[35%] w-[5px] h-[5px] rounded-full bg-[#B5945B] dark:bg-[#D4AF37] border border-white dark:border-zinc-900 pointer-events-none -z-10 shadow-sm" />

                {/* Inner Saniy Avatar container with ultra-thin border & elegant drop shadow matching hero style */}
                <div className="absolute inset-0 bg-[#FEFBF4] dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800/60 rounded-2xl shadow-[0_20px_50px_rgba(53,34,20,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden transition-all duration-500 group-hover:shadow-[0_25px_60px_rgba(53,34,20,0.16)] group-hover:scale-[1.01]">
                  <img loading="lazy" decoding="async" src={saniyAvatar2} 
                    alt="Saniy Faza Fadhilah Profile Portrait" 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                    referrerPolicy="no-referrer"
                    draggable="false"
                  />
                  {/* Elegant warm golden lighting overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-brown/40 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-brand-gold/5 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 pointer-events-none" />
                </div>
              </div>

              {/* Horizontally distributed fun fact blocks */}
              <div className="grid grid-cols-3 gap-3 w-full max-w-sm sm:max-w-md mx-auto">
                
                {/* Fact 1 */}
                <div className="bg-white dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 p-3 rounded-2xl flex flex-col justify-center items-center text-center shadow-sm hover:border-brand-gold duration-200">
                  <span className="text-lg">📍</span>
                  <span className="font-sans font-bold text-[9px] text-brand-brown dark:text-zinc-200 mt-1">Bandung, ID</span>
                </div>

                {/* Fact 2 */}
                <div className="bg-white dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 p-3 rounded-2xl flex flex-col justify-center items-center text-center shadow-sm hover:border-brand-gold duration-200">
                  <span className="text-lg">🌏</span>
                  <span className="font-sans font-bold text-[9px] text-brand-brown dark:text-zinc-200 mt-1">Open Remote</span>
                </div>

                {/* Fact 3 */}
                <div className="bg-white dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 p-3 rounded-2xl flex flex-col justify-center items-center text-center shadow-sm hover:border-brand-gold duration-200">
                  <span className="text-lg">🎨</span>
                  <span className="font-sans font-bold text-[9px] text-brand-brown dark:text-zinc-200 mt-1">2+ Years Exp</span>
                </div>

              </div>

            </div>

            {/* Right Side: 60% Width Allocation - Narrative and Core Focuses */}
            <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
              
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-brand-orange font-bold block">
                  ✦ About Me
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-none text-brand-brown dark:text-zinc-100">
                  Where Design Meets <br />
                  <span className="text-brand-gold italic font-normal">Strategy & Impact</span>
                </h2>
              </div>

              {/* Strictly matching requested bio details */}
              <div className="space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#5C4A3C]/95 dark:text-zinc-300">
                <p>
                  I&apos;m a Visual Communication Design graduate from Universitas Teknologi Bandung with a GPA of 3.79 (Cum Laude) and a full scholarship — driven by the belief that good design should not only look beautiful, but solve real problems and create measurable value.
                </p>
                <p>
                  My work spans UI/UX design, brand identity systems, information design, and editorial design. I approach every project by combining analytical thinking with visual intuition — asking &apos;who is this for?&apos; before &apos;what does this look like?&apos;
                </p>
                <p>
                  I&apos;ve led teams, collaborated internationally, and delivered projects for government institutions, startups, and cultural organizations. Every project I take on, I give my full creative and strategic commitment.
                </p>
              </div>

              {/* Horizontal Interests strip with mobile scroll protection */}
              <div className="space-y-3 pt-2 w-full">
                <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown/40 font-bold block">
                  // Specialized Creative Pursuits
                </span>
                
                {/* Horizontal scroll container with hidden scrollbar classes */}
                <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none w-full max-w-full">
                  {[
                    { label: 'UI/UX Design', emoji: '🎨' },
                    { label: 'UX Research', emoji: '🔍' },
                    { label: 'Brand Strategy', emoji: '🖊️' },
                    { label: 'Motion Design', emoji: '✨' },
                    { label: 'Editorial Design', emoji: '📚' },
                    { label: 'Impact Design', emoji: '🌱' }
                  ].map((interest, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-1.5 bg-white dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 px-4 py-2 rounded-full shadow-sm shrink-0 hover:border-brand-gold select-none"
                    >
                      <span>{interest.emoji}</span>
                      <span className="font-sans font-bold text-[11px] text-brand-brown dark:text-zinc-200 whitespace-nowrap">{interest.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Call to Action and Direct Trigger Button */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full border-t border-brand-brown/10 mt-2">
                <span className="font-sans font-medium text-xs sm:text-sm text-brand-brown-mid dark:text-zinc-300 italic leading-relaxed py-1.5">
                  Let&apos;s create something meaningful together ➔
                </span>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="px-6 py-3 bg-brand-gold hover:bg-brand-orange text-brand-brown hover:text-white font-mono font-bold text-[10px] uppercase tracking-widest rounded-full transition-all duration-300 shadow-md text-center cursor-pointer"
                >
                  Get In Touch
                </button>
              </div>

            </div>

          </div>
        </section>

                {/* Elegant Wavy Transition from about to contact */}
        <div className="relative w-full overflow-hidden leading-[0] bg-gradient-to-r from-[#3D2B1F] to-[#6B4226] pointer-events-none select-none">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="relative block w-full h-12 text-[#E8E2D9] dark:text-[#18181b] fill-current">
            <path d="M0,40 Q300,10 600,35 T1200,15 L1200,60 L0,60 Z" />
          </svg>
        </div>

        {/* CONTACT SECTION */}
        <section 
          id="contact" 
          className="cv-auto py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-br from-[#3D2B1F] to-[#6B4226] text-[#FAF6F0] relative overflow-hidden scroll-mt-20"
        >
          {/* Subtle warm decorative background light source */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto space-y-16 text-center relative z-10">
            
            {/* TOP TITLE AREA */}
            <div className="space-y-4 max-w-2xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-gold font-bold block">
                ✦ Let&apos;s Connect
              </span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-none text-white">
                Ready to work <br />
                <span className="text-brand-gold italic font-normal">together?</span>
              </h2>
              <p className="font-sans text-sm md:text-base text-white/70 leading-relaxed">
                I&apos;m currently open to full-time opportunities, freelance projects, and creative collaborations. Let&apos;s build something meaningful.
              </p>
            </div>

            {/* CONTACT CARDS ROW */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center items-stretch">
              
              {/* Card 1: Email */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-brand-gold/35 rounded-2xl p-6 md:p-8 flex flex-col justify-between items-center text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(212,150,3,0.15)] group">
                <div className="space-y-4 w-full">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-xl text-brand-gold shadow-sm shrink-0 mb-2 mx-auto">
                    ✉️
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-brand-gold font-extrabold block">Send a message</span>
                    <h3 className="font-display font-bold text-base text-white">Email Inquiry</h3>
                  </div>
                  <p className="font-sans text-xs text-white/80 break-all select-all font-semibold font-mono">
                    saniyfaza@gmail.com
                  </p>
                </div>
                <div className="pt-6 w-full">
                  <a 
                    href="mailto:saniyfaza@gmail.com"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-brand-gold hover:bg-white text-brand-brown font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer"
                  >
                    <span>Email Me</span>
                    <span>➔</span>
                  </a>
                </div>
              </div>

              {/* Card 2: WhatsApp */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-brand-gold/35 rounded-2xl p-6 md:p-8 flex flex-col justify-between items-center text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(212,150,3,0.15)] group">
                <div className="space-y-4 w-full">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-xl text-brand-gold shadow-sm shrink-0 mb-2 mx-auto animate-pulse">
                    💬
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-brand-gold font-extrabold block">Chat directly</span>
                    <h3 className="font-display font-bold text-base text-white">Direct Line</h3>
                  </div>
                  <p className="font-sans text-xs text-white/80 select-all font-semibold font-mono">
                    +62 896-0965-7538
                  </p>
                </div>
                <div className="pt-6 w-full">
                  <a 
                    href="https://wa.me/6289609657538"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-brand-gold hover:bg-white text-brand-brown font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer"
                  >
                    <span>WhatsApp</span>
                    <span>➔</span>
                  </a>
                </div>
              </div>

              {/* Card 3: LinkedIn */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-brand-gold/35 rounded-2xl p-6 md:p-8 flex flex-col justify-between items-center text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(212,150,3,0.15)] group">
                <div className="space-y-4 w-full">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-sm font-black text-brand-gold shadow-sm shrink-0 mb-2 mx-auto font-mono">
                    in
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-brand-gold font-extrabold block">Connect professionally</span>
                    <h3 className="font-display font-bold text-base text-white">LinkedIn Space</h3>
                  </div>
                  <p className="font-sans text-xs text-white/80 select-all font-semibold font-mono">
                    linkedin.com/in/saniyfaza
                  </p>
                </div>
                <div className="pt-6 w-full">
                  <a 
                    href="https://www.linkedin.com/in/saniyfaza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-brand-gold hover:bg-white text-brand-brown font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer"
                  >
                    <span>View Profile</span>
                    <span>➔</span>
                  </a>
                </div>
              </div>

            </div>

            {/* BOTTOM Pulsing indicator strip */}
            <div className="inline-flex items-center justify-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-full select-none">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#D49603]">
                Currently available for opportunities
              </span>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer id="footer" className="bg-[#1C120A] text-zinc-300 border-t border-white/5 py-12 px-6 md:px-12 lg:px-24 w-full">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="flex flex-col md:flex-row justify-between items-center md:items-center gap-8 pb-8 border-b border-white/5">
            {/* Left Portion of Footer */}
            <div className="text-center md:text-left space-y-1.5">
              <h4 className="font-display font-black text-lg text-white tracking-tight">Saniy Faza Fadhilah</h4>
              <p className="font-mono text-[10px] uppercase text-zinc-400">Visual & UX Designer · Bandung</p>
            </div>

            {/* Center Navigation Links */}
            <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
              {[
                { name: 'About', id: 'about' },
                { name: 'Projects', id: 'projects' },
                { name: 'Experience', id: 'experience' },
                { name: 'Contact', id: 'contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300 hover:text-brand-gold transition-colors cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Right Social Icon Quicklinks */}
            <div className="flex items-center gap-4">
              <a 
                href="https://www.linkedin.com/in/saniyfaza" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-brand-gold hover:border-transparent hover:text-[#1C120A] transition-all duration-300"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://www.instagram.com/saniyfaza" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-brand-gold hover:border-transparent hover:text-[#1C120A] transition-all duration-300"
                title="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="mailto:saniyfaza@gmail.com" 
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-brand-gold hover:border-transparent hover:text-[#1C120A] transition-all duration-300"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/6289609657538" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-brand-gold hover:border-transparent hover:text-[#1C120A] transition-all duration-300"
                title="WhatsApp Chat"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Bottom Bar Segment */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[9px] font-mono text-zinc-400">
            <span>
              &copy; 2026 Saniy Faza Fadhilah &middot; Designed &amp; Built with &hearts; from Bandung
            </span>
            <span className="uppercase tracking-widest text-zinc-500">
              Refined Craftsmanship
            </span>
          </div>

        </div>
      </footer>

      {/* PROJECT DETAILS MODAL SELECTOR DRAWER */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-hidden" key="project-drawer-container">
            {/* Backdrop with blur effect */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[#1C120A]/60 backdrop-blur-md cursor-pointer"
            />
            
            {/* Drawer sheet container sliding in from right */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className={`fixed inset-y-0 right-0 w-full ${['ui-ux-project', 'wolbachia-mosquito', 'bandung-kiwari', 'bandung-kawasaki', 'teras-cikapundung', 'deris-startup', 'seruni-vco', 'mocca-friends', 'putra-buluh', 'iket-sunda', 'smpn2-margahayu', 'antaboga', 'poster-collection', 'sticker-pack-merch'].includes(selectedProject.id) ? 'md:max-w-4xl sm:max-w-2xl' : 'sm:max-w-xl'} bg-brand-cream border-l border-brand-brown/10 z-50 flex flex-col justify-between shadow-2xl overflow-hidden`}
            >
              {/* Drawer Header */}
              <div className="p-6 md:p-8 border-b border-brand-brown/10 bg-brand-cream-dark/30 flex items-center justify-between">
                <div className="space-y-1 text-left">
                  <span 
                    className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-gold/15 text-brand-brown border border-brand-gold/30"
                  >
                    Project Details &middot; {selectedProject.category}
                  </span>
                  <h3 className="font-display font-medium text-xl text-brand-brown tracking-tight mt-1">
                    Design Case Study Capsule
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2.5 rounded-full bg-brand-brown/5 text-brand-brown hover:bg-brand-orange hover:text-white hover:rotate-90 transition-all duration-300 cursor-pointer focus:outline-none"
                  aria-label="Close Case Study Details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Scrollable Body Content */}
              {selectedProject.id === 'ui-ux-project' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto">
                  {/* Visual Header Banner Card for UI/UX Project */}
                  <div 
                    className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[200px] shadow-md border border-brand-brown/5"
                    style={{ 
                      background: `linear-gradient(135deg, #2E5A88 0%, #1a3c61 100%)` 
                    }}
                  >
                    {/* Glowing background art */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
                    
                    {/* Flowing decorative background with the brand Logo Deris Putih.png as watermark */}
                    <div className="absolute top-4 right-4 w-28 h-28 select-none pointer-events-none animate-bob">
                      <img loading="lazy" decoding="async" src={logoDerisPutih} alt="Watermark" className="w-full h-full object-contain rounded-2xl" referrerPolicy="no-referrer" />
                    </div>

                    <div className="space-y-2 relative z-10 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#90caf9] font-bold bg-[#1565c0]/40 px-2.5 py-1 rounded">
                          {selectedProject.category}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffe082] font-bold bg-[#ff8f00]/30 px-2.5 py-1 rounded">
                          ✦ Premium Case Study
                        </span>
                      </div>
                      <h4 className="font-display font-black text-2xl md:text-3.5xl tracking-tight leading-tight text-white">
                        Platform Deris Startup
                      </h4>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-blue-200">
                        Role: {selectedProject.role}
                      </p>
                    </div>
                  </div>

                  {/* Section Description & Challenges */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-brand-cream-dark/30 p-6 rounded-3xl border border-brand-brown/10">
                    <div className="space-y-3 text-left">
                      <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#2E5A88] font-extrabold flex items-center gap-2">
                        <span className="p-1 rounded-full bg-[#2E5A88]/10 text-[#2E5A88]"><Sparkles className="w-3.5 h-3.5" /></span>
                        <span>Description &amp; System</span>
                      </h5>
                      <p className="font-sans text-xs leading-relaxed text-[#5C4A3C] dark:text-zinc-300">
                        {selectedProject.description}
                      </p>
                    </div>
                    
                    <div className="space-y-3 text-left border-t md:border-t-0 md:border-l border-brand-brown/10 pt-4 md:pt-0 md:pl-6">
                      <h5 className="font-mono text-[10px] uppercase tracking-wider text-brand-orange font-extrabold flex items-center gap-2">
                        <span className="p-1 rounded-full bg-brand-orange/10 text-brand-orange">🎯</span>
                        <span>UX Challenge</span>
                      </h5>
                      <p className="font-sans text-xs leading-relaxed text-[#5C4A3C]/95 dark:text-zinc-300">
                        Transforming complex, multi-layered startup business models into intuitive and high-converting digital experiences. Our focus centered on user navigation, optimizing visual screen-space density, and minimizing micro-friction at every layer of interaction.
                      </p>
                    </div>
                  </div>

                  {/* Section Architecture & Flow */}
                  <div className="space-y-4 text-left">
                    <div className="flex items-center justify-between">
                      <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-2">
                        <span className="text-brand-orange">✦</span>
                        <span>System Architecture &amp; Flowchart</span>
                      </h5>
                      <span className="text-[10px] font-mono text-[#2E5A88] bg-[#2E5A88]/5 px-2.5 py-1 rounded-lg border border-[#2E5A88]/10 font-bold">
                        Flowchart Deris-01.png
                      </span>
                    </div>

                    <div className="bg-brand-cream-dark/20 rounded-3xl border border-brand-brown/15 p-4 md:p-6 shadow-sm overflow-hidden group/flow relative">
                      <div className="relative overflow-hidden rounded-2xl border border-brand-brown/10 bg-white shadow-inner max-h-[350px] md:max-h-[450px] flex items-center justify-center">
                        <img loading="lazy" decoding="async" src={flowchartImg} 
                          alt="System Flowchart" 
                          className="max-w-full max-h-[350px] md:max-h-[450px] object-contain transition-transform duration-500 group-hover/flow:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#3D2B1F]/30 opacity-0 group-hover/flow:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                          <button 
                            onClick={() => setZoomImage(flowchartImg)}
                            className="bg-[#FAF6F0] text-brand-brown font-mono font-bold text-xs py-3 px-6 rounded-full shadow-lg transform translate-y-4 group-hover/flow:translate-y-0 transition-all duration-300 cursor-pointer"
                          >
                            🔍 Zoom &amp; Inspect Map
                          </button>
                        </div>
                      </div>
                      
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#5C4A3C]/90">
                        <div className="bg-white p-3.5 rounded-2xl border border-brand-brown/10 shadow-sm">
                          <strong className="text-[#2E5A88] block mb-1 font-mono uppercase text-[9px] tracking-wider">📐 Dynamic Transition Flow</strong>
                          Mapping all interaction transitions of the system to secure high performance during the subsequent frontend implementation phase.
                        </div>
                        <div className="bg-white p-3.5 rounded-2xl border border-brand-brown/10 shadow-sm">
                          <strong className="text-[#2E5A88] block mb-1 font-mono uppercase text-[9px] tracking-wider">🔗 Unified User Loops</strong>
                          Establishing cohesive behavioral feedback loops, preventing dead-ends or redundant form submissions.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section Design / Wireframe */}
                  <div className="space-y-4 text-left">
                    <div className="flex items-center justify-between">
                      <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-2">
                        <span className="text-brand-orange">✦</span>
                        <span>High-Fidelity Layouts &amp; Wireframe</span>
                      </h5>
                      <span className="text-[10px] font-mono text-[#2E5A88] bg-[#2E5A88]/5 px-2.5 py-1 rounded-lg border border-[#2E5A88]/10 font-bold">
                        wireframe-01.png
                      </span>
                    </div>

                    <div className="bg-brand-cream-dark/20 rounded-3xl border border-brand-brown/15 p-4 md:p-6 shadow-sm overflow-hidden group/wire relative">
                      <div className="relative overflow-hidden rounded-2xl border border-brand-brown/10 bg-white shadow-inner max-h-[380px] md:max-h-[480px] flex items-center justify-center">
                        <img loading="lazy" decoding="async" src={wireframeImg} 
                          alt="Wireframe Showcase" 
                          className="max-w-full max-h-[380px] md:max-h-[480px] object-contain transition-transform duration-500 group-hover/wire:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#3D2B1F]/30 opacity-0 group-hover/wire:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                          <button 
                            onClick={() => setZoomImage(wireframeImg)}
                            className="bg-[#FAF6F0] text-brand-brown font-mono font-bold text-xs py-3 px-6 rounded-full shadow-lg transform translate-y-4 group-hover/wire:translate-y-0 transition-all duration-300 cursor-pointer"
                          >
                            🔍 Zoom &amp; Inspect Wireframe
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-brand-brown/10 dark:border-zinc-800 shadow-sm flex gap-3.5 items-start">
                        <div className="p-1 rounded-xl bg-black text-[#2E5A88] shrink-0 border border-[#2E5A88]/20">
                          <img loading="lazy" decoding="async" src={logoDerisPutih} alt="ICON" className="w-12 h-12 object-contain rounded" referrerPolicy="no-referrer" />
                        </div>
                        <div className="space-y-1 text-xs">
                          <span className="font-semibold text-brand-brown dark:text-zinc-100 block text-left">Intuitive Wireframe System (Verified Deris.jpg)</span>
                          <p className="text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed text-left">
                            A structured visual layout map aligned with modern aesthetic grids. Prioritizes accessibility standards (WCAG) with a rich, responsive component system.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-2">
                      <span className="text-brand-orange">✦</span>
                      <span>Final Deliverables &amp; UX Impact</span>
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "Aesthetically pleasing responsive grids scaling beautifully across desktop, tablet, and mobile breakpoints.",
                        "A comprehensive flowchart defining navigation routes with clearly detailed exception states.",
                        "Standardized UI typography scales utilizing Space Grotesk and Inter for professional hierarchy.",
                        "Optimized interaction funnels designed to enhance conversion metrics for the upcoming startup launch."
                      ].map((bullet, idx) => (
                        <div key={idx} className="flex gap-3 bg-brand-cream-dark/20 p-3.5 rounded-xl border border-brand-brown/5 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed">
                          <span className="text-brand-orange font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Instrumental Tech tags list */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Primary Tags</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-[#2E5A88]/10 text-[#2E5A88] border border-[#2E5A88]/20 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedProject.id === 'bandung-kawasaki' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Category Pill Tag */}
                  <div className="flex items-center justify-between">
                    <span 
                      className="font-mono text-[10px] uppercase tracking-wider bg-brand-brown/10 dark:bg-zinc-800 border border-brand-brown/20 dark:border-zinc-700 px-3.5 py-1.5 rounded-full text-brand-brown dark:text-zinc-200 font-bold shadow-sm"
                    >
                      {selectedProject.category} &bull; Public Communication &amp; Education 🎨
                    </span>
                    <span className="font-mono text-[9px] text-brand-brown/40 dark:text-zinc-500">Year: 2024</span>
                  </div>

                  {/* HERO SECTION (Identitas Proyek) */}
                  <div className="space-y-4">
                    <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-brand-brown/3 via-brand-cream/80 to-brand-brown/8 border border-brand-brown/10 flex flex-col items-center justify-center min-h-[260px] shadow-sm relative overflow-hidden group">
                      <div className="absolute inset-0 bg-brand-brown/3 opacity-30 pointer-events-none" />
                      <div className="relative z-10 w-44 h-44 bg-brand-offwhite rounded-2xl p-4 shadow-xl border border-brand-brown/10 dark:border-zinc-800 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                        <img loading="lazy" decoding="async" src={resolveLogoImage(selectedProject.logoUrl)} 
                          alt="Bandung Kawasaki Logo" 
                          className="max-w-full max-h-full object-contain transition-transform duration-350"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="mt-4 text-center z-10">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-3.5 py-1 rounded-full font-bold">
                          Si Jalu Mascot Logo &amp; Identity
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4 text-left">
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-brown dark:text-zinc-100 tracking-tight leading-tight">
                        {selectedProject.title}
                      </h3>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-brand-brown dark:text-zinc-300 font-extrabold font-semibold">
                        Role: {selectedProject.role || "UI/UX & Visual Illustrator"}
                      </p>
                    </div>
                  </div>

                  {/* SECTION 01 — VISION & CONTEXT (Visi & Konteks Proyek) */}
                  <div className="space-y-4 pt-6 border-t border-brand-brown/10 text-left">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-2.5 py-1 rounded">
                          SECTION 01
                        </span>
                        <h4 className="font-display font-extrabold text-sm text-brand-brown dark:text-zinc-100 uppercase tracking-wider">
                          Project Vision &amp; Context
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-white bg-brand-brown px-3 py-1 rounded-full font-bold shadow-sm">
                        Public Communication
                      </span>
                    </div>
                    
                    <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#5C4A3C]/90 dark:text-zinc-300 font-medium">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* SECTION 02 — EDUCATIONAL BOOK SHOWCASE (Materi Pembelajaran SI JALU) */}
                  <div className="space-y-5 pt-6 border-t border-brand-brown/10 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-2.5 py-1 rounded">
                          SECTION 02
                        </span>
                        <h4 className="font-display font-extrabold text-sm text-brand-brown dark:text-zinc-100 uppercase tracking-wider">
                          Educational Illustrated Book — SI JALU
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#FEFBF4] dark:text-zinc-900 bg-brand-brown px-3 py-1 rounded-full font-bold self-start sm:self-auto shadow-sm">
                        📖 Si Jalu Educational Book
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-sans">
                      A synergy of modern visual literacy. Through children-friendly narrative writing and illustration design, an interactive 'Educational Illustrated Book' was created to introduce local cultural preservation to the youth.
                    </p>

                    <div className="bg-brand-cream-dark/10 dark:bg-zinc-900/50 border border-brand-brown/15 dark:border-zinc-800 p-5 rounded-3xl space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="font-mono text-[10px] uppercase font-extrabold text-brand-brown dark:text-zinc-200 tracking-wider block">
                            📖 LEARNING MATERIALS &amp; ILLUSTRATED SI JALU BOOK
                          </span>
                          <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                            Click on the book cover image below or the read button to open the complete interactive document (PDF).
                          </span>
                        </div>
                      </div>

                      {/* Interactive PDF Thumbnail Showcase featuring custom cover of Si Jalu */}
                      <div className="w-full flex flex-col items-center py-2">
                        <a 
                          href="/SI JALU.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative w-full max-w-[280px] sm:max-w-[320px] rounded-2xl overflow-hidden border border-brand-brown/15 dark:border-zinc-800 shadow-lg bg-white dark:bg-zinc-900 aspect-[3/4.25] flex flex-col transition-all duration-300 hover:shadow-xl hover:border-brand-brown/45"
                        >
                          {/* Book spine shadow overlay decor for high fidelity look */}
                          <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-black/20 via-black/10 to-transparent z-10 rounded-l-2xl" />

                          {/* Thumbnail Image display area */}
                          <div className="relative w-full flex-grow bg-brand-cream dark:bg-zinc-950 flex items-center justify-center p-3 select-none overflow-hidden">
                            <img loading="lazy" decoding="async" src={pdfThumbnail} 
                              alt="Si Jalu Illustrated Book Cover" 
                              className="w-full h-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-[1.015]"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Premium overlay with action signifiers */}
                            <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 text-[#FEFBF4] dark:text-zinc-200 px-4 text-center">
                              <div className="w-12 h-12 rounded-full bg-brand-cream dark:bg-zinc-800 text-brand-brown flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                <BookOpen className="w-5 h-5 text-brand-brown dark:text-zinc-200" />
                              </div>
                              <span className="font-mono text-[10px] uppercase tracking-widest font-extrabold bg-brand-brown dark:bg-zinc-800 border border-white/20 px-3 py-1.5 rounded-lg shadow-md">
                                Read PDF Book
                              </span>
                            </div>
                          </div>

                          {/* Bottom info bar */}
                          <div className="bg-brand-cream dark:bg-zinc-900 border-t border-brand-brown/10 px-4 py-3 flex items-center justify-between text-[11px] font-mono text-brand-brown/80 dark:text-zinc-300">
                            <div className="flex items-center gap-2 font-bold text-brand-brown dark:text-zinc-200">
                              <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse" />
                              <span className="truncate max-w-[150px] sm:max-w-[200px]">SI_JALU_BOOK.pdf</span>
                            </div>
                            <span className="text-[10px] text-brand-brown/50 dark:text-zinc-400">Open PDF</span>
                          </div>
                        </a>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-1">
                        <a 
                          href="/SI JALU.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-grow inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[#FEFBF4] dark:text-zinc-900 hover:text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg text-center cursor-pointer font-sans bg-brand-brown dark:bg-zinc-800 hover:bg-[#2F1D1A]"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Read Illustrated Book (PDF)</span>
                        </a>
                      </div>
                    </div>

                    {/* Image documentation of sketches/pages */}
                    <div className="space-y-4 pt-4">
                      <div className="flex flex-col">
                                      <span className="font-mono text-[10px] uppercase font-extrabold text-brand-brown dark:text-zinc-200 tracking-wider block">
                    🎨 SI JALU CHARACTER ILLUSTRATION DESIGN
                  </span>
                  <span className="text-[10.5px] text-[#5C4A3C]/75 dark:text-zinc-400 block leading-tight mt-0.5 font-sans">
                    A collection of expressions, poses, activities, and documentation of the Si Jalu character in various interactive illustration contexts (Click to Zoom).
                  </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { title: "Si Jalu Pointing Up", img: img8190, subtitle: "Cheerful Expression" },
                        { title: "Si Jalu Pointing Down", img: img8194, subtitle: "Cheerful Pose" },
                        { title: "Si Jalu Curious", img: img8195, subtitle: "Looking Around" },
                        { title: "Si Jalu Spirited", img: img8196, subtitle: "Active Movement" },
                        { title: "Si Jalu Angry", img: img8197, subtitle: "Angry Expression" },
                        { title: "Si Jalu Shocked", img: img8202, subtitle: "Shocked Pose" },
                        { title: "Si Jalu in Action", img: img8203, subtitle: "Hand Raising Pose" },
                        { title: "Si Jalu Confused", img: img8209, subtitle: "Confused Expression" },
                        { title: "Si Jalu Dizzy", img: img8210, subtitle: "Eyes Closed Pose" },
                        { title: "Si Jalu Waving", img: img8211, subtitle: "Greeting Pose" },
                        { title: "Si Jalu Pose Collection", img: imgSep01, subtitle: "Character Variations" },
                        { title: "Complete Expressions of Si Jalu", img: imgSep02, subtitle: "Illustration Gallery" }
                        ].map((item, idx) => (
                          <div 
                            key={idx}
                            onClick={() => setZoomImage(item.img)}
                            className="group bg-brand-cream-dark/10 dark:bg-zinc-900/40 border border-brand-brown/10 p-2 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-brand-brown cursor-zoom-in"
                          >
                            <div className="relative overflow-hidden rounded-xl bg-white dark:bg-zinc-900 aspect-[3/4] flex items-center justify-center p-1 border border-brand-brown/5">
                              <img loading="lazy" decoding="async" src={item.img} 
                                alt={item.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-bold">
                                🔍 Zoom
                              </div>
                            </div>
                            <div className="mt-1.5 text-center px-0.5">
                              <span className="font-mono text-[7px] text-brand-brown dark:text-zinc-200 uppercase font-bold tracking-wider block">{item.subtitle}</span>
                              <span className="font-sans font-bold text-[9px] text-brand-brown block leading-tight mt-0.5 truncate">{item.title}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* SECTION 03 — VIDEO EMBED / DRIVE LINK (Media Pengayaan IPAL) */}
                  <div className="space-y-5 pt-6 border-t border-brand-brown/10 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-2.5 py-1 rounded">
                          SECTION 03
                        </span>
                        <h4 className="font-display font-extrabold text-sm text-brand-brown dark:text-zinc-100 uppercase tracking-wider">
                          Environmental Learning Media: WWTP Video
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#FEFBF4] dark:text-zinc-900 bg-brand-brown px-3 py-1 rounded-full font-bold self-start sm:self-auto shadow-sm">
                        🎬 WWTP Enrichment Media
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-sans">
                      Environmental sanitation and wastewater treatment plants (WWTP) education. This interactive multimedia support works in synergy with the storybook learning materials for optimal outreach results.
                    </p>

                    <div className="bg-brand-cream-dark/10 dark:bg-zinc-900/50 border border-brand-brown/15 dark:border-zinc-800 p-5 rounded-3xl space-y-4">
                      {/* Video Placeholder Card */}
                      <div 
                        onClick={() => {
                          if (selectedProject.videoDriveUrl) {
                            window.open(selectedProject.videoDriveUrl, '_blank', 'noopener,noreferrer');
                          }
                        }}
                        className="group/video relative aspect-[16/9] w-full bg-gradient-to-br from-[#2D1B18] to-[#4E3625] rounded-2xl overflow-hidden border border-brand-brown/25 shadow-md cursor-pointer hover:shadow-lg transition-all duration-300"
                      >
                        {/* Inner preview decorative image */}
                        <img loading="lazy" decoding="async" src={img8160 || jaluLogo} 
                          alt="Video IPAL Poster Preview" 
                          className="w-full h-full object-cover filter brightness-[0.35] transition-transform duration-500 group-hover/video:scale-[1.03]"
                        />
                        
                        {/* Dynamic Play Logo Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center p-4">
                          <div className="w-14 h-14 rounded-full bg-white dark:bg-zinc-800 text-brand-brown dark:text-zinc-200 shadow-xl flex items-center justify-center transform group-hover/video:scale-110 group-hover/video:bg-brand-orange group-hover/video:text-white transition-all duration-300">
                            <Play className="w-6 h-6 fill-current ml-0.5" />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="font-mono text-[9.5px] uppercase tracking-widest text-[#FEFBF4] bg-[#3E2723] dark:bg-zinc-800 border border-white/10 dark:border-zinc-700 px-3 py-1.5 rounded-lg">
                              Open in Google Drive
                            </span>
                            <p className="text-[10.5px] text-white/70 max-w-sm font-medium leading-normal mt-1.5 select-none font-sans">
                              Click to see the complete video documentation of integrated WWTP sanitation education.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Direct CTA Button */}
                      <a 
                        href={selectedProject.videoDriveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-[#FEFBF4] dark:text-zinc-900 hover:text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg text-center cursor-pointer font-sans bg-brand-brown dark:bg-zinc-805 hover:bg-brand-brown-mid text-brand-cream hover:text-white"
                      >
                        <Play className="w-4 h-4 fill-current animate-pulse" />
                        <span>Watch WWTP Video on Google Drive</span>
                      </a>
                    </div>
                  </div>

                  {/* FEATURED MERCHANDISE HERO SECTION (Tumbler Showcase) */}
                  <div className="space-y-5 pt-6 border-t border-brand-brown/10 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-2.5 py-1 rounded">
                          FEATURED MERCH
                        </span>
                        <h4 className="font-display font-extrabold text-sm text-brand-brown dark:text-zinc-100 uppercase tracking-wider">
                          Premium Collectibles &mdash; Featured Tumbler Design
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#FEFBF4] dark:text-zinc-900 bg-brand-orange px-3 py-1 rounded-full font-bold self-start sm:self-auto shadow-sm animate-pulse">
                        🥛 Eco Merchandise
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-sans">
                      An exclusive eco-friendly tumbler featuring the illustration of the Si Jalu character. Designed as a functional, aesthetic green promotion tool that instills environmental awareness in youngsters in their daily routine while supporting nature conservation.
                    </p>

                    {/* Premium Centered Card Context with earth-brown very thin background (#3E2723/3) */}
                    <div className="bg-brand-brown/3 border border-brand-brown/10 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col items-center justify-center">
                      
                      {/* Centered Image Showcase: Big Image display with absolute Badge & high quality shadow/hover */}
                      <div className="w-full flex justify-center py-2">
                        <div 
                          onClick={() => setZoomImage(resolveFeaturedProduct(selectedProject.featuredProduct))}
                          className="group relative w-full max-w-[320px] aspect-[4/5] bg-white dark:bg-zinc-900 rounded-3xl border-[5px] border-white dark:border-zinc-800 shadow-xl flex items-center justify-center p-5 cursor-zoom-in overflow-hidden transition-all duration-500 ease-out hover:scale-[1.05] hover:rotate-1 hover:shadow-2xl"
                        >
                          {/* Absolute floating Badge top-right */}
                          <div className="absolute top-4 rights-4 z-10 bg-brand-brown dark:bg-zinc-800 text-brand-cream dark:text-zinc-200 border border-white/20 dark:border-zinc-700 px-3 py-1 rounded-xl shadow-md font-mono text-[9px] uppercase tracking-wider font-extrabold select-none">
                            Official Eco-Friendly Tumbler
                          </div>

                          <img loading="lazy" decoding="async" src={resolveFeaturedProduct(selectedProject.featuredProduct)}
                            alt="Premium Tumbler Design"
                            className="max-h-full max-w-full object-contain filter drop-shadow-md"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Inner Hover Magnify Indicator overlay */}
                          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-semibold select-none">
                            🔍 Zoom Image
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* SECTION 04 — EXCLUSIVE STICKER PACK & COLLECTIBLES */}
                  <div className="space-y-4 pt-6 border-t border-brand-brown/10 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-2.5 py-1 rounded">
                          SECTION 04
                        </span>
                        <h4 className="font-display font-extrabold text-sm text-brand-brown dark:text-zinc-100 uppercase tracking-wider">
                          Exclusive Sticker Pack &amp; Collectibles
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#FEFBF4] dark:text-zinc-900 bg-brand-brown px-3 py-1 rounded-full font-bold self-start sm:self-auto shadow-sm">
                        ✨ Si Jalu Sticker Collection
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-sans font-medium">
                      A collection of environmental education and cultural mascot sticker designs of Si Jalu. Featuring various expressive roleplays, designed organically to build an emotional connection with the youth and children.
                    </p>

                    {/* Earth-brown very subtle background wrapping container */}
                    <div className="bg-brand-brown/3 border border-brand-brown/10 p-5 rounded-3xl relative overflow-hidden flex flex-col gap-4">
                      {/* Carousel Headers & Actions */}
                      <div className="flex items-center justify-between z-10">
                        <div className="flex flex-col">
                          <span className="font-mono text-[9.5px] uppercase font-bold text-brand-brown dark:text-zinc-200 tracking-wider block">
                            ✨ SI JALU ELECTRONIC STICKER COLLECTION
                          </span>
                          <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                            Swipe or click buttons to explore our {selectedProject.stickerPack?.length || 0} interactive sticker variations.
                          </span>
                        </div>

                        {/* Carousel Arrows */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (stickerCarouselRef.current) {
                                stickerCarouselRef.current.scrollBy({ left: -220, behavior: 'smooth' });
                              }
                            }}
                            className="w-7 h-7 rounded-lg bg-brand-cream dark:bg-zinc-800 border border-brand-brown/15 dark:border-zinc-700 shadow-sm text-brand-brown dark:text-zinc-200 hover:bg-brand-brown hover:text-brand-cream flex items-center justify-center transition-all duration-200 cursor-pointer"
                            aria-label="Scroll Left"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (stickerCarouselRef.current) {
                                stickerCarouselRef.current.scrollBy({ left: 220, behavior: 'smooth' });
                              }
                            }}
                            className="w-7 h-7 rounded-lg bg-brand-cream dark:bg-zinc-800 border border-brand-brown/15 dark:border-zinc-700 shadow-sm text-brand-brown dark:text-zinc-200 hover:bg-brand-brown hover:text-brand-cream flex items-center justify-center transition-all duration-200 cursor-pointer"
                            aria-label="Scroll Right"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Carousel Body with CSS Snap scroll and touch grab supports */}
                      <div 
                        ref={stickerCarouselRef}
                        className="flex overflow-x-auto gap-5 pb-4 pt-2 px-1 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-brand-brown/15 scrollbar-track-transparent cursor-grab active:cursor-grabbing"
                        style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
                      >
                        {selectedProject.stickerPack && selectedProject.stickerPack.length > 0 ? (
                          selectedProject.stickerPack.map((stickerPath, idx) => {
                            const fileName = stickerPath.split('/').pop() || '';
                            const stickerName = fileName
                              .replace('.png', '')
                              .replace('.jpg', '')
                              .replace('@2x', '')
                              .replace('png ', '')
                              .replace('revisi', 'Revisi')
                              .replace('jalu', 'Jalu')
                              .replace('teteh', 'Teteh')
                              .replace('jaga', 'Jaga Alam')
                              .replace(/-/g, ' ');
                            const initialTilt = [-4, 3, -2, 5, -3, 2, -1, 4, -4, 3, -2, 5, -3, 2, -1, 4, -4, 3, -2][idx % 19];
                            const resolvedImg = resolveStickerImage(stickerPath);

                            return (
                              <div 
                                key={idx}
                                className="snap-center shrink-0 flex flex-col items-center gap-2 pb-1"
                              >
                                <motion.div
                                  initial={{ rotate: initialTilt, scale: 0.95 }}
                                  whileHover={{ 
                                    scale: 1.10,
                                    rotate: [initialTilt, initialTilt - 1.2, initialTilt + 1.2, initialTilt - 1.2, initialTilt + 1.2, initialTilt],
                                    transition: {
                                      rotate: { repeat: Infinity, duration: 0.28, ease: "linear" }
                                    }
                                  }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => setZoomImage(resolvedImg)}
                                  className="w-28 h-28 bg-white p-2 sm:p-2.5 rounded-2xl border-[3px] border-white shadow-lg drop-shadow-[0_4px_10px_rgba(0,0,0,0.12)] flex items-center justify-center cursor-zoom-in select-none relative overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:drop-shadow-[0_10px_15px_rgba(0,0,0,0.16)] text-center"
                                >
                                  {/* Glossy Overlay Highlight Effect */}
                                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none" />
                                  <img loading="lazy" decoding="async" src={resolvedImg} 
                                    alt={stickerName}
                                    className="max-w-full max-h-full object-contain filter contrast-[1.02]"
                                    referrerPolicy="no-referrer"
                                  />
                                </motion.div>

                                <span className="font-mono text-[8px] text-brand-brown/75 dark:text-zinc-300 font-bold uppercase tracking-wide truncate max-w-[96px] text-center select-none block">
                                  {stickerName}
                                </span>
                              </div>
                            );
                          })
                        ) : (
                          <div className="w-full text-center py-6 text-xs text-brand-brown/65 dark:text-zinc-400">
                            Sticker collection not available yet.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Checklist & Deliverables */}
                  <div className="space-y-3.5 text-left pt-6 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Workflow &amp; Tourism Visual Execution</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Conducted visual identity analysis of the Si Jalu mascot to guarantee consistent representation of Bandung regional tourism.",
                        "Designed custom visual layouts for illustrated books with child-friendly contrast, color hierarchy, and readability.",
                        "Synthesized environmental sanitation (WWTP) educational concepts into engaging digital story flows."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed font-semibold">
                          <span className="text-brand-orange mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instrument / Tech tags list */}
                  <div className="space-y-3 text-left pt-6 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-brand-brown/10 dark:bg-zinc-800 text-brand-brown dark:text-zinc-200 border border-brand-brown/20 dark:border-zinc-700 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              ) : selectedProject.id === 'bandung-kiwari' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Category Pill Tag */}
                  <div className="flex items-center justify-between">
                    <span 
                      className="font-mono text-[10px] uppercase tracking-wider bg-brand-brown/10 dark:bg-zinc-800 border border-brand-brown/20 dark:border-zinc-700 px-3.5 py-1.5 rounded-full text-brand-brown dark:text-zinc-200 font-bold shadow-sm"
                    >
                      {selectedProject.category} &bull; Public Communication &amp; Education 🎨
                    </span>
                    <span className="font-mono text-[9px] text-brand-brown/40 dark:text-zinc-500">Year: 2024</span>
                  </div>

                  {/* HERO SECTION (Identitas Proyek) */}
                  <div className="space-y-4">
                    <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-brand-brown/3 via-brand-cream/80 to-brand-brown/8 border border-brand-brown/10 flex flex-col items-center justify-center min-h-[260px] shadow-sm relative overflow-hidden group">
                      <div className="absolute inset-0 bg-brand-brown/3 opacity-30 pointer-events-none" />
                      <div className="relative z-10 w-44 h-44 bg-brand-offwhite rounded-2xl p-4 shadow-xl border border-brand-brown/10 dark:border-zinc-800 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                        <img loading="lazy" decoding="async" src={resolveLogoImage(selectedProject.logoUrl)} 
                          alt="Bandung Kawasaki Logo" 
                          className="max-w-full max-h-full object-contain transition-transform duration-350"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="mt-4 text-center z-10">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-3.5 py-1 rounded-full font-bold">
                          Si Jalu Mascot Logo &amp; Identity
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4 text-left">
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-brown dark:text-zinc-100 tracking-tight leading-tight">
                        {selectedProject.title}
                      </h3>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-brand-brown dark:text-zinc-300 font-extrabold">
                        Role: {selectedProject.role || "UI/UX & Visual Illustrator"}
                      </p>
                    </div>
                  </div>

                  {/* SECTION 01 — VISION & CONTEXT (Visi & Konteks Proyek) */}
                  <div className="space-y-4 pt-6 border-t border-brand-brown/10 text-left">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brown dark:text-zinc-200 bg-brand-brown/10 px-2.5 py-1 rounded">
                          SECTION 01
                        </span>
                        <h4 className="font-display font-extrabold text-sm text-brand-brown dark:text-zinc-100 uppercase tracking-wider">
                          Project Vision &amp; Context
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-white bg-brand-brown px-3 py-1 rounded-full font-bold shadow-sm">
                        Public Communication
                      </span>
                    </div>
                    
                    <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#5C4A3C]/90 dark:text-zinc-300 font-medium">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* SECTION BARU: Educational Illustrated Book & Media */}
                  <div className="space-y-6 pt-4 border-t border-[#A0522D]/10 dark:border-zinc-800 text-left">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="space-y-1">
                        <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A0522D] dark:text-zinc-300 font-extrabold flex items-center gap-2">
                          <span>✦</span>
                          <span>Educational Illustrated Book &amp; Media</span>
                        </h5>
                        <h4 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 leading-tight">
                          Interactive Story Illustration &amp; Digital Documentation
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-white dark:text-zinc-900 bg-[#A0522D] dark:bg-zinc-800 px-3 py-1 rounded-full font-bold">
                        📖 Si Jalu Educational Book
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-sans">
                      A synergy of modern visual literacy. The left column connects you directly with the complete digital book, while the right column displays a cinematic video demonstrating the narrative flow and historical value embedded within.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Kolom Kiri: Book Presentation & PDF Download */}
                      <div className="bg-brand-cream-dark/15 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4 rounded-3xl flex flex-col justify-between space-y-4">
                        <span className="font-mono text-[9.5px] uppercase font-bold text-[#A0522D] dark:text-zinc-300 tracking-wider block">
                          📖 COVER MOCKUP &amp; ILLUSTRATED E-BOOK
                        </span>
                        
                        <div 
                          onClick={() => setZoomImage(resolveBookPreview(selectedProject.bookPreview))}
                          className="relative overflow-hidden rounded-2xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center p-2 cursor-zoom-in group shadow-sm hover:shadow transition-shadow"
                        >
                          <img loading="lazy" decoding="async" src={resolveBookPreview(selectedProject.bookPreview)} 
                            alt="Book Cover Mockup" 
                            className="max-h-full max-w-full object-contain rounded transition-transform duration-500 group-hover:scale-102"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="bg-white/95 dark:bg-zinc-900 p-2 rounded-full text-brand-brown dark:text-zinc-100 text-sm font-bold shadow-lg">🔍 Zoom Cover</span>
                          </div>
                        </div>

                        <a 
                          href={selectedProject.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-white dark:text-zinc-900 font-bold text-[11px] uppercase tracking-wider rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg text-center cursor-pointer font-sans"
                          style={{ backgroundColor: selectedProject.colorAccent || '#A0522D' }}
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Read Full Illustrated Book (PDF)</span>
                        </a>
                      </div>

                      {/* Kolom Kanan: Video Media Integrator */}
                      <div className="bg-brand-cream-dark/15 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4 rounded-3xl flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                          <span className="font-mono text-[9.5px] uppercase font-bold text-[#A0522D] dark:text-zinc-300 tracking-wider block">
                            🎬 BOOK DEMONSTRATION VIDEO MEDIA
                          </span>
                          <span className="text-[11px] text-[#5C4A3C]/70 dark:text-zinc-400 block leading-tight font-sans">Play visual book trailer through the integrated video player modal</span>
                        </div>

                        <div 
                          onClick={() => {
                            if (selectedProject.videoUrl) {
                              setActiveVideoUrl(selectedProject.videoUrl);
                            }
                          }}
                          className="group/video relative aspect-[16/9] w-full bg-gradient-to-br from-[#5C2E16] to-[#A0522D] rounded-2xl overflow-hidden border border-brand-brown/15 dark:border-zinc-700 shadow-md cursor-pointer hover:shadow-lg transition-all duration-300"
                        >
                          {/* Inner preview graphic represented by book cover */}
                          <img loading="lazy" decoding="async" src={resolveBookPreview(selectedProject.bookPreview)} 
                            alt="Video Thumbnail" 
                            className="w-full h-full object-cover filter brightness-[0.4] transition-transform duration-500 group-hover/video:scale-105"
                          />
                          
                          {/* Play logo overlay */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center p-3">
                            <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-800 text-[#A0522D] dark:text-zinc-200 shadow-xl flex items-center justify-center transform group-hover/video:scale-110 group-hover/video:bg-brand-orange group-hover/video:text-white transition-all duration-305">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </div>
                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#FDF6F0] dark:text-zinc-200 font-bold bg-black/40 dark:bg-zinc-950/60 px-2.5 py-1 rounded border border-white/10 dark:border-zinc-700 mt-1">
                              Play Video Content
                            </span>
                          </div>
                        </div>

                        <div className="bg-[#A0522D]/10 dark:bg-zinc-800/60 border border-[#A0522D]/20 dark:border-zinc-700 p-3.5 rounded-2xl flex items-start gap-3">
                          <span className="text-xl select-none">💡</span>
                          <div className="text-[10px] leading-relaxed text-[#5C4A3C] dark:text-zinc-300 font-semibold font-sans">
                            This digital support system helps preserve Bandung's folklore through interactive audio-visual representation.
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* THE STORY OF SI JALU BOOK PAGES */}
                  <div className="space-y-4 pt-4 border-t border-brand-brown/10 text-left">
                    <h5 className="font-mono text-[10.5px] uppercase tracking-wider text-[#A0522D] dark:text-zinc-300 font-extrabold flex items-center gap-2">
                      <span className="text-brand-orange">✦</span>
                      <span>Page Documentation &amp; Illustration Sketching Process (Click to Zoom)</span>
                    </h5>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fadeIn">
                      {[
                        { title: "Detail Page 1", img: img8190, subtitle: "Primary Book" },
                        { title: "Detail Page 2", img: img8194, subtitle: "Story Content" },
                        { title: "Detail Page 3", img: img8195, subtitle: "Historical Fable" },
                        { title: "Detail Page 4", img: img8196, subtitle: "Bandung Legend" },
                        { title: "Book Documentation", img: img8197, subtitle: "Printed Book" },
                        { title: "Sketch Perspective", img: img8202, subtitle: "Si Jalu Character" },
                        { title: "Color Perspective", img: img8203, subtitle: "Illustration Finishing" },
                        { title: "Map Page", img: img8209, subtitle: "Cultural Geography" },
                        { title: "Final Layout", img: img8210, subtitle: "Kiwari World" },
                        { title: "Campus Documentation", img: img8211, subtitle: "Workshop" },
                        { title: "Workshop Photo 1", img: imgSep01, subtitle: "Exhibition" },
                        { title: "Workshop Photo 2", img: imgSep02, subtitle: "Feedback" }
                      ].map((item, idx) => (
                        <div 
                          key={idx}
                          onClick={() => setZoomImage(item.img)}
                          className="group bg-brand-cream-dark/10 border border-brand-brown/10 p-2.5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-[#A0522D] cursor-zoom-in"
                        >
                          <div className="relative overflow-hidden rounded-xl bg-white aspect-[3/4] flex items-center justify-center p-1 border border-brand-brown/5">
                            <img loading="lazy" decoding="async" src={item.img} 
                              alt={item.title} 
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-bold">
                              🔍 Zoom
                            </div>
                          </div>
                          <div className="mt-2 text-center">
                            <span className="font-mono text-[8px] text-[#A0522D] uppercase font-bold tracking-wider block">{item.subtitle}</span>
                            <span className="font-sans font-bold text-[10px] text-brand-brown block leading-tight mt-0.5 truncate">{item.title}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SECTION BARU: Offline Touchpoints — Merchant & Notebook Layout */}
                  {selectedProject.notebookMerch && (
                    <div className="space-y-6 pt-6 border-t border-brand-brown/10 text-left" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-brand-brown/10 pb-3">
                        <div className="space-y-1">
                          <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A0522D] dark:text-zinc-400 font-extrabold flex items-center gap-2">
                            <span>✦</span>
                            <span>Offline Touchpoints &amp; Promotional Collateral</span>
                          </h5>
                          <h4 className="font-display font-medium text-lg text-brand-brown dark:text-zinc-100 leading-tight">
                            Offline Touchpoints — Merchant &amp; Notebook Layout
                          </h4>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-white dark:text-zinc-900 bg-[#A0522D] dark:bg-zinc-800 px-3.5 py-1 rounded-full font-bold">
                          📓 Notebook Series
                        </span>
                      </div>

                      {/* Grid System */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
                        {/* Kolom Utama (Kiri) - Mockup Utama Notebook Ring */}
                        <div className="lg:col-span-7 flex flex-col justify-between bg-brand-cream-dark/10 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4.5 rounded-3xl space-y-3">
                          <div>
                            <span className="font-mono text-[9.5px] uppercase font-bold text-[#A0522D] dark:text-[#FF8A8A] tracking-wider block mb-1">
                              📸 PRIMARY NOTEBOOK RING MOCKUP
                            </span>
                            <span className="text-[11px] text-[#5C4A3C]/70 dark:text-zinc-400 block leading-tight font-sans">
                              3D visualization of the physical print for the exclusive Bandung Kawasaki Ring Notebook with integrated branding.
                            </span>
                          </div>
                          <div 
                            onClick={() => setZoomImage(merchNotebookRing)} 
                            className="relative overflow-hidden rounded-2xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[4/3] flex items-center justify-center p-3 cursor-zoom-in group shadow-sm hover:shadow transition-shadow"
                          >
                            <img loading="lazy" decoding="async" src={merchNotebookRing}
                              alt="Notebook Ring Mockup" 
                              className="max-h-full max-w-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-102"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <span className="bg-white/95 dark:bg-zinc-900 p-2 rounded-full text-brand-brown dark:text-zinc-200 text-xs font-bold shadow-lg">🔍 Zoom Mockup</span>
                            </div>
                          </div>
                        </div>

                        {/* Kolom Samping (Kanan) - Detail Buku 1 (Depan) & Buku 1 (Belakang) */}
                        <div className="lg:col-span-5 flex flex-col justify-between bg-brand-cream-dark/10 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4.5 rounded-3xl space-y-3">
                          <div>
                            <span className="font-mono text-[9.5px] uppercase font-bold text-[#A0522D] dark:text-[#FF8A8A] tracking-wider block mb-1">
                              🎨 FRONT &amp; BACK COVER DETAIL (BOOK 1)
                            </span>
                            <span className="text-[11px] text-[#5C4A3C]/70 dark:text-zinc-400 block leading-tight font-sans">
                              Layout design of front and back cover for Book 1 of the educational series.
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 flex-grow mt-2">
                            {/* Buku 1 Depan */}
                            <div 
                              onClick={() => setZoomImage(merchBuku1Depan)}
                              className="group relative overflow-hidden rounded-xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center p-1.5 cursor-zoom-in shadow-sm"
                            >
                              <img loading="lazy" decoding="async" src={merchBuku1Depan} 
                                alt="Buku 1 Depan" 
                                className="max-h-full max-w-full object-cover rounded shadow-xs transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center text-[10px] text-white font-bold p-1 text-center font-sans">
                                <span>🔍 Front Cover</span>
                              </div>
                            </div>

                            {/* Buku 1 Belakang */}
                            <div 
                              onClick={() => setZoomImage(merchBuku1Belakang)}
                              className="group relative overflow-hidden rounded-xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center p-1.5 cursor-zoom-in shadow-sm"
                            >
                              <img loading="lazy" decoding="async" src={merchBuku1Belakang}
                                alt="Buku 1 Belakang" 
                                className="max-h-full max-w-full object-cover rounded shadow-xs transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center text-[10px] text-white font-bold p-1 text-center font-sans">
                                <span>🔍 Back Cover</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Detail Seri Lainnya / Pendukung */}
                      <div className="bg-brand-cream-dark/5 dark:bg-zinc-900/20 border border-brand-brown/10 dark:border-zinc-800 p-4.5 rounded-3xl space-y-3">
                        <span className="font-mono text-[9px] uppercase font-bold text-[#A0522D] dark:text-[#FF8A8A] tracking-wider block">
                          📓 SUPPORTING MERCHANDISE DESIGN COLLECTION (CLICK TO ZOOM)
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {[
                            { name: "Book 2 Front Design", img: merchBuku2Depan, subtitle: "Front Cover" },
                            { name: "Book 2 Back Design", img: merchBuku2Belakang, subtitle: "Back Cover" },
                            { name: "Notebook Layout 111", img: merch111, subtitle: "Inner Pages" },
                            { name: "Notebook Layout 333", img: merch333, subtitle: "Pattern Details" }
                          ].map((item, idx) => (
                            <div 
                              key={idx}
                              onClick={() => setZoomImage(item.img)}  
                              className="group bg-white dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 p-2.5 rounded-2xl flex flex-col justify-between hover:border-brand-brown dark:hover:border-zinc-500 hover:shadow-sm cursor-zoom-in transition-all duration-300"
                            >
                              <div className="relative overflow-hidden rounded-xl bg-[#FAF6F0] dark:bg-zinc-950 aspect-[1/1] flex items-center justify-center p-1 border border-brand-brown/5">
                                <img loading="lazy" decoding="async" src={item.img}
                                  alt={item.name} 
                                  className="max-h-full max-w-full object-cover rounded transition-transform duration-500 group-hover:scale-[1.04]"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-[9px] text-white font-bold font-sans">
                                  🔍 Zoom
                                </div>
                              </div>
                              <div className="mt-2 text-center">
                                <span className="font-mono text-[7px] text-[#A0522D] dark:text-zinc-400 uppercase font-bold tracking-wider block">{item.subtitle}</span>
                                <span className="font-sans font-bold text-[9px] text-brand-brown dark:text-zinc-200 block leading-tight mt-0.5 truncate">{item.name}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Caption/Takarir Deskripsi */}
                      <p className="text-center text-[11.5px] text-[#5C4A3C]/95 dark:text-zinc-300 font-medium italic mt-2 leading-relaxed font-sans">
                        "Implementation of offline media in the form of exclusive Ring Notebook prints as extended promotional merchandise for Bandung Kawasaki culture."
                      </p>
                    </div>
                  )}

                  {/* Case Study Impact Outcomes */}
                  <div className="space-y-3 text-left pt-2">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Measurable Impact &amp; Project Outcomes</span>
                    </h5>
                    <div className="bg-[#A0522D]/5 dark:bg-zinc-800/40 border border-[#A0522D]/20 dark:border-zinc-700 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1">
                        <span className="font-sans font-bold text-xs text-[#A0522D] dark:text-[#FF8A8A] uppercase tracking-widest block">
                          Cultural Literacy Outcome
                        </span>
                        <p className="font-sans text-xs text-brand-brown dark:text-zinc-300 font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Workflow &amp; Tourism Visual Execution</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Conducting deep research on Bandung's history and folklore to present in a child-friendly interactive narration.",
                        "Designing interactive maps, custom logical 'Si Jalu' character sketches, and crafting comprehensive branding layout identity materials.",
                        "Developing high-resolution digital illustrations and executing physical book test prints to ensure color contrast accuracy."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed font-semibold">
                          <span className="text-brand-orange mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instrument / Tech tags list */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-brand-brown/10 dark:bg-zinc-800 text-brand-brown dark:text-zinc-200 border border-brand-brown/20 dark:border-zinc-700 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              ) : selectedProject.id === 'wolbachia-mosquito' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto">
                  {/* Visual Header Banner Card for Wolbachia Project */}
                  <div 
                    className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col items-center justify-center text-center min-h-[300px] shadow-lg border border-brand-brown/5"
                    style={{ 
                      background: `linear-gradient(135deg, #3574BB 0%, #1e436d 100%)` 
                    }}
                  >
                    {/* Glowing background art */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
                    
                    {/* Centered Large Mascot Container */}
                    <div className="relative z-10 flex flex-col items-center justify-center mb-5 mt-2">
                      <div className="w-32 h-32 md:w-36 md:h-36 bg-white/95 rounded-full p-2.5 shadow-2xl border-4 border-white/20 flex justify-center items-center overflow-hidden transition-all duration-300 hover:scale-105">
                        <img loading="lazy" decoding="async" src={resolveLogoImage(selectedProject.logoUrl)} 
                          alt="Maskot Wolbachia Mosquito" 
                          className="w-full h-full object-contain rounded-full"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 relative z-10 text-center max-w-2xl mx-auto">
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#90caf9] font-bold bg-[#1565c0]/40 px-2.5 py-1 rounded">
                          {selectedProject.category}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffe082] font-bold bg-[#ff8f00]/30 px-2.5 py-1 rounded">
                          ✦ Official Mobile Campaign Mascot
                        </span>
                      </div>
                      <h4 className="font-display font-black text-2xl md:text-3.5xl tracking-tight leading-tight text-white">
                        Woli — Wolbachia Mosquito Campaign
                      </h4>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-blue-200">
                        Role: Visual Communication Designer
                      </p>
                      {selectedProject.videoUrl && (
                        <div className="pt-4 flex justify-center">
                          <button
                            onClick={() => setActiveVideoUrl(selectedProject.videoUrl!)}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F29913] hover:bg-[#FF8A8A] text-[#352214] hover:text-white font-mono font-bold text-[10.5px] uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer focus:outline-none"
                          >
                            <Play className="w-3.5 h-3.5 fill-current animate-pulse text-white" />
                            <span>Watch Campaign Motion Video</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Narrative Context & Strategic Objectives */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-brand-cream-dark/30 dark:bg-zinc-900/40 p-6 rounded-3xl border border-brand-brown/10 dark:border-zinc-805 shadow-sm">
                    <div className="space-y-3 text-left">
                      <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-extrabold flex items-center gap-2">
                        <span className="p-1 rounded-full bg-[#3574BB]/10 text-[#3574BB]"><Sparkles className="w-3.5 h-3.5" /></span>
                        <span>Campaign Vision &amp; Context</span>
                      </h5>
                      <p className="font-sans text-xs leading-relaxed text-[#5C4A3C] dark:text-zinc-300">
                        {selectedProject.description}
                      </p>
                    </div>
                    
                    <div className="space-y-3 text-left border-t md:border-t-0 md:border-l border-brand-brown/10 dark:border-zinc-800 pt-4 md:pt-0 md:pl-6">
                      <h5 className="font-mono text-[10px] uppercase tracking-wider text-brand-orange font-extrabold flex items-center gap-2">
                        <span className="p-1 rounded-full bg-brand-orange/10 text-brand-orange">🎯</span>
                        <span>Measurable Impact (Metric)</span>
                      </h5>
                      <p className="font-sans text-xs leading-relaxed text-[#5C4A3C]/95 dark:text-zinc-300">
                        {selectedProject.impact}
                      </p>
                      <div className="bg-[#3574BB]/10 border border-[#3574BB]/20 dark:border-zinc-800 p-3 rounded-2xl flex items-center gap-2.5 mt-2">
                        <span className="text-2xl select-none">📈</span>
                        <div className="text-[10px] font-mono">
                          <span className="font-bold text-[#3574BB] dark:text-blue-400 block animate-pulse">75% - 85% UP</span>
                          <span className="text-brand-brown/70 dark:text-zinc-300 block font-semibold font-sans">Public Readability &amp; Comprehension</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* GALLERY OF CAMPAIGN IMAGES */}
                  <div className="space-y-4 text-left">
                    <div className="flex items-center justify-between">
                      <h5 className="font-mono text-[11px] uppercase tracking-wide text-[#A69B8F] font-extrabold flex items-center gap-2">
                        <span className="text-brand-orange">✦</span>
                        <span>Campaign Gallery Documentation (Click to Zoom)</span>
                      </h5>
                    </div>

                    {/* Image Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                      {/* 1. Banner Utama Kampanye */}
                      <div className="bg-brand-cream-dark/20 dark:bg-zinc-900/40 rounded-3xl border border-brand-brown/15 dark:border-zinc-805 p-4 shadow-sm overflow-hidden group/img relative flex flex-col justify-between">
                        <div className="relative overflow-hidden rounded-2xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center">
                          <img loading="lazy" decoding="async" src={wolbachiaBanner1} 
                            alt="Campaign Main Banner" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-[#3D2B1F]/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                            <button 
                              onClick={() => setZoomImage(wolbachiaBanner1)}
                              className="bg-[#FAF6F0] dark:bg-zinc-800 text-brand-brown dark:text-zinc-100 font-mono font-bold text-[10px] py-2.5 px-5 rounded-full shadow-lg transform translate-y-3 group-hover/img:translate-y-0 transition-all duration-300 cursor-pointer"
                            >
                              🔍 Zoom Media
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 text-[#5C4A3C] dark:text-zinc-300">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-bold block mb-0.5 font-sans">Media 01 &middot; Primary X-Banner</span>
                          <p className="text-[11px] leading-relaxed opacity-90 font-sans">Comprehensive Wolbachia technology information X-Banner strategically placed in public facilities.</p>
                        </div>
                      </div>

                      {/* 2. Banner Pendukung Informasi */}
                      <div className="bg-brand-cream-dark/20 dark:bg-zinc-900/40 rounded-3xl border border-brand-brown/15 dark:border-zinc-805 p-4 shadow-sm overflow-hidden group/img relative flex flex-col justify-between">
                        <div className="relative overflow-hidden rounded-2xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center">
                          <img loading="lazy" decoding="async" src={wolbachiaBanner2} 
                            alt="Campaign Supporting Banner" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-[#3D2B1F]/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                            <button 
                              onClick={() => setZoomImage(wolbachiaBanner2)}
                              className="bg-[#FAF6F0] dark:bg-zinc-800 text-brand-brown dark:text-zinc-100 font-mono font-bold text-[10px] py-2.5 px-5 rounded-full shadow-lg transform translate-y-3 group-hover/img:translate-y-0 transition-all duration-300 cursor-pointer"
                            >
                              🔍 Zoom Media
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 text-[#5C4A3C] dark:text-zinc-300">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-bold block mb-0.5 font-sans">Media 02 &middot; Supporting Banner</span>
                          <p className="text-[11px] leading-relaxed opacity-90 font-sans">Complementary educational supporting banners that are friendly to family audiences for integrated public socialization.</p>
                        </div>
                      </div>

                      {/* 3. Infografis Struktur Nyamuk */}
                      <div className="bg-brand-cream-dark/20 dark:bg-zinc-900/40 rounded-3xl border border-brand-brown/15 dark:border-zinc-805 p-4 shadow-sm overflow-hidden group/img relative flex flex-col justify-between">
                        <div className="relative overflow-hidden rounded-2xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center">
                          <img loading="lazy" decoding="async" src={wolbachiaInfo1} 
                            alt="Wolbachia Mosquito Structure" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-[#3D2B1F]/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                            <button 
                              onClick={() => setZoomImage(wolbachiaInfo1)}
                              className="bg-[#FAF6F0] dark:bg-zinc-800 text-brand-brown dark:text-zinc-100 font-mono font-bold text-[10px] py-2.5 px-5 rounded-full shadow-lg transform translate-y-3 group-hover/img:translate-y-0 transition-all duration-300 cursor-pointer"
                            >
                              🔍 Zoom Media
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 text-[#5C4A3C] dark:text-zinc-300">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-bold block mb-0.5 font-sans">Media 03 &middot; Biological Structure</span>
                          <p className="text-[11px] leading-relaxed opacity-90 font-sans">Visual presentation of the anatomy of the Aedes aegypti mosquito distributing Wolbachia in an informative and educational language.</p>
                        </div>
                      </div>

                      {/* 4. Infografis Alur & Mitigasi */}
                      <div className="bg-brand-cream-dark/20 dark:bg-zinc-900/40 rounded-3xl border border-brand-brown/15 dark:border-zinc-805 p-4 shadow-sm overflow-hidden group/img relative flex flex-col justify-between">
                        <div className="relative overflow-hidden rounded-2xl border border-brand-brown/10 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-[3/4] flex items-center justify-center">
                          <img loading="lazy" decoding="async" src={wolbachiaInfo2} 
                            alt="Wolbachia Mosquito Explainer" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-[#3D2B1F]/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                            <button 
                              onClick={() => setZoomImage(wolbachiaInfo2)}
                              className="bg-[#FAF6F0] dark:bg-zinc-800 text-brand-brown dark:text-zinc-100 font-mono font-bold text-[10px] py-2.5 px-5 rounded-full shadow-lg transform translate-y-3 group-hover/img:translate-y-0 transition-all duration-300 cursor-pointer"
                            >
                              🔍 Zoom Media
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 text-[#5C4A3C] dark:text-zinc-300">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-bold block mb-0.5 font-sans">Media 04 &middot; Flow &amp; Mitigation</span>
                          <p className="text-[11px] leading-relaxed opacity-90 font-sans">Hierarchy diagram of the transparent Wolbachia mosquito release system to alleviate public concerns.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* DIGITAL CAMPAIGN DISTRIBUTION - INSTAGRAM FEEDS */}
                  {selectedProject.instagramFeeds && selectedProject.instagramFeeds.length > 0 && (
                    <div className="space-y-5 text-left pt-2">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                        <div className="space-y-1">
                          <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-extrabold flex items-center gap-2">
                            <span>✦</span>
                            <span>Digital Campaign Distribution</span>
                          </h5>
                          <h4 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 leading-tight">
                            Instagram Feeds @woli.jawara
                          </h4>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#E1306C] bg-[#E1306C]/10 px-3 py-1 rounded-full font-bold self-start md:self-auto">
                          📸 Instagram Concept Showcase
                        </span>
                      </div>

                      {/* Instagram Feed Mockup Shell */}
                      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-brand-brown/15 dark:border-zinc-800 shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
                        
                        {/* Instagram Header Bar */}
                        <div className="p-4 md:p-6 border-b border-gray-100 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-zinc-950 flex items-center justify-between">
                          <div className="flex items-center gap-3.5 text-left">
                            {/* Instagram Avatar with colorful gradient outline */}
                            <div className="p-0.5 rounded-full bg-gradient-to-tr from-[#FFB900] via-[#FF007F] to-[#7F00FF] shrink-0">
                              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full p-0.5 flex items-center justify-center bg-white dark:bg-zinc-950">
                                <span className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-brand-brown dark:bg-zinc-800 flex items-center justify-center text-sm font-bold text-brand-cream-dark dark:text-zinc-100">
                                  WJ
                                </span>
                              </div>
                            </div>
                            
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-sans font-extrabold text-[#262626] dark:text-zinc-100 text-sm md:text-base tracking-tight leading-none">
                                  woli.jawara
                                </span>
                                <span className="w-4 h-4 bg-[#0095F6] rounded-full flex items-center justify-center text-[8px] text-white font-bold" title="Verified Account">
                                  ✓
                                </span>
                              </div>
                              <span className="text-[11px] md:text-xs text-gray-500 dark:text-zinc-400 font-medium">Public Communicator</span>
                            </div>
                          </div>

                          {/* Quick Follow button */}
                          <a 
                            href="https://instagram.com" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="px-5 py-1.5 bg-[#0095f6] hover:bg-[#1877f2] font-sans font-bold text-xs uppercase tracking-wider text-white rounded-full transition-colors duration-250 cursor-pointer"
                          >
                            Follow
                          </a>
                        </div>

                        {/* Instagram Mini Bio Bar */}
                        <div className="px-5 py-4 md:px-6 bg-[#FAFAFA]/50 dark:bg-zinc-950/40 border-b border-gray-100 dark:border-zinc-800 text-left text-xs text-[#262626] dark:text-zinc-200 space-y-2">
                          <div className="flex justify-start gap-6 md:gap-10 font-sans text-xs">
                            <div><strong className="text-gray-900 dark:text-zinc-100 font-bold">{selectedProject.instagramFeeds.length}</strong> posts</div>
                            <div><strong className="text-gray-900 dark:text-zinc-100 font-bold">4.8K</strong> followers</div>
                            <div><strong className="text-gray-900 dark:text-zinc-100 font-bold">128</strong> following</div>
                          </div>
                          
                          <div className="space-y-0.5 max-w-xl">
                            <span className="font-bold block text-gray-900 dark:text-zinc-100">Wolbachia Jawara Campaign</span>
                            <p className="text-gray-600 dark:text-zinc-300 leading-relaxed text-[11px] font-medium">
                              Educational, Inspiring, &amp; Practical. Spreading facts &amp; science about Wolbachia mosquito technology for a healthy Indonesia free from dengue fever. 🦠✨ Structured visual education.
                            </p>
                          </div>
                        </div>

                        {/* Interactive Grid of 3 Columns */}
                        <div className="p-2 md:p-3.5 bg-gray-50 dark:bg-zinc-950">
                          <div className="grid grid-cols-3 gap-1 md:gap-2.5">
                            {selectedProject.instagramFeeds.map((feedPath, index) => {
                              const resolvedImg = resolveFeedImage(feedPath);
                              // Mock static engagement count based on index
                              const likes = (index * 42 + 118) % 197 + 94;
                              const comments = (index * 7 + 12) % 35 + 8;
                              
                              return (
                                <div 
                                  key={index}
                                  onClick={() => setZoomImage(resolvedImg)}
                                  className="relative aspect-square overflow-hidden bg-white dark:bg-zinc-900 shadow-sm border border-gray-100 dark:border-zinc-805 group/feed cursor-zoom-in group rounded-lg md:rounded-2xl transition-all duration-300 hover:shadow-md"
                                >
                                  {/* Real loaded image */}
                                  <img loading="lazy" decoding="async" src={resolvedImg} 
                                    alt={`Instagram Feed {@woli.jawara} Post ${index + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover/feed:scale-[1.05]"
                                    referrerPolicy="no-referrer"
                                  />

                                  {/* Instagram Hub Hover Overlay */}
                                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/feed:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 text-white p-2">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-xs md:text-md">❤️</span>
                                      <span className="font-sans font-bold text-[10px] md:text-xs tracking-tight">{likes}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-xs md:text-md">💬</span>
                                      <span className="font-sans font-bold text-[10px] md:text-xs tracking-tight">{comments}</span>
                                    </div>
                                  </div>

                                  {/* Post Index Indicator */}
                                  <div className="absolute bottom-1 right-1 md:bottom-2 md:right-2 bg-black/55 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-mono text-white/95 select-none pointer-events-none">
                                    {String(index + 1).padStart(2, '0')}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Bottom Info Status bar */}
                        <div className="px-5 py-3 md:px-6 bg-[#FAFAFA] dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[10px] font-mono text-gray-400">
                          <span>Official Campaign Concept</span>
                          <span>@woli.jawara</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* OFFLINE PRINT MEDIA - INTERACTIVE LEAFLET DESIGN */}
                  {selectedProject.printCampaigns && selectedProject.printCampaigns.length > 0 && (
                    <InteractiveLeaflet 
                      printCampaigns={selectedProject.printCampaigns} 
                      setZoomImage={setZoomImage} 
                    />
                  )}

                  {/* MERCHANDISE & MEDIA LURING SECTION - 2X2 GRID */}
                  <div className="space-y-5 text-left pt-2 pb-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="space-y-1">
                        <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-extrabold flex items-center gap-2">
                          <span>✦</span>
                          <span>Merchandise &amp; Offline Media</span>
                        </h5>
                        <h4 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 leading-tight">
                          Merchandise &amp; Offline Media
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#3574BB] dark:text-zinc-900 bg-[#3574BB]/10 dark:bg-zinc-100 px-3 py-1 rounded-full font-bold">
                        🎁 Promotional Souvenirs
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-semibold">
                      Real-world campaign application on tactile souvenirs to organically increase civic engagement. Each merchandise item is designed to be functional while reinforcing the public's visual memory of the mascot Woli.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "Woli Keychain Mockup", img: merchantKeychain, spec: "2-Sided Acrylic Keychain" },
                        { name: "Woli Campaign Mug", img: merchantMug, spec: "Premium Coated Ceramic Mug" },
                        { name: "Woli Canvas Totebag", img: merchantTotebag, spec: "Eco-Friendly Shopping Bag" },
                        { name: "Woli Educational Sticker", img: merchantSticker, spec: "Waterproof Vinyl Die-Cut Sticker" }
                      ].map((item, idx) => (
                        <div 
                          key={idx}
                          onClick={() => setZoomImage(item.img)}
                          className="group bg-brand-cream-dark/15 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-3.5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-[#3574BB] dark:hover:border-blue-400 cursor-zoom-in"
                        >
                          <div className="relative overflow-hidden rounded-xl border border-brand-brown/5 dark:border-zinc-800 bg-white dark:bg-zinc-950 aspect-square flex items-center justify-center p-2">
                            <img loading="lazy" decoding="async" src={item.img} 
                              alt={item.name} 
                              className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            {/* Zoom Indicator Icon Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <span className="bg-white/90 dark:bg-zinc-800 p-2 rounded-full text-brand-brown dark:text-zinc-200 text-sm font-bold shadow">🔍</span>
                            </div>
                          </div>
                          <div className="mt-2.5 text-left">
                            <span className="font-mono text-[8px] text-[#3574BB] dark:text-blue-400 uppercase font-bold tracking-wider block">{item.spec}</span>
                            <span className="font-sans font-extrabold text-[12px] text-brand-brown dark:text-zinc-200 block leading-tight mt-0.5">{item.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PUBLIC CAMPAIGN POSTERS SECTION - SIDE-BY-SIDE DOUBLE DISPLAY */}
                  <div className="space-y-5 text-left pt-2 pb-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-brown/10 pb-3">
                      <div className="space-y-1">
                        <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#3574BB] dark:text-blue-400 font-extrabold flex items-center gap-2">
                          <span>✦</span>
                          <span>Design Case Study Capsule / A2 Print Size</span>
                        </h5>
                        <h4 className="font-display font-bold text-lg text-brand-brown dark:text-zinc-100 leading-tight">
                          Design Case Study Capsule / A2 Print Size
                        </h4>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF8A8A] bg-[#FF8A8A]/10 px-3 py-1 rounded-full font-bold">
                        🖼️ Educational Poster
                      </span>
                    </div>

                    <p className="text-xs text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-semibold">
                      Large-format structured infographics (A2 size) installed across health facilities in Bandung, showcasing the direct correlation of the Wolbachia bacterium in breaking the transmission chain of dengue fever.
                    </p>

                    <div className="grid grid-cols-1 max-w-md mx-auto gap-5 pt-1 w-full">
                      {[
                        { 
                          title: "Dengue Fever & Wolbachia Connection Poster", 
                          subtitle: "PRIMARY EDUCATION", 
                          img: campaignPoster1, 
                          desc: "Scientifically explains how the Wolbachia bacterium neutralizes the Dengue virus inside the body of the Aedes aegypti mosquito." 
                        }
                      ].map((poster, idx) => (
                        <div 
                          key={idx}
                          onClick={() => setZoomImage(poster.img)}
                          className="group bg-brand-cream-dark/15 dark:bg-zinc-900/40 border border-brand-brown/10 dark:border-zinc-800 p-4 rounded-3xl transition-all duration-300 hover:shadow-md hover:border-brand-orange flex flex-col justify-between cursor-zoom-in"
                        >
                          <div className="relative bg-white dark:bg-zinc-950 border-[6px] border-[#eae4dd] dark:border-zinc-800 shadow-md rounded-xl overflow-hidden aspect-[3/4] flex items-center justify-center p-1.5 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:border-[#e3dbc2]">
                            <img loading="lazy" decoding="async" src={poster.img} 
                              alt={poster.title} 
                              className="w-full h-full object-contain filter saturate-[0.98] group-hover:scale-102"
                              referrerPolicy="no-referrer"
                            />
                            {/* Lightbox Trigger Overlay */}
                            <div className="absolute inset-0 bg-brand-orange/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-2 backdrop-blur-[1px]">
                              <span className="w-10 h-10 rounded-full bg-white dark:bg-zinc-800 text-brand-orange dark:text-zinc-200 flex items-center justify-center shadow-md font-bold text-lg select-none">🔍</span>
                              <span className="font-mono text-[9px] font-bold text-white uppercase tracking-wider">Zoom Poster</span>
                            </div>
                          </div>
                          <div className="mt-3.5 text-left space-y-1 font-sans">
                            <span className="font-mono text-[8px] font-black tracking-widest text-[#3574BB] dark:text-blue-400 uppercase bg-white dark:bg-zinc-800 px-2 py-0.5 rounded border border-[#3574BB]/15 dark:border-zinc-700 inline-block">{poster.subtitle}</span>
                            <h5 className="font-bold text-sm text-brand-brown dark:text-zinc-100 leading-tight pt-1">{poster.title}</h5>
                            <p className="text-[11px] text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed font-semibold">{poster.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stage of Execution */}
                  <div className="space-y-3.5 text-left pt-2">
                    <h5 className="font-mono text-[10px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-2">
                      <span className="text-brand-orange">✦</span>
                      <span>Design Campaign Execution Phases</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Simplifying highly dense medical & scientific data, condensing it into interactive visual assets easily understood by the general public.",
                        "Testing readability among elderly age groups to ensure font sizes and color schemes have optimal typographic contrast.",
                        "Deploying coordinated assets across community gathering points, covering both digital (social media) and print (physical banners) platforms with zero visual dissonance.",
                        "Ensuring complete standardization of these public communication assets in a professional Design Guidelines Manual."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed font-semibold">
                          <span className="text-brand-orange mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-brand-brown/10 dark:bg-zinc-800 text-brand-brown dark:text-zinc-200 border border-brand-brown/20 dark:border-zinc-700 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedProject.id === 'teras-cikapundung' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Clean & Minimalist Hero Identity for Teras Cikapundung */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white dark:bg-zinc-900 border border-brand-brown/10 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm text-left relative overflow-hidden group">
                    
                    {/* Left Column: Title, Category, Role & Description (Minimalist and clean) */}
                    <div className="md:col-span-7 space-y-4 z-10">
                      <div className="space-y-2">
                        <span 
                          className="text-[9.5px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[#2E7D32]/10 dark:bg-[#2E7D32]/20 text-[#2E7D32] dark:text-green-400 border border-[#2E7D32]/15 inline-block"
                        >
                          {selectedProject.category} &bull; Spatial &amp; Sign System 🗺️
                        </span>
                        
                        <h4 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight text-[#3E2723] dark:text-zinc-100 uppercase">
                          {selectedProject.title}
                        </h4>
                        
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-[10px] font-mono bg-brand-cream dark:bg-zinc-800 border border-brand-brown/15 dark:border-zinc-700 text-[#5C4A3C] dark:text-zinc-300 px-2.5 py-0.5 rounded font-extrabold uppercase">
                            Role: {selectedProject.role}
                          </span>
                          <span className="text-[10px] font-mono bg-[#2E7D32]/10 dark:bg-[#2E7D32]/20 text-[#2E7D32] dark:text-green-400 border border-[#2E7D32]/15 px-2.5 py-0.5 rounded font-extrabold uppercase">
                            Teras Cikapundung, Bandung
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-brand-brown/10">
                        <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#5C4A3C]/95 dark:text-zinc-300 font-medium">
                          {selectedProject.description}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Hero Wayfinding Sign (Tall/Full-height) & Woman Silhouette Overlay */}
                    <div className="md:col-span-5 flex justify-center items-center h-full min-h-[280px] md:min-h-[360px] relative">
                      {/* Decorative minimalist silhouette of a standing woman looking up/interrogating directions */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-12 opacity-80 transition-opacity duration-500 group-hover:opacity-20 pointer-events-none z-0">
                        <svg width="120" height="210" viewBox="0 0 100 200" fill="currentColor" className="text-[#2E7D32]/20 dark:text-green-400/10">
                          <circle cx="50" cy="35" r="14" />
                          <path d="M50 53c-15 0-22 10-22 25v30c0 5 4 8 8 8h6v64c0 6 5 10 10 10s10-4 10-10v-64h4c5 0 8-3 8-8V78c0-15-7-25-22-25z" />
                          <path d="M35 40c2-8 10-12 18-9 5 2 9 6 10 11-4-2-9-2-13 1-3 2-5 6-5 10l-10-13z" />
                        </svg>
                      </div>

                      {/* Main Wayfinding Signpost (project.logoUrl) */}
                      <div className="relative z-10 transition-transform duration-500 group-hover:scale-[1.05] flex justify-center items-center h-full max-h-[380px]">
                        <img loading="lazy" decoding="async" src={resolveLogoImage(selectedProject.logoUrl)} 
                          alt="Sistem Informasi Arah Tiang Penunjuk Teras Cikapundung"
                          className="h-full max-h-[360px] w-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.18)]"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Case Study Outcome Metric Highlights */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Strategic Measurable Outcomes</span>
                    </h5>
                    <div className="bg-[#2E7D32]/5 dark:bg-[#2E7D32]/10 border border-[#2E7D32]/20 dark:border-green-800/60 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1">
                        <span className="font-sans font-bold text-xs text-[#2E7D32] dark:text-green-400 uppercase tracking-widest block">
                          Verified Impact
                        </span>
                        <p className="font-sans text-xs sm:text-sm text-[#5C4A3C] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* INTERACTIVE MAP IMAGE GALLERY */}
                  <div className="space-y-4 text-left pt-2">
                    <div className="flex flex-col border-b border-[#3E2723]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#3E2723] dark:text-zinc-400 tracking-wider block">
                        🗺️ INTERACTIVE MAP &amp; SPATIAL INFOGRAPHIC
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Primary directional map and interactive spatial layout guide (Click to Zoom).
                      </span>
                    </div>

                    <div className="flex justify-center w-full">
                      {selectedProject.mapImages && selectedProject.mapImages[0] && (() => {
                        const resolvedImg = resolveStickerImage(selectedProject.mapImages[0]);
                        const label = "Primary Directional Map — Upper Area";
                        return (
                          <div 
                            onClick={() => setZoomImage(resolvedImg)}
                            className="group relative cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3 sm:p-4 rounded-3xl border border-brand-brown/15 dark:border-zinc-805 shadow-lg overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:border-brand-brown/30 dark:hover:border-zinc-700 w-full max-w-xl"
                          >
                            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-brand-cream-dark/20 dark:bg-zinc-950 flex items-center justify-center relative select-none">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={label}
                                className="max-w-full max-h-full object-contain filter contrast-[1.01]"
                                referrerPolicy="no-referrer"
                              />
                              {/* Overlay on hover */}
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-semibold flex-col gap-1.5">
                                <span className="p-2 rounded-full bg-white/20 select-none">🔍</span>
                                <span className="font-mono text-[10px] uppercase font-bold tracking-wider">Click to Zoom Image</span>
                              </div>
                            </div>
                            <div className="mt-3 px-1 py-0.5 text-center">
                              <span className="font-mono text-[9px] uppercase tracking-wider text-brand-orange font-bold block">
                                PRIMARY DIRECTIONAL MAP
                              </span>
                              <span className="font-sans text-xs font-bold text-[#3E2723] dark:text-zinc-200 leading-tight block mt-1">
                                {label}
                              </span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* EXTERNAL RESOURCE RESOURCE DOWNLOAD CENTER (Google Drive Access) */}
                  <div className="space-y-3 pt-4 text-left">
                    <div className="bg-[#2E7D32]/4 dark:bg-[#2E7D32]/10 border border-[#2E7D32]/15 dark:border-green-800/40 p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-sm space-y-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[#2E7D32] dark:text-green-400">
                          <Map className="w-4 h-4" />
                          <h5 className="font-sans font-black text-xs uppercase tracking-wider text-brand-orange">
                            Project Resources &amp; Documentation
                          </h5>
                        </div>
                        <h4 className="font-display font-bold text-sm text-[#3E2723] dark:text-zinc-100 leading-snug">
                          Access Complete Design Documentation &amp; Information Systems
                        </h4>
                        <p className="font-sans text-[10.5px] text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed">
                          All technical documents, infographic development sketches, and wayfinding visual guidelines for the Teras Cikapundung project have been uploaded to a secure Google Drive cloud repository for convenient access.
                        </p>
                      </div>

                      {/* Flex buttons area (flex row in desktop, flex col in mobile) */}
                      <div className="flex flex-col sm:flex-row gap-3 pt-1">
                        {selectedProject.mockupPdfDriveUrl && (
                          <a 
                            href={selectedProject.mockupPdfDriveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#2E7D32] text-white hover:bg-[#1B5E20] font-mono font-bold text-[9px] uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg text-center"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Open Full Infotainment Map Mockup</span>
                            <ExternalLink className="w-3 h-3 text-white/70" />
                          </a>
                        )}

                        {selectedProject.wayfindingPdfDriveUrl && (
                          <a 
                            href={selectedProject.wayfindingPdfDriveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#3E2723] dark:bg-zinc-800 text-[#FEFBF4] hover:bg-[#20140E] dark:hover:bg-zinc-700 font-mono font-bold text-[9px] uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg text-center"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download Wayfinding Guidelines Document</span>
                            <ExternalLink className="w-3 h-3 text-white/70" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left pt-2">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Spatial Design Execution Phases</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Conducting field surveys and mapping high-traffic nodes and visitor circulation diagrams at Teras Cikapundung.",
                        "Transforming raw landscape topography of the area into beautifully illustrated vector graphics with high legibility.",
                        "Defining typeface classifications and typography for short-to-medium-range direction signs optimized for day and night visibility.",
                        "Establishing structural guidelines for nature-inspired color palettes and distributing visual asset copies to cloud storage for public access."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed font-semibold">
                          <span className="text-brand-orange mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-[#2E7D32]/10 dark:bg-zinc-800 text-[#2E7D32] dark:text-zinc-200 border border-[#2E7D32]/20 dark:border-zinc-700 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedProject.id === 'deris-startup' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Clean & Minimalist Hero Identity for Deris Startup */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white dark:bg-zinc-900/60 border border-brand-brown/10 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm text-left relative overflow-hidden group">
                    
                    {/* Left Column: Title, Category, Role & Description (Minimalist and clean) */}
                    <div className="md:col-span-7 space-y-4 z-10">
                      <div className="space-y-2">
                        <span 
                          className="text-[9.5px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[#FFD537]/15 text-[#926102] border border-[#FFD537]/25 inline-block"
                        >
                          {selectedProject.category} &bull; Corporate Identity 🌟
                        </span>
                        
                        <h4 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight text-[#3E2723] dark:text-zinc-100 uppercase">
                          {selectedProject.title}
                        </h4>
                        
                        <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[10px]">
                          <span className="bg-brand-cream dark:bg-zinc-800 border border-brand-brown/15 dark:border-zinc-700 text-[#5C4A3C] dark:text-zinc-200 px-2.5 py-0.5 rounded font-extrabold uppercase">
                            Role: {selectedProject.role}
                          </span>
                          <span className="bg-[#FFD537]/10 dark:bg-zinc-800 text-[#926102] dark:text-[#FFE082] border border-[#FFD537]/15 dark:border-zinc-700 px-2.5 py-0.5 rounded font-extrabold uppercase">
                            Deris Startup, Active System
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-brand-brown/10">
                        <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#5C4A3C]/95 dark:text-zinc-300 font-medium">
                          {selectedProject.description}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Hero Corporate Logo visual */}
                    <div className="md:col-span-5 flex justify-center items-center h-full min-h-[200px] md:min-h-[260px] relative">
                      <div className="relative z-10 transition-transform duration-500 group-hover:scale-[1.05] flex justify-center items-center h-full max-h-[265px]">
                        <img loading="lazy" decoding="async" src={resolveLogoImage(selectedProject.logoUrl) || derisImg} 
                          alt="Logo Deris Startup Corporate"
                          className="h-full max-h-[240px] w-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] bg-[#000000] p-6 rounded-3xl border border-[#FFD537]/30"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Case Study Outcome Metric Highlights */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Strategic Measurable Outcomes</span>
                    </h5>
                    <div className="bg-brand-gold/10 dark:bg-zinc-900/60 border border-brand-gold/25 dark:border-zinc-800 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1">
                        <span className="font-sans font-bold text-xs text-[#9E6E15] dark:text-[#FFE082] uppercase tracking-widest block">
                          Verified Impact
                        </span>
                        <p className="font-sans text-xs sm:text-sm text-[#5C4A3C] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Logo Concept Evolution Section */}
                  <div className="space-y-4 text-left">
                    <div className="flex flex-col border-b border-[#3E2723]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#3E2723] dark:text-zinc-400 tracking-wider block">
                        📂 LOGO EVOLUTION &amp; CONCEPT SYSTEM
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Alternative primary logo variations and comprehensive visual system (Click to Zoom).
                      </span>
                    </div>

                    <div className="flex overflow-x-auto gap-5 pb-4 px-1 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-brand-brown/15 dark:scrollbar-thumb-zinc-700 scrollbar-track-transparent">
                      {selectedProject.logoConcepts && selectedProject.logoConcepts.map((conceptPath, idx) => {
                        const resolvedImg = resolveStickerImage(conceptPath);
                        const label = idx === 0 ? "Logo Deris Startup (Dark Version)" : "Logo Deris Startup (Light Version)";
                        const isWhiteLogo = conceptPath.toLowerCase().includes("putih");
                        return (
                          <div 
                            key={conceptPath}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="snap-align-start shrink-0 w-[240px] sm:w-[320px] group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-3xl border border-brand-brown/10 dark:border-zinc-800 shadow-md overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex flex-col justify-between"
                          >
                            <div className={`aspect-[4/3] w-full rounded-2xl overflow-hidden flex items-center justify-center relative select-none p-4 transition-colors duration-300 ${isWhiteLogo ? 'bg-[#000000] border border-[#FFD537]/20' : 'bg-brand-cream-dark/15 dark:bg-zinc-950'}`}>
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={label}
                                className="max-w-full max-h-full object-contain filter transition-all duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-semibold flex-col gap-1">
                                <span className="p-1.5 rounded-full bg-white/20">🔍</span>
                                <span className="font-mono text-[9px] uppercase font-bold tracking-wider">Zoom Concept</span>
                              </div>
                            </div>
                            <div className="mt-2 text-center">
                              <span className="font-mono text-[8.5px] uppercase tracking-wider text-brand-orange font-bold block">
                                ALTERNATIVE LOGO CONCEPT #{idx + 1}
                              </span>
                              <span className="font-sans text-[11px] font-bold text-[#3E2723] dark:text-zinc-200 leading-none block mt-1">
                                {label}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Download PDF brand handbook action button */}
                    <div className="bg-[#FFD537]/5 dark:bg-zinc-900/40 border border-[#FFD537]/20 dark:border-zinc-800 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                      <div className="space-y-1 text-left sm:max-w-md">
                        <h6 className="font-sans font-bold text-xs text-[#3E2723] dark:text-zinc-200">
                          Brand Guideline &amp; Standard Manual File
                        </h6>
                        <p className="font-sans text-[10px] text-[#5C4A3C]/80 dark:text-zinc-300 leading-relaxed font-semibold">
                          Access the complete Graphic Standard Manual (GSM) mapping out corporate colors, safe clear space margins, and the logo typography grid system for Deris Startup.
                        </p>
                      </div>
                      <a 
                        href="https://drive.google.com/file/d/1yI7Wl-ni5-6oZG-2Zbqf7Ok9UUlqMNvx/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3E2723] dark:bg-zinc-800 text-white hover:bg-brand-brown dark:hover:bg-zinc-700 font-mono font-bold text-[9px] uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>View Brand Guidelines (PDF)</span>
                        <ExternalLink className="w-3 h-3 text-white/70" />
                      </a>
                    </div>
                  </div>

                  {/* Brand Packaging & Apparel Showcase Section */}
                  <div className="space-y-4 text-left pt-2">
                    <div className="flex flex-col border-b border-[#3E2723]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#3E2723] dark:text-zinc-400 tracking-wider block">
                        👕 BRAND TOUCHPOINTS &amp; MERCHANDISE DEPLOYMENT
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Physical exploration of brand identity across premium garments, stationary, and product packaging.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-6">
                      {selectedProject.brandingImages && selectedProject.brandingImages.map((imgPath, idx) => {
                        const resolvedImg = resolveStickerImage(imgPath);
                        
                        // Determine dynamic aesthetic titles based on file names
                        let title = "Corporate Merchandise";
                        if (imgPath.includes("Kaos Deris Putih.png")) title = "T-Shirt Crewneck White Series";
                        else if (imgPath.includes("Kaos Deris.png")) title = "T-Shirt Black Edition Model";
                        else if (imgPath.includes("Kartu Nama DERIS.jpg")) title = "Signature Business Card Layout";
                        else if (imgPath.includes("Kartu Nama Deris.png")) title = "Brand Typography Business Card Logo";
                        else if (imgPath.includes("Label Tag")) title = "Premium Apparel Hanging Tag";
                        else if (imgPath.includes("Lanyard")) title = "Corporate Event ID Lanyard";
                        else if (imgPath.includes("Sign Mockup")) title = "Outdoor Cast Acrylic Circular Sign";
                        else if (imgPath.includes("Stamp")) title = "Handcrafted Wood Wax Sealing Stamp";

                        // Determine column span for layout variation in a 12-column grid
                        let colSpanClass = "md:col-span-4";
                        if (idx === 0 || idx === 1) {
                          colSpanClass = "md:col-span-6"; // Fills first row with two large apparel showcases
                        }

                        return (
                          <div 
                            key={imgPath}
                            onClick={() => setZoomImage(resolvedImg)}
                            className={`${colSpanClass} group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-2xl border border-brand-brown/10 dark:border-zinc-800 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                          >
                            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FAF6F0] dark:bg-zinc-950 border border-brand-brown/5 dark:border-zinc-800 flex items-center justify-center p-3 relative select-none">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={title}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-semibold flex-col gap-1">
                                <span className="p-1.5 rounded-full bg-white/20">🔍</span>
                                <span className="font-mono text-[9px] uppercase font-bold tracking-wider">Zoom Mockup</span>
                              </div>
                            </div>
                            <div className="mt-3 text-left">
                              <span className="font-mono text-[10px] uppercase tracking-wider text-brand-orange font-bold block">
                                TOUCHPOINT #{idx + 1}
                              </span>
                              <span className="font-sans text-xs sm:text-sm font-bold text-[#3E2723] dark:text-zinc-200 leading-snug block mt-1">
                                {title}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left pt-2">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Corporate Branding Execution Phases</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Conducting a comparative brand audit and formulating a modern infinity loop logo philosophy representing endless continuity.",
                        "Designing precise mathematical logo grid systems (Logo Grid Geometry) for consistent legibility across various garment sizes.",
                        "Drafting a comprehensive corporate handbook (Graphic Standard Manual) specifying colorways, safe distances, and custom typography.",
                        "Deploying full visual identities across interactive touchpoint mockups including fine fabrics, stationeries, namecards, and circular signage."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed font-semibold">
                          <span className="text-brand-orange mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-brand-brown/10 dark:bg-zinc-800 text-brand-brown dark:text-zinc-200 border border-brand-brown/20 dark:border-zinc-700 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedProject.id === 'seruni-vco' ? (
                <div className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Visual Header Banner Card */}
                  <div 
                    className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[220px] shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${selectedProject.colorAccent}, #1b5e20)` 
                    }}
                  >
                    <div className="absolute top-2 right-4 text-white/10 text-9xl font-black font-display font-mono select-none pointer-events-none">
                      VCO
                    </div>
                    <div className="space-y-3 relative z-10 text-left">
                      <div className="inline-flex items-center gap-1.5 bg-white/20 text-[#E8F5E9] px-3.5 py-1 rounded-full border border-white/10 text-[10px] uppercase font-bold tracking-wider">
                        🌴 PREMIUM FMCG PACKAGING DESIGN
                      </div>
                      <h4 className="font-sans font-black text-2xl md:text-4xl tracking-tight leading-tight text-white drop-shadow-sm">
                        {selectedProject.title}
                      </h4>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A5D6A7] font-bold">
                        ROLE: {selectedProject.role}
                      </p>
                    </div>
                  </div>

                  {/* Visi & Konteks Proyek */}
                  <div className="space-y-3.5 text-left bg-[#F4F9F4] dark:bg-zinc-900/60 p-6 rounded-3xl border border-[#D1E7D1] dark:border-zinc-800">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#4CAF50] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Project Vision &amp; Context</span>
                    </h5>
                    <p className="font-sans text-sm leading-relaxed text-[#2E4E30] dark:text-zinc-200 font-semibold">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Case Study Outcome Metric Highlights */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Strategic Measurable Outcomes</span>
                    </h5>
                    <div className="bg-[#E8F5E9] dark:bg-zinc-900/60 border border-[#A5D6A7] dark:border-zinc-800/85 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1">
                        <span className="font-sans font-bold text-xs text-[#2E7D32] dark:text-[#4CAF50] uppercase tracking-widest block">
                          Verified Impact
                        </span>
                        <p className="font-sans text-sm text-[#2E302F] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 1: Logo Geometric Construction */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#2E7D32]/10 dark:border-zinc-800 pb-3">
                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <div>
                          <span className="font-mono text-[9.5px] uppercase font-bold text-[#2E7D32] dark:text-[#4CAF50] tracking-wider block">
                            📐 GEOMETRIC CONSTRUCTION &amp; LOGO STYLE
                          </span>
                          <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                            Mathematical geometric construction exploration and alternative visual identity shape variations for Seruni VCO.
                          </span>
                        </div>
                        {selectedProject.brandPdfUrl ? (
                          <a 
                            href={selectedProject.brandPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 py-2 px-3.5 bg-[#2E7D32] text-white hover:bg-[#1B5E20] font-sans font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                          >
                            <span>📕 View Identity Guide (PDF)</span>
                            <span className="text-[11px]">➔</span>
                          </a>
                        ) : (
                          <div 
                            className="inline-flex items-center gap-2 py-2 px-3.5 bg-[#2E7D32]/25 dark:bg-zinc-800 text-[#1B5E20] dark:text-zinc-400 font-sans font-bold text-[10px] uppercase tracking-wider rounded-xl border border-[#2E7D32]/30 dark:border-zinc-700 select-none cursor-not-allowed opacity-80"
                          >
                            <span>📕 Identity PDF (Soon)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Horizontal Carousel or Grid for logo concepts */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      {selectedProject.logoConcepts && selectedProject.logoConcepts.map((conceptPath, idx) => {
                        const resolvedImg = resolveStickerImage(conceptPath);
                        let label = "Logo Concept";
                        if (conceptPath.includes("1-02.png")) label = "Symmetrical Grid Concept";
                        else if (conceptPath.includes("2-02.png")) label = "Minimalist Iconography";
                        else if (conceptPath.includes("3-02.png")) label = "Selected Primary Logo (Official)";
                        else if (conceptPath.includes("Logo_Saniy Faza Fadhilah-02.png")) label = "Secondary Identity Seal";
                        else if (conceptPath.includes("Logo_Saniy Faza Fadhilah-03.png")) label = "Circular Shape Badge";

                        return (
                          <div 
                            key={conceptPath}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3 rounded-2xl border border-[#2E7D32]/10 dark:border-zinc-800 shadow-md overflow-hidden transition-all duration-300 hover:scale-[1.04] hover:shadow-lg flex flex-col justify-between"
                          >
                            <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#F4FBF4] dark:bg-zinc-950 flex items-center justify-center relative select-none p-4 border border-zinc-800/10">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={label}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="font-mono text-[8px] text-white font-bold uppercase tracking-wider">Zoom</span>
                              </div>
                            </div>
                            <div className="mt-2 text-left">
                              <span className="font-sans text-[10px] font-black text-[#2E7D32] dark:text-[#4CAF50] truncate block">
                                {label}
                              </span>
                              <span className="font-mono text-[7.5px] text-[#A69B8F] uppercase block tracking-widest mt-0.5">
                                CONCEPT #{idx + 1}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* SECTION 2: Packaging Mockup & Product Deployment (CSS Grid responsif: 3 kolom di desktop, 1 kolom di mobile) */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#2E7D32]/10 dark:border-zinc-800 pb-3 block">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#2E7D32] dark:text-[#4CAF50] tracking-wider block">
                        📦 PACKAGING MOCKUP &amp; PRODUCT DEPLOYMENT
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Showcase of premium physical packaging, VCO (Virgin Coconut Oil) bottles in front-back views, outer box mockups, promotional advertising posters, and lifestyle shoots.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {selectedProject.brandingImages && selectedProject.brandingImages.map((imgPath, idx) => {
                        const resolvedImg = resolveStickerImage(imgPath);
                        
                        // Custom labels based on the file names
                        let title = "Seruni VCO Touchpoint";
                        if (imgPath.includes("1.jpg")) title = "Natural Background Mockup (Lifestyle)";
                        else if (imgPath.includes("2.jpg")) title = "Natural Visual & Coconut Presentation";
                        else if (imgPath.includes("botol belakangg") || imgPath.includes("botol belakangg new.png")) title = "VCO Bottle Packaging (Back View)";
                        else if (imgPath.includes("botol depann") || imgPath.includes("botol depann.png")) title = "VCO Bottle Packaging (Front View)";
                        else if (imgPath.includes("Mockup Poster") || imgPath.includes("Mockup Poster.png")) title = "Official Brand Promotional & Advertising Poster";
                        else if (imgPath.includes("Package Boxx") || imgPath.includes("Package Boxx new.png")) title = "Premium Packaging Box Mockup Specification";

                        return (
                          <div 
                            key={imgPath}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3 sm:p-4 rounded-2xl border border-[#2E7D32]/10 dark:border-zinc-800 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                          >
                            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F7FBF7] dark:bg-zinc-950 border border-[#2E7D32]/5 dark:border-zinc-800 flex items-center justify-center p-2 relative select-none">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={title}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs text-white font-semibold flex-col gap-1">
                                <span className="p-1.5 rounded-full bg-white/20">🔍</span>
                                <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-[#FFD537]">Click for Details</span>
                              </div>
                            </div>
                            <div className="mt-3 text-left">
                              <span className="font-mono text-[9px] uppercase tracking-wider text-[#4CAF50] font-bold block">
                                PACKAGING DETAIL #{idx + 1}
                              </span>
                              <span className="font-sans text-xs sm:text-sm font-bold text-[#1E3A2F] dark:text-zinc-200 leading-snug block mt-1">
                                {title}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left pt-2 pb-4">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Seruni Design Execution Phases</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Conducting market analysis of VCO products to formulate unique visual differentiators that are clean, natural, and hygienic.",
                        "Developing an iconic bottle logo design that blends the silhouette of a fresh coconut, pure VCO oil droplet, and natural green leaves.",
                        "Drafting a natural color scheme with organic green and pure white to represent the absolute purity of the Virgin Coconut Oil.",
                        "Designing blueprint specifications for the bottle packaging and paperbags, simulating back-label nutrition facts and front branding layout under FMCG retail standards."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#2E4E30]/90 dark:text-zinc-200 leading-relaxed">
                          <span className="text-[#4CAF50] mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7]/35 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              ) : selectedProject.id === 'mocca-friends' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto bg-brand-cream dark:bg-zinc-950" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Visual Header Banner Card */}
                  <div 
                    className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[240px] shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${selectedProject.colorAccent}, #d33c11)` 
                    }}
                  >
                    <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display font-mono select-none pointer-events-none">
                      MOCCA
                    </div>
                    <div className="space-y-3 relative z-10 text-left">
                      <div className="inline-flex items-center gap-1.5 bg-white/20 text-[#FFF5F2] px-3.5 py-1 rounded-full border border-white/10 text-[10px] uppercase font-bold tracking-wider">
                        🎵 BOXSET &amp; PHYSICAL ALBUM PACKAGING DESIGN
                      </div>
                      <h4 className="font-sans font-black text-2xl md:text-3xl tracking-tight leading-tight text-white drop-shadow-sm uppercase">
                        {selectedProject.title}
                      </h4>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFCCBC] font-bold">
                        ROLE: {selectedProject.role}
                      </p>
                    </div>
                  </div>

                  {/* Visi & Konteks Proyek */}
                  <div className="space-y-3.5 text-left bg-[#FFF0EB] dark:bg-zinc-900/60 p-6 rounded-3xl border border-[#FFCCBC]/50 dark:border-zinc-800">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#F05223] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Project Vision &amp; Context</span>
                    </h5>
                    <p className="font-sans text-sm leading-relaxed text-[#5C2A1E] dark:text-zinc-200 font-semibold">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Case Study Outcome Metric Highlights */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Strategic Impact &amp; Campaign Outcomes</span>
                    </h5>
                    <div className="bg-[#FFF3E0] dark:bg-zinc-900/60 border border-[#FFB74D]/45 dark:border-zinc-800 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1">
                        <span className="font-sans font-bold text-xs text-[#E65100] dark:text-[#FF7043] uppercase tracking-widest block">
                          Physical Impact &amp; Listener Engagement
                        </span>
                        <p className="font-sans text-sm text-[#3E2723] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CORE IDENTITY & LOGO BRANDING SECTION */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#F05223]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#F05223] dark:text-[#FF7043] tracking-wider block">
                        📐 CORE IDENTITY &amp; LOGO BRANDING
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Primary visual identity system, Mocca wordmark, and construction exploration of retro, welcoming typography.
                      </span>
                    </div>

                    {/* Logo Concepts Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      {selectedProject.logoConcepts && selectedProject.logoConcepts.map((conceptPath, idx) => {
                        const resolvedImg = resolveStickerImage(conceptPath);
                        let label = "Logo Concept";
                        if (conceptPath.includes("Logo Design.png")) label = "Typography Sketch Exploration";
                        else if (conceptPath.includes("Mocca.png")) label = "Official Retro Orange Wordmark";

                        return (
                          <div 
                            key={conceptPath}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md flex flex-col justify-between"
                          >
                            <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#FFF9F6] dark:bg-zinc-950 flex items-center justify-center relative select-none p-4 border border-[#F05223]/5 dark:border-zinc-800">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={label}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-all duration-300"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center max-h-12">
                                <span className="font-mono text-[8.5px] text-white font-bold uppercase tracking-wider">Zoom</span>
                              </div>
                            </div>
                            <div className="mt-2 text-left">
                              <span className="font-sans text-[11px] font-black text-[#F05223] dark:text-[#FF7043] truncate block">
                                {label}
                              </span>
                              <span className="font-mono text-[7.5px] text-[#A69B8F] dark:text-zinc-400 block tracking-widest mt-0.5">
                                LOGO CONCEPT #{idx + 1}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Google Drive Document Access Hub */}
                    <div className="bg-white dark:bg-zinc-900/60 rounded-2xl p-5 border border-[#F05223]/10 dark:border-zinc-800 space-y-3.5">
                      <span className="font-mono text-[8.5px] uppercase font-bold text-[#A69B8F] dark:text-zinc-400 block tracking-wider">
                        📂 DESIGN FILES &amp; MASTER DOCUMENTS HUB (GOOGLE DRIVE)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a 
                          href={selectedProject.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-[#FDF9F7] dark:bg-zinc-950 hover:bg-[#FFF0EB] dark:hover:bg-zinc-900 rounded-xl border border-[#F05223]/15 dark:border-zinc-800 transition-all duration-200 group/link"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">📕</span>
                            <div className="text-left">
                              <span className="font-sans text-xs font-bold text-[#5C2A1E] dark:text-zinc-200 block">Complete Visual Guide Document</span>
                              <span className="font-mono text-[8.5px] text-[#A69B8F] dark:text-zinc-400 uppercase">Mocca.pdf on Drive</span>
                            </div>
                          </div>
                          <span className="text-[#F05223] dark:text-[#FF7043] transition-transform duration-200 group-hover/link:translate-x-1 font-sans font-bold text-xs">➔</span>
                        </a>

                        <a 
                          href={selectedProject.cdPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-[#FDF9F7] dark:bg-zinc-950 hover:bg-[#FFF0EB] dark:hover:bg-zinc-900 rounded-xl border border-[#F05223]/15 dark:border-zinc-800 transition-all duration-200 group/link"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">💿</span>
                            <div className="text-left">
                              <span className="font-sans text-xs font-bold text-[#5C2A1E] dark:text-zinc-200 block">Printed CD Album Design</span>
                              <span className="font-mono text-[8.5px] text-[#A69B8F] dark:text-zinc-400 uppercase">CD.pdf on Drive</span>
                            </div>
                          </div>
                          <span className="text-[#F05223] dark:text-[#FF7043] transition-transform duration-200 group-hover/link:translate-x-1 font-sans font-bold text-xs">➔</span>
                        </a>

                        <a 
                          href={selectedProject.stickerPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-[#FDF9F7] dark:bg-zinc-950 hover:bg-[#FFF0EB] dark:hover:bg-zinc-900 rounded-xl border border-[#F05223]/15 dark:border-zinc-800 transition-all duration-200 group/link"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">✨</span>
                            <div className="text-left">
                              <span className="font-sans text-xs font-bold text-[#5C2A1E] dark:text-zinc-200 block">Collection Sticker Pack</span>
                              <span className="font-mono text-[8.5px] text-[#A69B8F] dark:text-zinc-400 uppercase">Sticker.pdf on Drive</span>
                            </div>
                          </div>
                          <span className="text-[#F05223] dark:text-[#FF7043] transition-transform duration-200 group-hover/link:translate-x-1 font-sans font-bold text-xs">➔</span>
                        </a>

                        <a 
                          href={selectedProject.sourceFileAiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-[#F05223] hover:bg-[#d33c11] rounded-xl transition-all duration-200 group/link text-white shadow-sm"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">💻</span>
                            <div className="text-left">
                              <span className="font-sans text-xs font-bold text-white block">Vector Assets (Corel/Illustrator Master)</span>
                              <span className="font-mono text-[8.5px] text-[#FFCCBC] dark:text-[#FFCCBC]/70 uppercase">Master Mocca.ai File on Drive</span>
                            </div>
                          </div>
                          <span className="text-white transition-transform duration-200 group-hover/link:translate-x-1 font-sans font-bold text-xs">➔</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* SUB-SECTION 1: THE BAND CHARACTER & INSTRUMENT ARTWORK (Aset Ilustrasi Personel) */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#F05223]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#F05223] dark:text-[#FF7043] tracking-wider block">
                        👥 SUB-SECTION 1: BAND CHARACTERS &amp; INSTRUMENT ILLUSTRATIONS
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Specialized vector art creations for each individual band member: Arina, Riko, Toma, and Indra, complete with their signature instruments.
                      </span>
                    </div>

                    {/* Interactive Character Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        {
                          name: "Arina (Vocals & Flute)",
                          desc: "Traces of Arina's cheerful performance styled in her iconic stage dress.",
                          images: ["ARINA K.png", "arina.png", "arina konser p.png", "seluling.png"],
                          bg: "bg-[#FFF2F2] border-[#FFCDCD]"
                        },
                        {
                          name: "Riko (Guitar)",
                          desc: "Retro styling capturing Riko's intricate guitar lineart contours.",
                          images: ["RIKO K.png", "lineart-riko.png", "riko konser.png", "GITAR 1.png"],
                          bg: "bg-[#FFF9F2] border-[#FFE9CD]"
                        },
                        {
                          name: "Toma (Bass)",
                          desc: "Expressive and bold alignments mapping out clean bass-guitar vector segments.",
                          images: ["TOMA K.png", "lineart-toma.png", "TOMA - pc.png", "toma konser.png", "BASS 2.png"],
                          bg: "bg-[#F2FBF2] border-[#CDFECE]"
                        },
                        {
                          name: "Indra (Drams)",
                          desc: "Rhythmic character outlines focusing on the band's veteran percussion maestro.",
                          images: ["INDRA K.png", "lineart-indra.png", "drum.png"],
                          bg: "bg-[#F2F9FC] border-[#CDEDFE]"
                        }
                      ].map((char) => {
                        // Find the first available image that actually exists in brandingImages
                        const chosenImgName = char.images.find(imgName => 
                          selectedProject.brandingImages?.some(bi => bi.endsWith('/' + imgName))
                        ) || char.images[0];
                        
                        const resolvedImg = resolveStickerImage(`/src/assets/images/${chosenImgName}`);

                        return (
                          <div 
                            key={char.name}
                            onClick={() => setZoomImage(resolvedImg)}
                            className={`group cursor-zoom-in ${char.bg} dark:bg-zinc-900/60 p-4 rounded-3xl border dark:border-zinc-800 shadow-md hover:shadow-xl hover:-translate-y-2 hover:scale-[1.05] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                          >
                            <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-white/50 dark:bg-zinc-950/80 flex items-center justify-center p-3 relative select-none">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={char.name}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-110 transition-transform duration-500 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-[8px] text-white font-mono font-bold uppercase tracking-widest max-h-12">
                                CLICK TO EXPAND HIGH-RESOLUTION SOURCE
                              </div>
                            </div>
                            <div className="mt-3 text-left">
                              <h6 className="font-sans text-xs font-black text-[#5C2A1E] dark:text-zinc-100 truncate block m-0">
                                {char.name}
                              </h6>
                              <p className="font-sans text-[9px] text-[#A69B8F] dark:text-zinc-400 leading-snug mt-1 line-clamp-2">
                                {char.desc}
                              </p>
                              <div className="flex gap-1 flex-wrap mt-2">
                                {char.images.slice(0, 2).map((imgName, i) => (
                                  <span key={i} className="font-mono text-[7px] bg-white/80 dark:bg-zinc-800 text-[#5C2A1E] dark:text-zinc-200 px-1.5 py-0.5 rounded border border-[#F05223]/10 dark:border-zinc-700 uppercase tracking-tight block">
                                    {imgName.includes('K.') ? 'LIVE ART' : imgName.includes('lineart') ? 'LINE ART' : 'ASSET PREVIEW'}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Additional band graphic asset collage */}
                    <div className="bg-white dark:bg-zinc-900/60 rounded-2xl p-4 border border-[#F05223]/10 dark:border-zinc-800">
                      <span className="font-mono text-[8px] uppercase tracking-wider text-[#A69B8F] dark:text-zinc-400 block mb-3 font-extrabold">
                        🎨 DYNAMIC VECTOR COLLAGES (ACCENT ASSETS)
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {["drum.png", "seluling.png", "BASS 2.png", "GITAR 1.png", "aaa-14.png", "aaa-15.png"].map((imgName, idx) => {
                          const resolved = resolveStickerImage(`/src/assets/images/${imgName}`);
                          return (
                            <div 
                              key={idx}
                              onClick={() => setZoomImage(resolved)}
                              className="w-14 h-14 rounded-xl bg-[#FFF9F6] dark:bg-zinc-950 border border-[#F05223]/10 dark:border-zinc-800 flex items-center justify-center p-2.5 cursor-zoom-in hover:scale-110 hover:-rotate-3 transition-transform duration-200 shadow-sm"
                            >
                              <img loading="lazy" decoding="async" src={resolved} 
                                alt={imgName} 
                                className="max-w-full max-h-full object-contain"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* SUB-SECTION 2: EDUCATIONAL LYRIC BOOK PAGES (Mekat Halaman Buku Lirik) */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#F05223]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#F05223] dark:text-[#FF7043] tracking-wider block">
                        📖 SUB-SECTION 2: EDUCATIONAL LYRIC BOOK (10 FULL PAGES)
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        A comprehensive 10-page lyric booklet embedded with inviting, modern color harmonies customized for active readers.
                      </span>
                    </div>

                    {/* Horizontal Scroll Carousel */}
                    <div className="relative">
                      <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-thin scrollbar-thumb-[#F05223]/30 scrollbar-track-transparent snap-x snap-mandatory">
                        {[
                          "BUKU LIRIK-01.jpg",
                          "BUKU LIRIK-02.jpg",
                          "BUKU LIRIK-03.jpg",
                          "BUKU LIRIK-04.jpg",
                          "BUKU LIRIK-05.jpg",
                          "BUKU LIRIK-06.jpg",
                          "BUKU LIRIK-07.jpg",
                          "BUKU LIRIK-08.jpg",
                          "BUKU LIRIK-9.jpg",
                          "BUKU LIRIK-10.jpg"
                        ].map((pageName, idx) => {
                          const resolvedImg = resolveStickerImage(`/src/assets/images/${pageName}`);
                          return (
                            <div 
                              key={pageName}
                              onClick={() => setZoomImage(resolvedImg)}
                              className="min-w-[180px] sm:min-w-[240px] max-w-[260px] snap-start shrink-0 group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-sm hover:shadow-lg transition-all duration-300"
                            >
                              <div className="aspect-[3/4] w-full bg-[#FFF9F6] dark:bg-zinc-950 rounded-xl overflow-hidden flex items-center justify-center relative select-none border border-black/5 dark:border-zinc-800">
                                <img loading="lazy" decoding="async" src={resolvedImg} 
                                  alt={`Page ${idx + 1}`}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                  <span className="text-[10px] font-bold text-[#FFD537] bg-black/50 px-2.5 py-1 rounded-full uppercase tracking-wider">Zoom</span>
                                </div>
                              </div>
                              <div className="mt-2 text-center">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-bold block">
                                  Lyric Book
                                </span>
                                <span className="font-sans text-xs font-black text-[#5C2A1E] dark:text-zinc-200 block">
                                  LYRIC BOOK PAGE {idx + 1}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      
                      {/* Aesthetic scroll helper banner */}
                      <div className="flex justify-between items-center text-[#A69B8F] dark:text-zinc-400 font-mono text-[8.5px] px-2 py-1.5 bg-[#FFF0EB] dark:bg-zinc-950 rounded-lg mt-2 border border-transparent dark:border-zinc-800">
                        <span>◀ SWIPE LEFT &amp; RIGHT</span>
                        <span>10 HIGHLIGHT PAGES OF LYRIC BOOKLET</span>
                        <span>SWIPE TO REVEAL SPREADS ▶</span>
                      </div>
                    </div>
                  </div>

                  {/* SUB-SECTION 3: ALBUM PACKAGING & BOXSET SHOWCASE (Fisik CD & Box) */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#F05223]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#F05223] dark:text-[#FF7043] tracking-wider block">
                        💿 SUB-SECTION 3: PHYSICAL PACKAGING SHOWCASE &amp; BOXSET
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Visual representations (mockups) of custom retro boxset containers, compact discs (CD), and structural sleeve booklets.
                      </span>
                    </div>

                    {/* Asymmetrical Grid Showcase */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Boxset Left Side: 2 Columns Large Showcase */}
                      <div className="md:col-span-2 space-y-4">
                        <div 
                          onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/boxx.png"))}
                          className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-3xl border border-[#F05223]/10 dark:border-zinc-800 shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                          <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#FFFBF9] dark:bg-zinc-950 flex items-center justify-center p-4 border border-[#F05223]/5 dark:border-zinc-800">
                            <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/boxx.png")} 
                              alt="Premium Boxset Packaging"
                              className="max-h-full max-w-full object-contain filter group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="mt-3 text-left">
                            <span className="font-mono text-[8.5px] text-[#F05223] dark:text-[#FF7043] uppercase font-bold tracking-widest block">PRIMARY DELIVERABLE</span>
                            <h6 className="font-sans font-black text-sm text-[#5C2A1E] dark:text-zinc-100 mt-0.5">Premium Boxset Exterior Configuration</h6>
                            <p className="font-sans text-[11px] text-[#A69B8F] dark:text-zinc-400 leading-snug">Heavyweight protective carton customized with premium textures and orange linear details.</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div 
                            onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/mocca friends.png"))}
                            className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md hover:shadow-xl transition-all duration-300"
                          >
                            <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#FFF9F6] dark:bg-zinc-950 flex items-center justify-center p-2 border border-black/5 dark:border-zinc-800">
                              <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/mocca friends.png")} 
                                alt="Band Photo Collage"
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <span className="font-sans text-[10px] font-bold text-[#5C2A1E] dark:text-zinc-200 block mt-1.5 truncate">Band Member Mascot Character Collage</span>
                          </div>

                          <div 
                            onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/MOCCA.png"))}
                            className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md hover:shadow-xl transition-all duration-300"
                          >
                            <div className="aspect-square w-full rounded-xl overflow-hidden bg-white dark:bg-zinc-950 flex items-center justify-center p-2 border border-black/5 dark:border-zinc-800">
                              <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/MOCCA.png")} 
                                alt="Band Emblem"
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <span className="font-sans text-[10px] font-bold text-[#5C2A1E] dark:text-zinc-200 block mt-1.5 truncate">Official Retro Logo Emblem Insignia</span>
                          </div>
                        </div>
                      </div>

                      {/* Boxset Right Side: Compact Disc & Digipack details */}
                      <div className="space-y-4">
                        <div 
                          onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/CDa-01.png"))}
                          className="group cursor-zoom-in bg-[#3F2E2C] text-white p-4 rounded-3xl border border-[#F05223]/20 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                        >
                          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white/5 flex items-center justify-center p-4 border border-white/10">
                            <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/CDa-01.png")} 
                              alt="Printed CD Digipack"
                              className="max-h-full max-w-full object-contain filter group-hover:rotate-12 transition-transform duration-700 ease-out animate-spin-slow"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="mt-3 text-left">
                            <span className="font-mono text-[8.5px] text-[#FFEFA6] uppercase font-bold tracking-widest block">PRINT ARCHIVE</span>
                            <h6 className="font-sans font-black text-sm text-white mt-0.5">Compact Disc Surface Design (CD)</h6>
                            <p className="font-sans text-[11px] text-[#FFCCBC] leading-snug">Direct flat-disc output utilizing soft pastel-peach transitions to match overall packaging dynamics.</p>
                          </div>
                        </div>

                        <div 
                          onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/Ilustrasi cover-01.jpg"))}
                          className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3.5 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md hover:shadow-xl transition-all duration-300"
                        >
                          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FFFBF9] dark:bg-zinc-950 flex items-center justify-center p-2 border border-black/5 dark:border-zinc-800">
                            <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/Ilustrasi cover-01.jpg")} 
                              alt="Digipack Panel Illustration"
                              className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <span className="font-sans text-xs font-bold text-[#5C2A1E] dark:text-zinc-200 block mt-2 text-left">Interior Sleeve Panel Illustrations</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* SUB-SECTION 4: EXCLUSIVE MERCHANDISE & POSTER DEPLOYMENT */}
                  <div className="space-y-5 text-left pt-2 pb-2">
                    <div className="flex flex-col border-b border-[#F05223]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#F05223] dark:text-[#FF7043] tracking-wider block">
                        👕 SUB-SECTION 4: MERCHANDISE SOUVENIRS &amp; COLLATERAL
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Adapting vector-drawn assets onto commercial fashion and publicity deliverables, namely: t-shirts, canvas totebags, and posters.
                      </span>
                    </div>

                    {/* Masonry-like Grid for merchandise and posters */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      
                      {/* Merchant Card 1: Totebag */}
                      <div 
                        onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/Totebag-01.png"))}
                        className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-3xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#FFF9F6] dark:bg-zinc-950 border border-black/5 dark:border-zinc-800 flex items-center justify-center p-4">
                          <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/Totebag-01.png")} 
                            alt="Exclusive Totebag"
                            className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500 ease-out"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="mt-3 text-left">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#F05223] dark:text-[#FF7043] font-bold block">MERCHANDISE</span>
                          <span className="font-sans text-xs sm:text-sm font-bold text-[#1E3A2F] dark:text-zinc-200 block mt-0.5">Canvas Totebag Mockup</span>
                        </div>
                      </div>

                      {/* Merchant Card 2: Poster */}
                      <div 
                        onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/POSTER_Artboard 2.jpg"))}
                        className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-3xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#FFF9F6] dark:bg-zinc-950 border border-black/5 dark:border-zinc-800 flex items-center justify-center p-4">
                          <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/POSTER_Artboard 2.jpg")} 
                            alt="Concert Poster 1"
                            className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500 ease-out"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="mt-3 text-left">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#F05223] dark:text-[#FF7043] font-bold block">PRINT POSTER</span>
                          <span className="font-sans text-xs sm:text-sm font-bold text-[#1E3A2F] dark:text-zinc-200 block mt-0.5">Stage Poster &amp; Concert Flyer #1</span>
                        </div>
                      </div>

                      {/* Merchant Card 3: T-Shirt */}
                      <div 
                        onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/T-Shirt_Artboard 3.png"))}
                        className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-4 rounded-3xl border border-[#F05223]/10 dark:border-zinc-800 shadow-md hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#FFF9F6] dark:bg-zinc-950 border border-black/5 dark:border-zinc-800 flex items-center justify-center p-4">
                          <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/T-Shirt_Artboard 3.png")} 
                            alt="T-Shirt Design"
                            className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500 ease-out"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="mt-3 text-left">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#F05223] dark:text-[#FF7043] font-bold block">LIMITED APPAREL</span>
                          <span className="font-sans text-xs sm:text-sm font-bold text-[#1E3A2F] dark:text-zinc-200 block mt-0.5">Cream-Dyed Musician T-Shirt (Front Profile)</span>
                        </div>
                      </div>

                    </div>

                    {/* Additional vector apparel layouts (T-Shirt Back/Poster 2) */}
                    <div className="grid grid-cols-2 gap-4 mt-2">
                       <div 
                        onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/T-Shirt_Artboard 4.png"))}
                        className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3.5 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-sm flex items-center gap-3"
                      >
                        <div className="w-16 h-16 shrink-0 rounded-lg bg-[#FFF9F6] dark:bg-zinc-950 border border-[#F05223]/10 dark:border-zinc-800 flex items-center justify-center p-1.5 overflow-hidden">
                          <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/T-Shirt_Artboard 4.png")} alt="T-Shirt Back View" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer"/>
                        </div>
                        <div className="text-left font-sans">
                          <span className="font-semibold text-xs text-[#5C2A1E] dark:text-zinc-200 block">Retro Apparel Variant #2 (Back Profile)</span>
                          <span className="font-mono text-[8px] text-[#A69B8F] dark:text-zinc-400 block">T-Shirt Back Design</span>
                        </div>
                      </div>

                      <div 
                        onClick={() => setZoomImage(resolveStickerImage("/src/assets/images/POSTER_Artboard 3.jpg"))}
                        className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-3.5 rounded-2xl border border-[#F05223]/10 dark:border-zinc-800 shadow-sm flex items-center gap-3"
                      >
                        <div className="w-16 h-16 shrink-0 rounded-lg bg-[#FFF9F6] dark:bg-zinc-950 border border-[#F05223]/10 dark:border-zinc-800 flex items-center justify-center p-1.5 overflow-hidden">
                          <img loading="lazy" decoding="async" src={resolveStickerImage("/src/assets/images/POSTER_Artboard 3.jpg")} alt="Concert Poster 2" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer"/>
                        </div>
                        <div className="text-left font-sans">
                          <span className="font-semibold text-xs text-[#5C2A1E] dark:text-zinc-200 block">Custom Concert Flyer Variant #2</span>
                          <span className="font-mono text-[8px] text-[#A69B8F] dark:text-zinc-400 block">Alternative Publicity Resource</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left pt-2 pb-4">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Mocca Friends Design Execution Breakdown</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Carrying out structural studies on physical boxset templates whilst staying within budget guidelines.",
                        "Creating custom mascot iconography for the band members inspired by Mocca's classic acoustic aesthetic.",
                        "Directing balanced typographic layouts for the 10-page pocketbook lyric anthology sheets.",
                        "Performing graphic print pre-flight checks and CMYK gamut alignments inside Illustrator (.AI) files to secure optimal color matching."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C2A1E]/90 dark:text-zinc-300 leading-relaxed">
                          <span className="text-[#F05223] mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10 dark:border-zinc-800">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-[#FFF0EB] dark:bg-zinc-900/60 text-[#F05223] dark:text-[#FF7043] border border-[#FFCCBC]/35 dark:border-zinc-800 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              ) : selectedProject.id === 'putra-buluh' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto bg-brand-cream dark:bg-zinc-950" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Visual Header Banner Card */}
                  <div 
                    className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[240px] shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${selectedProject.colorAccent}, #d35400)` 
                    }}
                  >
                    <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display font-mono select-none pointer-events-none">
                      BULUH
                    </div>
                    <div className="space-y-3 relative z-10 text-left">
                      <div className="inline-flex items-center gap-1.5 bg-white/20 text-[#FFF5F2] px-3.5 py-1 rounded-full border border-white/10 text-[10px] uppercase font-bold tracking-wider">
                        🍗 LOGO SYSTEM &amp; CULINARY BRAND IDENTITY
                      </div>
                      <h4 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight text-white drop-shadow-md">
                        {selectedProject.title}
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-[#FFEBE5] max-w-xl font-medium leading-relaxed">
                        Bold, dynamic, and savory branding identity structured for family-cherished fried chicken diners.
                      </p>
                    </div>
                    
                    {/* Floating organic dots */}
                    <div className="absolute top-4 left-6 w-3 h-3 rounded-full bg-white/10" />
                    <div className="absolute top-1/3 right-12 w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="absolute bottom-12 left-1/2 w-2 h-2 rounded-full bg-white/15" />
                  </div>

                  {/* Summary grid stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#FFF8F5] dark:bg-zinc-900/60 p-5 rounded-2xl border border-[#EF7D24]/15 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
                      <span className="text-3xl shrink-0">🤝</span>
                      <div className="space-y-1 text-left">
                        <span className="font-sans font-bold text-xs text-[#EF7D24] dark:text-[#FF9800] uppercase tracking-widest block">
                          Design Role
                        </span>
                        <p className="font-sans text-sm text-[#4E3625] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.role}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#FFF8F5] dark:bg-zinc-900/60 p-5 rounded-2xl border border-[#EF7D24]/15 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1 text-left">
                        <span className="font-sans font-bold text-xs text-[#EF7D24] dark:text-[#FF9800] uppercase tracking-widest block">
                          Identity Impact
                        </span>
                        <p className="font-sans text-sm text-[#4E3625] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* SEKSI 1: Logo & Konstruksinya */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#EF7D24]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#EF7D24] dark:text-[#FF9800] tracking-wider block">
                        📐 VISUAL IDENTITY SYSTEM &amp; LOGO CONSTRUCTION
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Primary visual systems, structural geometric blueprints of buluh01 &amp; buluh02, default clear zones, and final master vector prints.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProject.logoConcepts && selectedProject.logoConcepts.map((conceptPath, idx) => {
                        const resolvedImg = resolveStickerImage(conceptPath);
                        let label = "Sketch Exploration & Conventions";
                        if (conceptPath.includes("buluh01")) {
                          label = "Buluh Logo Construction - Option Variant A";
                        } else if (conceptPath.includes("buluh02")) {
                          label = "Buluh Logo Construction - Option Variant B";
                        } else if (conceptPath.includes("clear space logo")) {
                          label = "Borders & Clear Zone Grid Rules";
                        } else if (conceptPath.includes("Logo-02")) {
                          label = "Official Vibrant Colored Seal & Stamp";
                        }

                        return (
                          <div 
                            key={idx}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="bg-white dark:bg-zinc-900/60 p-4 rounded-2xl border border-[#EF7D24]/15 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-2 group cursor-zoom-in transition-all duration-300 ease-out flex flex-col justify-between"
                          >
                            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 flex items-center justify-center p-3 border border-black/5 dark:border-zinc-800 relative">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={label}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="bg-white/90 text-[#EF7D24] text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded shadow-sm uppercase">
                                  Click to Zoom
                                </span>
                              </div>
                            </div>
                            <div className="mt-3 text-left">
                              <span className="font-sans text-xs font-black text-[#5C2A1E] dark:text-zinc-100 block">
                                {label}
                              </span>
                              <span className="font-mono text-[7px] text-[#A69B8F] uppercase block tracking-widest mt-0.5">
                                LOGO CONSTRUCTION CONCEPT #{idx + 1}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* SEKSI 1.5: Integrasi Tombol Katalog Google Drive */}
                  <div className="pt-2">
                    <a 
                      href={selectedProject.catalogPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-5 bg-[#EF7D24] hover:bg-[#d35400] text-white rounded-3xl border border-[#EF7D24]/20 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl bg-white/20 p-2.5 rounded-2xl">📖</span>
                        <div className="text-left">
                          <span className="font-sans text-sm md:text-base font-black tracking-tight block">
                            Reveal Full 20x20 cm Brand Catalog (Google Drive)
                          </span>
                          <span className="font-mono text-[9px] text-[#FFE8D6] uppercase tracking-widest">
                            DOWNLOAD OFFICIAL PDF DELIVERABLES
                          </span>
                        </div>
                      </div>
                      <span className="text-white text-lg bg-white/20 p-2 rounded-full transition-transform duration-300 group-hover:translate-x-1.5">
                        ➔
                      </span>
                    </a>
                  </div>

                  {/* SEKSI 2: Media Promosi & Publikasi Kreatif */}
                  <div className="space-y-5 text-left pt-2 pb-4">
                    <div className="flex flex-col border-b border-[#EF7D24]/10 dark:border-zinc-800 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#EF7D24] dark:text-[#FF9800] tracking-wider block">
                        📢 CAMPAIGN MEDIA &amp; CREATIVE PUBLICITY
                      </span>
                      <span className="text-[10px] text-[#5C4A3C]/70 dark:text-zinc-400 block font-sans">
                        Exclusive A3 marketing poster assets integrating flagship dishes, close-up food illustration renders, and special value combos.
                      </span>
                    </div>

                    <div className="space-y-4">
                      {selectedProject.brandingImages && selectedProject.brandingImages.map((imgPath, idx) => {
                        const resolvedImg = resolveStickerImage(imgPath);
                        return (
                          <div 
                            key={idx}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="group cursor-zoom-in bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#EF7D24]/10 dark:border-zinc-800 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between"
                          >
                            <div className="aspect-[4/5] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#FFFBF9] dark:bg-zinc-950 flex items-center justify-center p-3 sm:p-5 border border-[#EF7D24]/5 dark:border-[#EF7D24]/15 relative">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt="Poster Promosional Utama Putra Buluh"
                                className="max-h-full max-w-full object-contain filter group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="bg-white/95 text-[#EF7D24] text-xs font-mono font-bold tracking-widest px-4 py-2 rounded-xl shadow-md uppercase">
                                  Click to Zoom Poster A3
                                </span>
                              </div>
                            </div>
                            <div className="mt-4 text-left">
                              <span className="font-mono text-[8.5px] text-[#EF7D24] dark:text-[#FF9800] uppercase font-extrabold tracking-widest block">PRIMARY PUBLICITY MATERIAL</span>
                              <h6 className="font-sans font-black text-base text-[#5C2A1E] dark:text-zinc-100 mt-0.5">Culinary Campaign Poster A3</h6>
                              <p className="font-sans text-xs text-[#A69B8F] dark:text-zinc-400 leading-relaxed mt-1">Vibrant retro-modern culinary illustrations crafted to stimulate appetite, coupled with highly legibly structured menu boards tailored for public exposure.</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left pt-2 pb-4">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Putra Buluh Design Execution Breakdown</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Analyzing target audiences in local F&B sectors to align with appetite-triggering warm color spectrums.",
                        "Drafting friendly Rooster profile variants to act as our friendly official culinary brand mascot.",
                        "Reviewing packaging margins for takeaway boxes and 20x20 cm brochure booklets.",
                        "Conducting CMYK pre-flight routines across all design exports to eliminate mismatch issues in massive off-site printing workshops."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C2A1E]/90 dark:text-zinc-300 leading-relaxed">
                          <span className="text-[#EF7D24] mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10 dark:border-zinc-800">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] dark:text-zinc-400 font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-[#FFEFE5] dark:bg-zinc-900/60 text-[#EF7D24] dark:text-[#FF9800] border border-[#FFCCBC]/35 dark:border-zinc-800 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              ) : selectedProject.id === 'smpn2-margahayu' ? (
                <div className="flex-grow p-6 md:p-8 space-y-10 overflow-y-auto bg-brand-cream" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  
                  {/* Visual Header Banner Card */}
                  <div 
                    className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[180px] md:min-h-[240px] shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${selectedProject.colorAccent}, #003a8c)` 
                    }}
                  >
                    <div className="absolute top-2 right-4 text-white/5 text-9xl font-black font-display font-mono select-none pointer-events-none">
                      SMPN 2
                    </div>
                    <div className="space-y-3 relative z-10 text-left">
                      <div className="inline-flex items-center gap-1.5 bg-white/20 text-[#F5F8FF] px-3.5 py-1 rounded-full border border-white/10 text-[10px] uppercase font-bold tracking-wider">
                        🎓 LOGO REDESIGN &amp; VISUAL IDENTITY STANDARDS (GSM)
                      </div>
                      <h4 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight text-white drop-shadow-md">
                        {selectedProject.title}
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-[#E6F0FF] max-w-xl font-medium leading-relaxed">
                        An integrated vision plan and highly detailed Graphic Standard Manual (GSM) mapping out modern scholastic prestige.
                      </p>
                    </div>
                    
                    {/* Floating geometric shapes to denote drafting blueprint theme */}
                    <div className="absolute top-4 left-6 w-3 h-3 rounded bg-white/10 rotate-45" />
                    <div className="absolute top-1/3 right-12 w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="absolute bottom-12 left-1/2 w-4 h-4 border border-white/10 rotate-12" />
                  </div>

                  {/* Summary grid stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#F0F5FF] dark:bg-zinc-900/60 p-5 rounded-2xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
                      <span className="text-3xl shrink-0">👔</span>
                      <div className="space-y-1 text-left">
                        <span className="font-sans font-bold text-xs text-[#0661C4] uppercase tracking-widest block">
                          Design Role
                        </span>
                        <p className="font-sans text-sm text-[#1A365D] dark:text-zinc-200 font-semibold leading-relaxed">
                          {selectedProject.role}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#F0F5FF] dark:bg-zinc-900/60 p-5 rounded-2xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
                      <span className="text-3xl shrink-0">📈</span>
                      <div className="space-y-1 text-left">
                        <span className="font-sans font-bold text-xs text-[#0661C4] uppercase tracking-widest block">
                          Outcome &amp; Institutional Impact
                        </span>
                        <p className="font-sans text-xs text-[#1A365D] dark:text-zinc-200 font-medium leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* SEKSI 1: CETAK BIRU & IDENTITAS LOGO */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#0661C4]/10 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#0661C4] tracking-wider block">
                        📐 BLUEPRINTS &amp; ESSENTIAL BRAND GUIDELINES
                      </span>
                      <span className="text-[10px] text-[#2D3748]/70 block font-sans">
                        Precision geometric logo systems, grid coordinate schemas, alignment guidelines, and official master logo archives.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {selectedProject.logoConcepts && selectedProject.logoConcepts.map((conceptPath, idx) => {
                        const resolvedImg = resolveStickerImage(conceptPath);
                        let label = "Geometric Blueprints Documentation";
                        let description = "Precision-targeted angular grid vectors.";
                        if (conceptPath.includes("A2 san.png")) {
                          label = "Geometric Grid & Logo Construction";
                          description = "Precise mathematical alignments shaping the iconic central blossom and outer protective shield.";
                        } else if (conceptPath.includes("Logo.png")) {
                          label = "Safe Margin Zone & Master Logo Rules";
                          description = "High-contrast color profiles accompanied by distance constraints formatting.";
                        }

                        return (
                          <div 
                            key={idx}
                            onClick={() => setZoomImage(resolvedImg)}
                            className="bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-2 group cursor-zoom-in transition-all duration-300 ease-out flex flex-col justify-between"
                          >
                            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 flex items-center justify-center p-3 border border-black/5 dark:border-zinc-800 relative">
                              <img loading="lazy" decoding="async" src={resolvedImg} 
                                alt={label}
                                className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="bg-white/95 text-[#0661C4] text-[9px] font-mono font-bold tracking-widest px-3 py-1.5 rounded-md shadow-sm uppercase">
                                  Click to Zoom Blueprint
                                </span>
                              </div>
                            </div>
                            <div className="mt-3.5 text-left">
                              <span className="font-sans text-xs font-black text-[#1A365D] dark:text-zinc-100 block">
                                  {label}
                              </span>
                              <span className="font-sans text-[11px] text-[#718096] dark:text-zinc-300 block mt-0.5 leading-snug">
                                {description}
                              </span>
                              <span className="font-mono text-[7px] text-[#A0AEC0] uppercase block tracking-widest mt-1.5">
                                LOGO TECH SPEC #{idx + 1}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* SEKSI 2: ATRIBUT & SERAGAM SEKOLAH (Sub-Seksi Branding) */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#0661C4]/10 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#0661C4] tracking-wider block">
                        👕 INSTRUCTIONAL APPAREL &amp; STUDENT APPAREL SPECIFICATIONS
                      </span>
                      <span className="text-[10px] text-[#2D3748]/70 block font-sans">
                        Standardized logo mockups across youth sportswear (front and back profiles), custom extracurricular collars, embroidered caps, and branded ID lanyards.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                      {/* Left Side: Seragam Olahraga (Depan & Belakang) */}
                      <div className="md:col-span-7 space-y-4">
                        <div className="bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm hover:shadow-lg transition-all duration-300">
                          <span className="font-mono text-[8px] text-[#0661C4] uppercase font-bold tracking-widest block mb-2">PRIMARY DELIVERABLE — STUDENT ACTIVEWEAR</span>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[3/4] bg-[#F7FAFC] dark:bg-zinc-950 rounded-2xl flex items-center justify-center p-3 cursor-zoom-in group" onClick={() => setZoomImage(getBrandingImg("baju olahraga1.png"))}>
                              <img loading="lazy" decoding="async" src={getBrandingImg("baju olahraga1.png")} alt="Seragam Olahraga Depan" className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                            </div>
                            <div className="aspect-[3/4] bg-[#F7FAFC] dark:bg-zinc-950 rounded-2xl flex items-center justify-center p-3 cursor-zoom-in group" onClick={() => setZoomImage(getBrandingImg("baju olahraga belakang.png"))}>
                              <img loading="lazy" decoding="async" src={getBrandingImg("baju olahraga belakang.png")} alt="Seragam Olahraga Belakang" className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                            </div>
                          </div>
                          <span className="font-sans text-xs font-bold text-[#1A365D] dark:text-zinc-100 block mt-3">Official Student Sportswear Blueprint</span>
                          <span className="font-sans text-[11px] text-[#718096] dark:text-zinc-300 block leading-relaxed mt-1">Focusing on dynamic midnight navy tones paired with bold white horizontal safety strips for high physical agility under daylight.</span>
                        </div>
                      </div>

                      {/* Right Side: Seragam Ekskul & Atribut Pendukung */}
                      <div className="md:col-span-5 flex flex-col justify-between gap-5 font-sans">
                        <div className="bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all duration-300 flex-1">
                          <div>
                            <span className="font-mono text-[8px] text-[#0661C4] uppercase font-bold tracking-widest block mb-2">UNIT APPAREL</span>
                            <div className="aspect-[4/3] bg-[#F7FAFC] dark:bg-zinc-950 rounded-2xl flex items-center justify-center p-3 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("seragam ekstrakurikuler.png"))}>
                              <img loading="lazy" decoding="async" src={getBrandingImg("seragam ekstrakurikuler.png")} alt="Seragam Ekskul" className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                            </div>
                          </div>
                          <div>
                            <span className="font-sans text-xs font-bold text-[#1A365D] dark:text-zinc-100 block mt-3">Specialty Extracurricular Collared Shirts</span>
                            <span className="font-sans text-[11px] text-[#718096] dark:text-zinc-300 block mt-0.5 leading-snug">Tactical functional uniforms finished with fine-ply machine embroidery over left pocket lines.</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-white dark:bg-zinc-900/60 p-3 rounded-2xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm hover:shadow-lg transition-all duration-300 text-center">
                            <div className="aspect-square bg-[#F7FAFC] dark:bg-zinc-950 rounded-xl flex items-center justify-center p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("topi.png"))}>
                              <img loading="lazy" decoding="async" src={getBrandingImg("topi.png")} alt="Topi" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                            </div>
                            <span className="font-sans text-[10px] font-bold text-[#1A365D] dark:text-zinc-200 block mt-2">Embroidered Scholastic Cap</span>
                          </div>
                          <div className="bg-white dark:bg-zinc-900/60 p-3 rounded-2xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm hover:shadow-lg transition-all duration-300 text-center">
                            <div className="aspect-square bg-[#F7FAFC] dark:bg-zinc-950 rounded-xl flex items-center justify-center p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("lanyard.png"))}>
                              <img loading="lazy" decoding="async" src={getBrandingImg("lanyard.png")} alt="Lanyard" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                            </div>
                            <span className="font-sans text-[10px] font-bold text-[#1A365D] dark:text-zinc-200 block mt-2">Woven Identity Lanyard</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SEKSI 3: MEDIA IDENTITAS & DOKUMEN (Sub-Seksi Branding) */}
                  <div className="space-y-5 text-left pt-2">
                    <div className="flex flex-col border-b border-[#0661C4]/10 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#0661C4] tracking-wider block">
                        📂 INSTITUTIONAL STATIONERY, DOCUMENTS &amp; OFFICIAL DIRECTORIES
                      </span>
                      <span className="text-[10px] text-[#2D3748]/70 block font-sans">
                        Master stationery collections, authorization stamps, parade flags, multifaceted identity card sets, and campus orientation banner panels structured down to the millimeter.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* Kolom 1: Kartu Identitas Resmi */}
                      <div className="bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm space-y-4 hover:shadow-lg transition-all duration-300">
                        <span className="font-mono text-[8px] text-[#0661C4] uppercase font-extrabold tracking-widest block font-sans">GROUP I: CORPORATE IDENTITY CARD SYSTEM</span>
                        <div className="space-y-3">
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("idcard1.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("idcard1.png")} alt="ID Card 1" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Student Identification Card (Navy)</span>
                          </div>
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("idcard2.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("idcard2.png")} alt="ID Card 2" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Instructor &amp; Faculty Card (Silver)</span>
                          </div>
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("idcardd.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("idcardd.png")} alt="ID Card Belakang" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Reverse Identity Card Profile Layout</span>
                          </div>
                        </div>
                        <h6 className="font-sans font-black text-xs text-[#1A365D] dark:text-zinc-100">ID Card Hierarchy &amp; Colorways</h6>
                        <p className="font-sans text-[11px] text-[#718096] dark:text-zinc-300 leading-relaxed">Visual separation across campus roles to streamline security checks and accessibility controls.</p>
                      </div>

                      {/* Kolom 2: Dokumen Kantor & Surat Mandat */}
                      <div className="bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm space-y-4 hover:shadow-lg transition-all duration-300">
                        <span className="font-mono text-[8px] text-[#0661C4] uppercase font-extrabold tracking-widest block font-sans">GROUP II: ACADEMIC STATIONERY</span>
                        <div className="space-y-3">
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("Buku.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("Buku.png")} alt="Buku" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Notebook &amp; Administrative Ledger Covers</span>
                          </div>
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("Stempel.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("Stempel.png")} alt="Stempel" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Self-Inking Authentication Stamp</span>
                          </div>
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("1A.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("1A.png")} alt="1A Kop Surat" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Official Letterheads &amp; Unified Stationery</span>
                          </div>
                        </div>
                        <h6 className="font-sans font-black text-xs text-[#1A365D] dark:text-zinc-100">Scholastic Letterhead Standardization</h6>
                        <p className="font-sans text-[11px] text-[#718096] dark:text-zinc-300 leading-relaxed">Ensuring legal and academic files retain authentic logo alignments to project trusted institutional authority.</p>
                      </div>

                      {/* Kolom 3: Bendera & Publikasi Publik */}
                      <div className="bg-white dark:bg-zinc-900/60 p-5 rounded-3xl border border-[#0661C4]/15 dark:border-zinc-800 shadow-sm space-y-4 hover:shadow-lg transition-all duration-300">
                        <span className="font-mono text-[8px] text-[#0661C4] uppercase font-extrabold tracking-widest block font-sans">GROUP III: EXHIBITS &amp; PUBLIC OUTREACH</span>
                        <div className="space-y-3">
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("bendera 1.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("bendera 1.png")} alt="Bendera" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Official SMPN 2 Margahayu Ceremonial Parade Flag</span>
                          </div>
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("banner1.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("banner1.png")} alt="Banner" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Green Classroom Environmental Campaign Banner</span>
                          </div>
                          <div className="border border-black/10 dark:border-zinc-800 rounded-xl overflow-hidden bg-[#FAFAFA] dark:bg-zinc-950 p-2 cursor-zoom-in" onClick={() => setZoomImage(getBrandingImg("banner1.1.png"))}>
                            <img loading="lazy" decoding="async" src={getBrandingImg("banner1.1.png")} alt="Banner Alamat" className="w-full max-h-24 object-contain mx-auto" referrerPolicy="no-referrer" />
                            <span className="text-center block text-[9px] font-mono font-bold text-[#718096] dark:text-zinc-400 mt-1">Entrance Gate Architectural Marker</span>
                          </div>
                        </div>
                        <h6 className="font-sans font-black text-xs text-[#1A365D] dark:text-zinc-100">Wayfinding &amp; Environmental Signs</h6>
                        <p className="font-sans text-[11px] text-[#718096] dark:text-zinc-300 leading-relaxed">Outdoor layouts engineered with clear contrast levels to guide campus visitors and broadcast events.</p>
                      </div>
                    </div>
                  </div>

                  {/* SEKSI 4: PERNAK-PERNIK & MERCHANDISE SEKOLAH */}
                  <div className="space-y-5 text-left pt-2 pb-4">
                    <div className="flex flex-col border-b border-[#0661C4]/10 pb-3">
                      <span className="font-mono text-[9.5px] uppercase font-bold text-[#0661C4] tracking-wider block">
                        🎁 OFFICIAL INSTITUTIONAL SOUVENIRS &amp; COMPLEMENTARY ITEMS
                      </span>
                      <span className="text-[10px] text-[#2D3748]/70 block font-sans">
                        High-quality complementary deliverables customized for foreign delegations, parent assemblies, and display cabinets. (Use swipe or mouse scrolling to browse the full container).
                      </span>
                    </div>

                    <div className="space-y-4 font-sans">
                      {/* Swipe Indicator helper banner */}
                      <div className="flex justify-between items-center text-[#2B6CB0] dark:text-blue-300 font-mono text-[8.5px] px-3.5 py-2 bg-[#EBF8FF] dark:bg-zinc-900/40 border dark:border-zinc-800 rounded-xl">
                        <span>◀ SWIPE LEFT / SCROLL</span>
                        <span className="font-bold">6 INTEGRATED COMPLEMENTARY VISUAL MEDIA DELIVERABLES</span>
                        <span>SCROLL RIGHT ▶</span>
                      </div>

                      <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar scroll-smooth">
                        {[
                          { img: "gantungan kunci.png", title: "Leather Keychain", desc: "Premium accessories featuring ultra-precise embossed institutional seals." },
                          { img: "mug1.png", title: "White Ceramic Mug", desc: "Crisp white mug displaying full-color sublimation logo prints." },
                          { img: "mug2.png", title: "Blue Ceramic Mug", desc: "Midnight blue corporate design with waterproof sticker branding." },
                          { img: "pen.png", title: "Executive Steel Pen", desc: "Solid metallic body customized with SMPN 2 Margahayu clip engraving." },
                          { img: "pin biru.png", title: "Officer Acrylic Pin", desc: "Round security identification pin with vibrant navy background." },
                          { img: "pin.png", title: "Gold Brass Lapel Pin", desc: "Rust-resistant brass pin tailored for teacher and personnel coat collars." },
                          { img: "totebag.png", title: "Canvas Library Totebag", desc: "Eco-friendly heavy canvas bags optimized to carry educational folders." }
                        ].map((item, idx) => {
                          const resolvedImg = getBrandingImg(item.img);
                          return (
                            <div 
                              key={idx}
                              onClick={() => setZoomImage(resolvedImg)}
                              className="snap-center shrink-0 w-56 bg-white dark:bg-zinc-900/60 p-3.5 rounded-2xl border border-[#0661C4]/10 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-zoom-in"
                            >
                              <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#F7FAFC] dark:bg-zinc-950 flex items-center justify-center p-3 border border-black/5 dark:border-zinc-800">
                                <img loading="lazy" decoding="async" src={resolvedImg} alt={item.title} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                              </div>
                              <span className="font-mono text-[7px] text-[#0661C4] dark:text-blue-400 uppercase font-bold tracking-widest mt-3 block">OFFICIAL SOUVENIR</span>
                              <span className="font-sans text-xs font-black text-[#1A365D] dark:text-zinc-100 block mt-0.5 leading-snug">{item.title}</span>
                              <span className="font-sans text-[10px] text-[#718096] dark:text-zinc-300 block leading-snug mt-1">{item.desc}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left pt-2 pb-4">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A0AEC0] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Manual Implementation Checklist (GSM)</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Standardizing proportions for the shield grid, golden blossom, and open textbook elements to prevent distortion on wider banner templates.",
                        "Defining absolute safe exclusion zones (clear space areas) around logo paths to secure premium readability next to corporate sponsors.",
                        "Aligning off-site color palettes including formal navy hexes, secondary sky blues, honorary gold, and pristine white.",
                        "Mandating structural typographic guidelines favoring heavy, resilient sans-serif families for formal corporate correspondence."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#1A365D]/90 dark:text-blue-200 leading-relaxed font-sans">
                          <span className="text-[#0661C4] mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech/Tool tags */}
                  <div className="space-y-3 text-left pt-2 border-t border-brand-brown/10">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A0AEC0] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Deployment Recommendations</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5 font-mono">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-bold uppercase bg-[#EBF8FF] text-[#0661C4] border border-[#BEE3F8]/35 px-3 py-1.5 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              ) : selectedProject.id === 'iket-sunda' ? (
                <Suspense fallback={<div className="flex-grow p-8 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-brand-brown border-t-transparent animate-spin"></div></div>}>
                  <IketSundaDetail 
                    project={selectedProject} 
                    resolveStickerImage={resolveStickerImage} 
                    setZoomImage={setZoomImage} 
                  />
                </Suspense>
              ) : selectedProject.id === 'antaboga' ? (
                <Suspense fallback={<div className="flex-grow p-8 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-brand-brown border-t-transparent animate-spin"></div></div>}>
                  <AntabogaDetail 
                    project={selectedProject} 
                    resolveStickerImage={resolveStickerImage} 
                    setZoomImage={setZoomImage} 
                  />
                </Suspense>
              ) : selectedProject.id === 'poster-collection' ? (
                <Suspense fallback={<div className="flex-grow p-8 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-brand-brown border-t-transparent animate-spin"></div></div>}>
                  <PosterCollectionDetail 
                    project={selectedProject} 
                    resolveStickerImage={resolveStickerImage} 
                    setZoomImage={setZoomImage} 
                  />
                </Suspense>
              ) : selectedProject.id === 'sticker-pack-merch' ? (
                <Suspense fallback={<div className="flex-grow p-8 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-brand-brown border-t-transparent animate-spin"></div></div>}>
                  <StickerPackDetail 
                    project={selectedProject} 
                    resolveStickerImage={resolveStickerImage} 
                    setZoomImage={setZoomImage} 
                  />
                </Suspense>
              ) : (
                <div className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
                  
                  {/* Visual Header Banner Card */}
                  <div 
                    className="rounded-3xl p-6 text-white relative overflow-hidden flex flex-col justify-end min-h-[160px]"
                    style={{ 
                      background: `linear-gradient(135deg, ${selectedProject.colorAccent}E2, ${selectedProject.colorAccent === '#FFD537' ? '#926102' : '#3D2B1F'})` 
                    }}
                  >
                    <div className="absolute top-2 right-4 text-white/10 text-9xl font-black font-display font-mono select-none pointer-events-none">
                      SF
                    </div>
                    <div className="space-y-2 relative z-10 text-left">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-white/95 font-bold block">
                        {selectedProject.role}
                      </span>
                      <h4 className="font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight text-white shadow-sm">
                        {selectedProject.title}
                      </h4>
                    </div>
                  </div>

                  {/* Narrative Description Block */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Project Vision &amp; Context</span>
                    </h5>
                    <p className="font-sans text-sm leading-relaxed text-[#5C4A3C] dark:text-zinc-300">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Case Study Outcome Metric Highlights */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Measurable Strategic Outcomes</span>
                    </h5>
                    <div className="bg-brand-gold/10 border border-brand-gold/25 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <span className="text-3xl shrink-0">🎯</span>
                      <div className="space-y-1">
                        <span className="font-sans font-bold text-xs text-[#9E6E15] uppercase tracking-widest block">
                          Verified Impact
                        </span>
                        <p className="font-sans text-sm text-[#5C4A3C] font-semibold leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Substantive Checklist of Deliverables */}
                  <div className="space-y-3.5 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Design Execution Phase</span>
                    </h5>
                    <ul className="space-y-2.5">
                      {[
                        "Synthesizing target user personas and designing multi-fidelity wireframes aligned with human-centered UX heuristics.",
                        "Engineering scalable visual assets, custom iconography grids, and a comprehensive Graphic Standard Manual (GSM) to safeguard design consistency.",
                        "Conducting intensive usability validation tests and analyzing user feedback to generate optimal visual UI layouts with high responsiveness."
                      ].map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-[#5C4A3C]/90 dark:text-zinc-300 leading-relaxed">
                          <span className="text-brand-orange mt-0.5 font-bold shrink-0">✔</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instrument / Tech tags list */}
                  <div className="space-y-3 text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#A69B8F] font-extrabold flex items-center gap-1.5 leading-none">
                      <span>✦</span>
                      <span>Tools &amp; Frameworks Used</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-mono font-bold uppercase bg-brand-cream-dark/70 text-brand-brown border border-brand-brown/10 px-3 py-1 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Drawer Footer controls */}
              <div className="p-6 bg-brand-cream-dark/45 border-t border-brand-brown/10 flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] text-[#A69B8F] uppercase tracking-widest leading-none font-bold animate-pulse">
                  Archive #{selectedProject.id}
                </span>
                {selectedProject.id === 'ui-ux-project' ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <a 
                      href="https://www.figma.com/proto/s0oVeEXyDb7BXIuOyzhfdH/Saniy-Faza_Deris-Startup?type=design&node-id=75-845&t=jIa55QGKYFZOzm6x-0&scaling=scale-down&page-id=0%3A1&starting-point-node-id=75%3A845"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-2.5 px-4 bg-brand-orange text-white hover:bg-brand-brown font-mono font-bold text-[9px] uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer focus:outline-none no-underline"
                    >
                      <span>🌐 Launch Prototype</span>
                      <span>➔</span>
                    </a>
                    <button 
                      onClick={() => setZoomImage(wireframeImg)}
                      className="inline-flex items-center gap-2 py-2.5 px-4 bg-[#2E5A88] text-white hover:bg-[#1f4268] font-mono font-bold text-[9px] uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer focus:outline-none"
                    >
                      <span>🔍 Inspect Wireframe</span>
                      <span>➔</span>
                    </button>
                    <button 
                      onClick={() => setZoomImage(flowchartImg)}
                      className="inline-flex items-center gap-2 py-2.5 px-4 bg-brand-gold text-brand-brown hover:bg-brand-brown hover:text-white font-mono font-bold text-[9px] uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer focus:outline-none"
                    >
                      <span>📐 Flowchart Map</span>
                    </button>
                  </div>
                ) : selectedProject.link ? (
                  <a 
                    href={selectedProject.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-3 px-5 bg-brand-gold hover:bg-brand-brown text-brand-brown hover:text-brand-cream font-mono font-bold text-[10px] uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <span>{selectedProject.link.label}</span>
                    <span>➔</span>
                  </a>
                ) : (
                  <button 
                    onClick={() => {
                      setSelectedProject(null);
                      handleNavClick('contact');
                    }}
                    className="inline-flex items-center gap-2 py-3 px-5 bg-brand-brown text-brand-cream hover:bg-brand-orange font-mono font-bold text-[10px] uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer focus:outline-none"
                  >
                    <span>Contact Saniy</span>
                    <span>➔</span>
                  </button>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION: BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showBackToTop && !selectedProject && (
          <motion.button
            id="back-to-top"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-55 p-3.5 rounded-full bg-brand-gold text-brand-brown font-extrabold hover:bg-brand-orange hover:text-white transition-all cursor-pointer shadow-[0_4px_24px_rgba(61,43,31,0.2)] focus:outline-none flex items-center justify-center"
            title="Return to peak height"
            aria-label="Back to peak"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5px]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* FULL SCREEN LIGHTBOX IMAGES ZOOM */}
      <AnimatePresence>
        {zoomImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden" key="zoom-lightbox-modal">
            {/* Dark immersive background overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomImage(null)}
              className="absolute inset-0 bg-[#3D2B1F]/90 backdrop-blur-xl cursor-zoom-out"
            />
            {/* Visual Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative max-w-[92vw] max-h-[85vh] z-10 flex flex-col items-center justify-center"
            >
              <img loading="lazy" decoding="async" src={zoomImage} 
                alt="Zoomed Detail Panel Check" 
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border-4 border-brand-cream-dark/30"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setZoomImage(null)}
                className="mt-6 font-mono text-xs font-bold uppercase tracking-widest bg-brand-gold hover:bg-brand-orange text-brand-brown hover:text-white px-6 py-3 rounded-full shadow-lg transition-colors cursor-pointer"
              >
                Close Zoom View
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FULL SCREEN VIDEO MODAL / LIGHTBOX */}
      <AnimatePresence>
        {activeVideoUrl && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center overflow-hidden p-4 sm:p-6" key="video-player-modal">
            {/* Immersive background backdrop blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideoUrl(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />
            {/* Visual Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
              className="relative w-full max-w-4xl bg-[#1C120A] rounded-3xl p-4 md:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.8)] border border-white/10 z-10 flex flex-col items-center justify-center text-center overflow-hidden"
            >
              {/* Top Banner / Close button */}
              {(() => {
                const isBkgVideo = activeVideoUrl?.includes("1isHVlyvzf3gT5rq") || activeVideoUrl?.includes("isHVlyvzf3gT5") || selectedProject?.id === "bandung-kiwari" || selectedProject?.id === "bandung-kawasaki";
                const videoTitle = isBkgVideo 
                  ? "Bandung Kawasaki Gesuidou Project (BKG Project) — Si Jalu Educational Illustrated Book" 
                  : "Public Communication Campaign — Wolbachia Mosquito Technology";
                const videoSubtitle = isBkgVideo 
                  ? "✦ BKG PROJECT MULTIMEDIA DOCUMENTATION" 
                  : "✦ MOTION GRAPHIC SHOWCASE";
                return (
                  <div className="w-full flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                    <div className="text-left font-sans">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF8A8A] font-bold block mb-1">
                        {videoSubtitle}
                      </span>
                      <h4 className="font-extrabold text-sm sm:text-base text-white tracking-tight leading-snug">
                        {videoTitle}
                      </h4>
                    </div>
                    <button 
                      onClick={() => setActiveVideoUrl(null)}
                      className="p-2 rounded-full bg-white/5 hover:bg-[#FF8A8A] hover:text-white text-gray-300 transition-all duration-300 cursor-pointer focus:outline-none"
                      aria-label="Close Player"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                );
              })()}

              {/* Video Player Container */}
              <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/5 shadow-inner">
                {(() => {
                  const driveId = getDriveId(activeVideoUrl);
                  if (driveId) {
                    return (
                      <iframe
                        src={`https://drive.google.com/file/d/${driveId}/preview`}
                        className="w-full h-full rounded-2xl"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      ></iframe>
                    );
                  }
                  return (
                    <video 
                      controls 
                      autoPlay 
                      className="w-full h-full max-h-[80vh] rounded-lg shadow-2xl"
                    >
                      <source src={activeVideoUrl} type="video/mp4" />
                      Your browser does not support the video tag. Please open the file directly.
                    </video>
                  );
                })()}
              </div>

              {/* Bottom bar offering direct links fallback */}
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-1 font-sans text-[11px] text-gray-400">
                <span>Embedded and provided via Google Drive Player</span>
                <a 
                  href={activeVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F29913] hover:text-[#FF8A8A] transition-colors focus:outline-none"
                >
                  <span>Open in New Tab (Google Drive)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CUSTOM GOLDEN RUNTIME CURSOR */}
      <CustomCursor />

    </div>
  );
}
