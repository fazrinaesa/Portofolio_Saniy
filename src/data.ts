/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: "UI/UX" | "Public Communication" | "Branding & Identity" | "Editorial";
  colorAccent: string;
  role: string;
  description: string;
  impact: string;
  tags: string[];
  link?: {
    label: string;
    url: string;
  };
  instagramFeeds?: string[]; 
  printCampaigns?: string[];
  logoUrl?: string;
  merchantDeployments?: string[];
  campaignPosters?: string[];
  videoUrl?: string;
  pdfUrl?: string;
  bookPreview?: string;
  notebookMerch?: string[];
  videoDriveUrl?: string;
  stickerPack?: string[];
  featuredProduct?: string;
  mockupPdfUrl?: string;
  wayfindingPdfUrl?: string;
  mapImages?: string[];    
  mockupPdfDriveUrl?: string;
  wayfindingPdfDriveUrl?: string;
  logoConcepts?: string[];
  brandingImages?: string[];
  cdPdfUrl?: string;
  stickerPdfUrl?: string;
  sourceFileAiUrl?: string;
  catalogPdfUrl?: string;
  projectImages?: string[];
  boxPdfUrl?: string;
  hardcoverPdfUrl?: string;
  storybookContentPdfUrl?: string;
  characterImages?: string[];
  stickerItems?: string[];
  featuredImage?: string;
  previewThumbnails?: string[];
}

export const ALL_PROJECTS: Project[] = [
  {
    id: "ui-ux-project",
    title: "UI/UX PROJECT",
    category: "UI/UX",
    colorAccent: "#2E5A88",
    role: "UI/UX Designer",
    description: "Deris Startup Platform: A comprehensive UI/UX redesign that transforms a complex startup business flow into an intuitive, modern, and highly functional high-fidelity interactive prototype.",
    impact: "Efficient user navigation, enhanced system workflow, and a cohesive wireframe system for subsequent development stages.",
    tags: ["Flowchart", "Wireframe", "Prototype", "UI UX Design"],
    link: {
      label: "Figma Prototype",
      url: "https://www.figma.com/proto/s0oVeEXyDb7BXIuOyzhfdH/Saniy-Faza_Deris-Startup?type=design&node-id=75-845&t=jIa55QGKYFZOzm6x-0&scaling=scale-down&page-id=0%3A1&starting-point-node-id=75%3A845"
    }
  },
  {
    id: "teras-cikapundung",
    title: "Infotainment Map — Teras Cikapundung, Bandung",
    category: "Public Communication",
    colorAccent: "#2E7D32",
    role: "Visual & Wayfinding Designer",
    description: "Design of a spatial information system and interactive infotainment map for Teras Cikapundung, Bandung. This project aims to ease tourist navigation while presenting educational information about the river ecosystem and recreational facilities around the area through impressive visuals.",
    impact: "Improves visitor navigation efficiency in the tourist area, provides interactive environmental education media, and strengthens physical information infrastructure (Wayfinding) at Teras Cikapundung.",
    tags: ["Wayfinding Design", "Infotainment Map", "Spatial Information", "Public Communication"],
    logoUrl: "/src/assets/images/Logo Cikapundung.png", 
    mockupPdfDriveUrl: "https://drive.google.com/file/d/1yI7Wl-ni5-6oZG-2Zbqf7Ok9UUlqMNvx/view?usp=sharing",
    wayfindingPdfDriveUrl: "https://drive.google.com/file/d/1ENlf9ifcGyDnoDbJqd-8kvD6ly52E0TS/view?usp=sharing",
    mapImages: [
      "/src/assets/images/Wayfinding arah-01.jpg",
      "/src/assets/images/Wayfinding arah-02.jpg"
    ]
  },
  {
    id: "deris-startup",
    title: "Company Identity — Deris Startup",
    category: "Branding & Identity",
    colorAccent: "#FFD537",
    role: "Brand Identity Designer",
    description: "Development of a comprehensive visual identity system for Deris Startup. This project covers the main logo design inspired by the 'infinity loop' concept, determination of the color system, typography, and implementation of brand identity across various physical touchpoints like apparel and corporate merchandise.",
    impact: "Builds a modern and professional brand image, creates powerful market differentiation in the fashion/startup industry, and increases brand engagement by up to 50-60%.",
    tags: ["Logo Design", "Brand System", "Fashion", "Startup Identity"],
    logoUrl: "/src/assets/images/Logo Deris Putih.png",
    logoConcepts: [
      "/src/assets/images/Logo Deris Hitam.png",
      "/src/assets/images/Logo Deris Putih.png"
    ],
    brandingImages: [
      "/src/assets/images/Kaos Deris Putih.png",
      "/src/assets/images/Kaos Deris.png",
      "/src/assets/images/Kartu Nama DERIS.jpg",
      "/src/assets/images/Kartu Nama Deris.png",
      "/src/assets/images/Label Tag Deris.png",
      "/src/assets/images/Lanyard Deris_Artboard 2.png",
      "/src/assets/images/Sign Mockup.png",
      "/src/assets/images/Stamp Cap Deriss.png"
    ]
  },
  {
    id: "seruni-vco",
    title: "Brand Identity & Packaging — Seruni VCO",
    category: "Branding & Identity",
    colorAccent: "#518F50",
    role: "Brand Identity Designer",
    description: "Development of a comprehensive visual identity system for the natural coconut oil brand Seruni VCO. This project covers designing the main logo combining coconut, pure oil drop, and fresh leaf elements with the tagline 'Always Fresh', to the design of physical/FMCG commercial packaging.",
    impact: "Increases product visual competitiveness in the modern retail market, strengthens the credibility of premium-standard natural products, and delivers an aesthetic brand image.",
    tags: ["Packaging Design", "FMCG", "Logo Design", "Natural Product"],
    logoUrl: "/src/assets/images/3-02.png", 
    logoConcepts: [
      "/src/assets/images/1-02.png",
      "/src/assets/images/2-02.png",
      "/src/assets/images/3-02.png",
      "/src/assets/images/Logo_Saniy Faza Fadhilah-02.png",
      "/src/assets/images/Logo_Saniy Faza Fadhilah-03.png"
    ],
    brandingImages: [
      "/src/assets/images/1.jpg",
      "/src/assets/images/2.jpg",
      "/src/assets/images/botol belakangg new.png",
      "/src/assets/images/botol depann.png",
      "/src/assets/images/Mockup Poster.png",
      "/src/assets/images/Package Boxx new.png"
    ]
  },
  {
    id: "mocca-friends",
    title: "Album Packaging Design — Mocca \"Friends\"",
    category: "Branding & Identity",
    colorAccent: "#F05223",
    role: "Visual & Album Packaging Designer",
    description: "Custom boxset packaging design for the full-length album of the Bandung indie band, Mocca — featuring a cheerful retro illustration style implemented on CDs, digipacks, lyric booklets, posters, and various keepsakes.",
    impact: "Prominent visual presence on shelves & strong emotional closeness with listeners.",
    tags: ["Music", "Packaging", "Illustration", "Merchandise"],
    logoUrl: "/src/assets/images/MOCCA.png", 
    pdfUrl: "https://drive.google.com/file/d/1D0pRvuIPgijdtiYONhge7c_6tD4WxhW6/view?usp=sharing",
    cdPdfUrl: "https://drive.google.com/file/d/1FuBF4kY-_MANS9HtHo7hffp2SmCXEi3J/view?usp=sharing",
    stickerPdfUrl: "https://drive.google.com/file/d/1QDqoYxxkJxswFRpcvHGStzkeUe2AEpPi/view?usp=sharing",
    sourceFileAiUrl: "https://drive.google.com/file/d/1PTREoOHN1x4rXoVIja8Ppt8DcWT5519m/view?usp=sharing",
    logoConcepts: [
      "/src/assets/images/Logo Design.png",
      "/src/assets/images/Mocca.png"
    ],
    brandingImages: [
      "/src/assets/images/boxx.png",
      "/src/assets/images/BUKU LIRIK-01.jpg",
      "/src/assets/images/BUKU LIRIK-02.jpg",
      "/src/assets/images/BUKU LIRIK-03.jpg",
      "/src/assets/images/BUKU LIRIK-04.jpg",
      "/src/assets/images/BUKU LIRIK-05.jpg",
      "/src/assets/images/BUKU LIRIK-06.jpg",
      "/src/assets/images/BUKU LIRIK-07.jpg",
      "/src/assets/images/BUKU LIRIK-08.jpg",
      "/src/assets/images/BUKU LIRIK-9.jpg",
      "/src/assets/images/BUKU LIRIK-10.jpg",
      "/src/assets/images/CDa-01.png",
      "/src/assets/images/aaa-14.png",
      "/src/assets/images/aaa-15.png",
      "/src/assets/images/ARINA K.png",
      "/src/assets/images/arina konser p.png",
      "/src/assets/images/arina.png",
      "/src/assets/images/seluling.png",
      "/src/assets/images/drum.png",
      "/src/assets/images/INDRA K.png",
      "/src/assets/images/lineart-indra.png",
      "/src/assets/images/BASS 2.png",
      "/src/assets/images/lineart-riko.png",
      "/src/assets/images/RIKO K.png",
      "/src/assets/images/riko konser.png",
      "/src/assets/images/GITAR 1.png",
      "/src/assets/images/lineart-toma.png",
      "/src/assets/images/TOMA - pc.png",
      "/src/assets/images/TOMA K.png",
      "/src/assets/images/toma konser.png",
      "/src/assets/images/Ilustrasi cover-01.jpg",
      "/src/assets/images/Ilustrasi cover-02.jpg",
      "/src/assets/images/mocca friends.png",
      "/src/assets/images/MOCCA.png",
      "/src/assets/images/POSTER_Artboard 2.jpg",
      "/src/assets/images/POSTER_Artboard 3.jpg",
      "/src/assets/images/POSTER-01.jpg",
      "/src/assets/images/Totebag-01.png",
      "/src/assets/images/T-Shirt_Artboard 3.png",
      "/src/assets/images/T-Shirt_Artboard 4.png"
    ]
  },
  {
    id: "smpn2-margahayu",
    title: "Logo Redesign & GSM — SMPN 2 Margahayu",
    category: "Branding & Identity",
    colorAccent: "#0661C4",
    role: "Brand Identity & Visual Guide (GSM) Designer",
    description: "Simplification and modernization of the school logo for SMPN 2 Margahayu accompanied by compiling a Visual Identity Guidebook (Graphic Standard Manual) — transforming the old, intricate shield emblem into a modern, clean, and meaningful symbol, complete with a dynamic 'Flower Bud' supergraphic system.",
    impact: "Dramatically increased consistency of the school's image across all communication media, uniforms, attributes, and internal/external publications.",
    tags: ["Education", "Logo Redesign", "GSM", "Institution"],
    logoUrl: "/src/assets/images/Logo.png", 
    logoConcepts: [
      "/src/assets/images/A2 san.png",
      "/src/assets/images/Logo.png"
    ],
    brandingImages: [
      "/src/assets/images/1A.png",
      "/src/assets/images/baju olahraga belakang.png",
      "/src/assets/images/baju olahraga1.png",
      "/src/assets/images/banner1.1.png",
      "/src/assets/images/banner1.png",
      "/src/assets/images/bendera 1.png",
      "/src/assets/images/Buku.png",
      "/src/assets/images/gantungan kunci.png",
      "/src/assets/images/idcard1.png",
      "/src/assets/images/idcard2.png",
      "/src/assets/images/idcardd.png",
      "/src/assets/images/lanyard.png",
      "/src/assets/images/mug1.png",  
      "/src/assets/images/mug2.png",    
      "/src/assets/images/pen.png",  
      "/src/assets/images/pin biru.png",  
      "/src/assets/images/pin.png",  
      "/src/assets/images/seragam ekstrakurikuler.png",  
      "/src/assets/images/Stempel.png", 
      "/src/assets/images/topi.png", 
      "/src/assets/images/totebag.png"
    ]
  },
  {
    id: "putra-buluh",
    title: "Brand Identity — Putra Buluh Fried Chicken",
    category: "Branding & Identity",
    colorAccent: "#EF7D24",
    role: "Brand Identity Designer",
    description: "A bold and warm brand identity for a takeaway fried chicken restaurant in Bandung — blending an appealing rooster illustration with layered typography to create an iconic, memorable, and customer-friendly culinary identity.",
    impact: "Stronger brand clarity & captivating visual professionalism.",
    tags: ["F&B", "Restaurant", "Logo System", "Illustration"],
    logoUrl: "/src/assets/images/Logo-02.png", 
    catalogPdfUrl: "https://drive.google.com/file/d/1leLrEqi6FGm-g4-Fgbgp_XO2pm42Dwyd/view?usp=sharing",
    logoConcepts: [
      "/src/assets/images/buluh01.png",
      "/src/assets/images/buluh02.png",
      "/src/assets/images/clear space logo-02.png",
      "/src/assets/images/Logo-02.png"
    ],
    brandingImages: [
      "/src/assets/images/Poster A3.jpg"
    ]
  },
  {
    id: "iket-sunda",
    title: "Box Packaging — Iket Sunda",
    category: "Branding & Identity",
    colorAccent: "#3574BB",
    role: "Packaging Designer & Visual Conceptor",
    description: "Exclusive gift box packaging design for traditional Sundanese headbands. Combining contemporary batik accents in deep indigo and crisp white, it embodies a perfect balance between modern minimalist aesthetics and local cultural heritage elegance.",
    impact: "Drastically raises product value and appeal, while delivering a premium unboxing experience rich with West Javanese educational heritage.",
    tags: ["Culture", "Packaging", "Sunda Batik", "Cultural Heritage", "3D Concept"],
    logoUrl: "/src/assets/images/Mockup_1.png", 
    projectImages: [
      "/src/assets/images/IMG_20240801_113141.png",
      "/src/assets/images/Kemasan_Saniy Faza Fadhilah_Artboard 1.png",
      "/src/assets/images/Kemasan_Saniy Faza Fadhilah_Artboard 2.png",
      "/src/assets/images/Mockup_1.png",
      "/src/assets/images/Mockup_4.png",
      "/src/assets/images/Mockup_5.png"
    ]
  },
  {
    id: "antaboga",
    title: "Antaboga Storybook — The Last Dragon",
    category: "Editorial",
    colorAccent: "#CC7878",
    role: "Design Lead & Visual Designer",
    description: "Modern storybook reimagining ancient Antaboga mythology — featuring elegant, semi-flat illustrations with interactive sequential panels, soft pastel color palettes, and structured collaborative team design workflows.",
    impact: "±70–80% of readers showed increased interest and understanding of the folklore.",
    tags: ["Editorial", "Illustration", "Mythology", "Storybook"],
    logoUrl: "/src/assets/images/Logo Antaboga.png", 
    boxPdfUrl: "https://drive.google.com/file/d/1xHgfedR7HDZyHGhtdYMcBKbEooG63OkS/view?usp=sharing",
    hardcoverPdfUrl: "https://drive.google.com/file/d/1uJaqXuJLDlbGI8iNq2-aSJGrP1uperSI/view?usp=sharing",
    storybookContentPdfUrl: "https://drive.google.com/file/d/1XbQUB6SqGqcv1m-kwYikFJEHy0x_mu1t/view?usp=sharing",
    characterImages: [
      "/src/assets/images/aruna.png",
      "/src/assets/images/antaboga.png",
      "/src/assets/images/ashkii.png",
      "/src/assets/images/mahesa.png",
      "/src/assets/images/naga.png"
    ]
  },
  {
    id: "poster-collection",
    title: "Contemporary Poster Design Collection",
    category: "Editorial",
    colorAccent: "#6B4226",
    role: "Visual Designer",
    description: "A collection of informative posters and environmental/social campaigns — Digital Literacy, Stop Global Warming, and Learning Loss infographics — each designed with a strong visual language and crystal-clear message hierarchy.",
    impact: "Effective visual communication across various academic and social contexts.",
    tags: ["Poster", "Infographics", "Campaign", "Education"],
    logoUrl: "/src/assets/images/poster2.png", 
    projectImages: [
      "/src/assets/images/poster1.jpg",
      "/src/assets/images/poster2.png",
      "/src/assets/images/Infografis_Saniy-01.png"
    ]
  },
  {
    id: "wolbachia-mosquito",
    title: "Public Communication Campaign — Wolbachia Mosquito Technology",
    category: "Public Communication",
    featuredImage: "/src/assets/images/implementasi-woli.png",
    colorAccent: "#3574BB",
    role: "Visual Communication Designer",
    description: "Strategic and audience-centered public communication campaign to educate laypeople about Wolbachia mosquito technology. Developed intuitive infographic materials, motion graphics, and animated video explanation guides by optimizing information hierarchy to translate complex scientific data into easily comprehensible visual stories.",
    impact: "Increases public understanding of the Wolbachia concept by 75-85%, validated through comprehensive post-campaign evaluations across digital and offline touchpoints.",
    tags: ["Public Communication", "Infographics", "Motion Graphics", "Information Hierarchy"],
    instagramFeeds: [
      "/src/assets/images/FEED-01.jpg",
      "/src/assets/images/FEED-02.jpg",
      "/src/assets/images/FEED-03.jpg",
      "/src/assets/images/FEED-04.jpg",
      "/src/assets/images/FEED-05.jpg",
      "/src/assets/images/FEED-06.jpg",
      "/src/assets/images/FEED-07.jpg",
      "/src/assets/images/FEED_Artboard 8.jpg",
      "/src/assets/images/FEED_Artboard 9.jpg",
      "/src/assets/images/FEED_Artboard 10.jpg",
      "/src/assets/images/FEED-11.jpg",
      "/src/assets/images/FEED-12.jpg"
    ],
    printCampaigns: [
      "/src/assets/images/brosur1.jpg",
      "/src/assets/images/brosur2.jpg"
    ],
    logoUrl: "/src/assets/images/MaskotWoli.png",
    merchantDeployments: [
      "/src/assets/images/Gantungan kunci mockup-02.png",
      "/src/assets/images/Mug.jpg",
      "/src/assets/images/Totebag Mockup.jpg",
      "/src/assets/images/Stiker-01.png"
    ],
    campaignPosters: [
      "/src/assets/images/Poster-01.jpg"
    ],
    videoUrl: "https://drive.google.com/file/d/1-5TsFPw2RAMpzu7O1M131ZB8W1PjR2Hl/view?usp=drive_link"
  },
  {
    id: "bandung-kawasaki",
    title: "Bandung Kawasaki — Educational Illustrated Book",
    category: "Public Communication",
    colorAccent: "#3E2723",
    role: "Visual Communication Designer",
    description: "Digital and print media integration for cultural preservation. This project covers developing an interactive 'Educational Illustrated Book' specifically made to introduce Bandung's rich history to the youth through captivating storytelling visuals.",
    impact: "Bridges the preservation of local culture through modern media, increases youth reading interest via interactive illustrations, and provides environmental education media.",
    tags: ["Branding", "Visual Illustration", "Educational Book", "Public Communication"],
    logoUrl: "/src/assets/images/Desain Jalu.png", 
    pdfUrl: "/public/SI JALU.pdf",           
    videoDriveUrl: "https://drive.google.com/file/d/1isHVlyvzf3gT5rq_YkC8kog8MTGxEi6h/view?usp=sharing", 
    stickerPack: [
      "/src/assets/images/aa revisi 2@2x.png",
      "/src/assets/images/aa revisi@2x.png",
      "/src/assets/images/aa-02.png",
      "/src/assets/images/jaga@2x.png",
      "/src/assets/images/jalu 1@2x.png",
      "/src/assets/images/jalu 2@2x.png",
      "/src/assets/images/jalu 3@2x.png",
      "/src/assets/images/jalu1-02.png",
      "/src/assets/images/jalu2-02.png",
      "src/assets/images/New Sticker Pack Jalu.jpg",
      "/src/assets/images/png jalu 1@2x.png",
      "/src/assets/images/png jalu 2@2x.png",
      "/src/assets/images/png jalu 3@2x.png",
      "/src/assets/images/png jalu 4@2x.png",
      "/src/assets/images/png jalu 5@2x.png",
      "/src/assets/images/QRcode-02.png",
      "/src/assets/images/sijalu-02.png",
      "/src/assets/images/teteh revisi@2x.png",
      "/src/assets/images/teteh-02.png"
    ],
    featuredProduct: "/src/assets/images/New Tumbler Si JALUu.jpg",
    previewThumbnails: [
      "/src/assets/images/implementasi-limbah.jpg",
      "/src/assets/images/implementasi-jalu.png"
    ],
  },
  {
    id: "sticker-pack-merch",
    title: "Sticker Pack & Postcard Merchandising",
    category: "Editorial",
    colorAccent: "#E07A5F",
    role: "Merchandise & Visual Designer",
    description: "Design of printed merchandise collections featuring thematic die-cut sticker packs and postcards. Adopts an expressive, cheerful, and functional illustration layout approach for creative branding.",
    impact: "Production of highly aesthetic merchandise ready for retail.",
    tags: ["Merchandise", "Sticker Pack", "Postcard", "Editorial"],
    logoUrl: "/src/assets/images/stiker.png", 
    brandingImages: [
      "/src/assets/images/postcard-02.jpg",
      "/src/assets/images/postcard-03.jpg",
      "/src/assets/images/stiker.png"
    ],
    stickerItems: [
      "/src/assets/images/1-stiker.png",
      "/src/assets/images/2-stiker.png",
      "/src/assets/images/3-stiker.png",
      "/src/assets/images/4-stiker.png",
      "/src/assets/images/5-stiker.png",
      "/src/assets/images/6-stiker.png",
      "/src/assets/images/7-stiker.png",
      "/src/assets/images/8-stiker.png",
      "/src/assets/images/9-stiker.png",
      "/src/assets/images/10-02.png",
      "/src/assets/images/11-02.png",
      "/src/assets/images/12-02.png",
      "/src/assets/images/13-02.png",
      "/src/assets/images/14-02.png",
      "/src/assets/images/15-02.png",
      "/src/assets/images/16-02.png",
      "/src/assets/images/17-02.png",
      "/src/assets/images/18-02.png",
      "/src/assets/images/19-02.png"
    ]
  },
];

export const personalInfo = {
  name: "Saniy Faza Fadhilah",
  email: "saniyfaza@gmail.com",
  phone: "089609657538",
  linkedin: "https://www.linkedin.com/in/saniyfaza",
  portfolioLink: "https://bit.ly/2026PortfolioSaniyFaza",
  cvUrl: "https://drive.google.com/file/d/1iUSkHg7rJudyJqvm5gyhGzwTW54YpuN_/view?usp=sharing"
};

export interface JourneyItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export const visualJourneyData: JourneyItem[] = [
  {
    id: "journey-delegasi-pemuda",
    title: "Youth Delegation representing Bandung City, Fort Worth, USA",
    category: "International Relations",
    description: "International youth exchange program in Fort Worth, Texas, to build cultural diplomacy, social innovation, and intercity collaborations.",
    imageUrl: "/src/assets/images/Delegasi_pemuda.png"
  },
  {
    id: "journey-implementasi-jalu",
    title: "Visual Asset Implementation of “Si Jalu” for Waste Management Education",
    category: "Environmental Education",
    description: "Directly engaging with community groups to implement mascot character 'Si Jalu' as part of an interactive environmental campaign.",
    imageUrl: "/src/assets/images/implementasi-jalu.png"
  },
  {
    id: "journey-konser-hut80",
    title: "Merah Putih Concert for the national 80th Independence Day",
    category: "Event Management",
    description: "Coordinating visual asset production and flow of field configurations to celebrate national independence day.",
    imageUrl: "/src/assets/images/konser_hut_80.png"
  },
  {
    id: "journey-konser-merah-putih",
    title: "Bandung City Cooperation Division, Merah Putih Concert",
    category: "Strategic Partnership",
    description: "Structuring partnership pipelines, creative communication channels, and real-time visual documentation during the parade event.",
    imageUrl: "/src/assets/images/konser_merah_putih.png"
  },
  {
    id: "journey-lo-konser",
    title: "Liaison Officer at Merah Putih Concert 80th Independence Day",
    category: "Public Diplomacy",
    description: "Serving as prime liaison partner and communication bridge for VIP dignitaries and national performing groups.",
    imageUrl: "/src/assets/images/LO_hut80.png"
  },
  {
    id: "journey-mitra-luar-negeri",
    title: "Bilateral Interactive Forum with Global Co-Partners",
    category: "Youth Leadership",
    description: "Leading bilateral design proposals and project showcase sessions with international delegation partners.",
    imageUrl: "/src/assets/images/Mitra_luar_negeri.jpeg"
  },
  {
    id: "journey-seminar-air",
    title: "Domestic Wastewater Management Seminar, SDN 079 Kopo Pajagalan",
    category: "Community Engagement",
    description: "Delivering educational briefings and interactive visual slides regarding domestic water sanitation to grade school students.",
    imageUrl: "/src/assets/images/Seminar_Pengelolaan _Air.jpeg"
  },
  {
    id: "journey-future-asean",
    title: "Future ASEAN Leaders Delegation, Timor Leste",
    category: "Regional Diplomacy",
    description: "Youth leaders summit exploring regional development models, environmental policies, and strategic collaboration hubs in ASEAN.",
    imageUrl: "/src/assets/images/Future_ASEAN.png"
  },
  {
    id: "journey-edukasi-bkg",
    title: "Educational Assessment Review on Wastewater Treatment, BKG Project",
    category: "Public Campaign",
    description: "Drafting, validating, and presenting domestic wastewater visual modules alongside the Bandung Kawasaki BKG Project council.",
    imageUrl: "/src/assets/images/Edukasi_BKG.jpeg"
  },
  {
    id: "journey-implementasi-woli",
    title: "Visual Campaign Implementation for Wolbachia Mosquito Campaign",
    category: "Health Education",
    description: "Implementing localized stickers and banners featuring the character 'Woli' to aid public comprehension of scientific public health actions.",
    imageUrl: "/src/assets/images/implementasi-woli.png"
  },
  {
    id: "journey-lo-hjkb",
    title: "Liaison Officer on Bandung's 214th Anniversary Celebration",
    category: "Protocol Management",
    description: "Ensuring protocol consistency, hospitality flow, and visual coordination during key stages of Bandung's 214th anniversary.",
    imageUrl: "/src/assets/images/LO_HJKB.jpeg"
  }
];

export const experiences = [
  {
    id: "exp-deris",
    company: "Deris Startup",
    role: "Graphic Designer",
    period: "APRIL 2023 - PRESENT",
    logoUrl: "/src/assets/images/Logo Deris Hitam.png",
    bullets: [
      "End-to-end management of digital creative projects and branding across commercial networks.",
      "Successfully boosted target audience engagement by ±50-60% on key channels post-rebranding."
    ]
  },
  {
    id: "exp-bandung",
    company: "Bandung City Government Cooperation Division",
    role: "Media Staff Intern",
    period: "MARCH 2024 - FEBRUARY 2025",
    logoUrl: "/src/assets/images/Logo Bagian KS Ver ID Black.png",
    bullets: [
      "Crafting strategic visual communication modules for local and international public affairs.",
      "Directed operational graphics that yielded a ±50% enhancement in public engagement metrics."
    ]
  },
  {
    id: "exp-bem",
    company: "BEM Universitas Teknologi Bandung",
    role: "Minister of Creative Media & Information",
    period: "DECEMBER 2022 - DECEMBER 2023",
    logoUrl: "/src/assets/images/3 BEM.png",
    bullets: [
      "Directing creative content and digital aesthetic systems for student portfolios.",
      "Achieved an ±80% increase in the accessibility and distribution of essential informational bulletins across campus."
    ]
  },
  {
    id: "exp-ufp",
    company: "Filmmaker & Photography Unit of UTB",
    role: "Head of Communication & Information",
    period: "NOVEMBER 2022 - DECEMBER 2023",
    logoUrl: "/src/assets/images/LOGO UFP STT Bandung Baru (1).png",
    bullets: [
      "Supervised informational logistics, photography portfolios, and marketing broadcasts for cinematic programs campuswide."
    ]
  }
];

export const education = [
  {
    id: "edu-utb",
    institution: "Universitas Teknologi Bandung",
    degree: "Bachelor of Visual Communication Design (VCD)",
    period: "Class of 2021 - 2025",
    logoUrl: "/src/assets/images/UTB_logo.jpg",
    gpa: "3.79 / 4.00",
    details: "Graduated with Cum Laude distinctions"
  }
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  imageUrl: string;
  driveUrl: string;
}

export interface TextCertificateItem {
  id: string;
  title: string;
  issuer: string;
  scoreOrDetail: string;
  driveUrl?: string;
}

export const visualCertificates: CertificateItem[] = [
  {
    id: "cert-bnsp-graphic",
    title: "BNSP Certified Graphic Designer",
    issuer: "BNSP (National Agency for Professional Certification)",
    imageUrl: "/src/assets/images/Sertif_BNSP.png",
    driveUrl: "https://drive.google.com/file/d/1xmtLhI8xqP70vmVXJE8yLfSk_xfM22no/view?usp=sharing"
  },
  {
    id: "cert-adobe-ai",
    title: "Adobe Certified Professional - Illustrator",
    issuer: "Multimatics / Adobe Certified Professional",
    imageUrl: "/src/assets/images/Sertif_Adobe.png",
    driveUrl: "https://drive.google.com/file/d/1WJbBtf_PC6dO3kaQTllvqfEEoPc85HQ4/view?usp=sharing"
  },
  {
    id: "cert-adobe-ps",
    title: "Adobe Certified Professional - Photoshop",
    issuer: "Multimatics / Adobe Certified Professional",
    imageUrl: "/src/assets/images/Sertif_Photo.png",
    driveUrl: "https://drive.google.com/file/d/1iISMgUpiIemWhBBmwZB9FWuRTrtlxNtU/view?usp=sharing"
  }
];

export const textCertificates: TextCertificateItem[] = [
  {
    id: "cert-toefl",
    title: "TOEFL English Proficiency Certification",
    issuer: "Accredited Language Institution",
    scoreOrDetail: "Official certification of English language proficiency (English Proficiency Test)"
  }
];
