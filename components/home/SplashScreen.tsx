'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import { useLocale } from 'next-intl';

const SPLASH_TEXTS: Record<string, {
  rating: string;
  mintur: string;
  tailorMade: string;
  depositGuarantee: string;
  headline: string;
  subheadline: string;
  worlds: [string, string, string, string];
}> = {
  es: {
    rating: 'Excelencia en TripAdvisor',
    mintur: 'Licencia Oficial Mintur #1793215456001',
    tailorMade: 'Viajes a medida para cada viajero',
    depositGuarantee: 'Garantía de depósito protegido al 100%',
    headline: 'Los Mejores Tours Privados en Ecuador y Galápagos',
    subheadline: 'Guías Nativos Certificados • Expediciones Exclusivas',
    worlds: ['Galápagos', 'Andes', 'Amazonas', 'Pacífico']
  },
  en: {
    rating: 'Rating Excellence on TripAdvisor',
    mintur: 'Official Mintur License #1793215456001',
    tailorMade: 'Tailor-made journeys for every traveler',
    depositGuarantee: '100% deposit protection guarantee',
    headline: 'The Best Private Tours in Ecuador & Galapagos',
    subheadline: 'Certified Native Guides • Exclusive Expeditions',
    worlds: ['Galapagos', 'Andes', 'Amazon', 'Pacific']
  },
  fr: {
    rating: 'Excellence sur TripAdvisor',
    mintur: 'Licence officielle Mintur #1793215456001',
    tailorMade: 'Voyages sur mesure pour chaque voyageur',
    depositGuarantee: 'Garantie de dépôt protégé à 100 %',
    headline: 'Les Meilleurs Circuits Privés en Équateur et Galapagos',
    subheadline: 'Guides Locaux Certifiés • Expéditions Exclusives',
    worlds: ['Galapagos', 'Andes', 'Amazonie', 'Pacifique']
  },
  de: {
    rating: 'Spitzenbewertung auf TripAdvisor',
    mintur: 'Offizielle Mintur-Lizenz #1793215456001',
    tailorMade: 'Maßgeschneiderte Reisen für jeden Gast',
    depositGuarantee: '100 % Schutzgarantie für Ihre Anzahlung',
    headline: 'Die besten privaten Touren in Ecuador & Galapagos',
    subheadline: 'Zertifizierte einheimische Guides • Exklusive Expeditionen',
    worlds: ['Galapagos', 'Anden', 'Amazonas', 'Pazifik']
  },
  it: {
    rating: 'Eccellenza su TripAdvisor',
    mintur: 'Licenza ufficiale Mintur #1793215456001',
    tailorMade: 'Viaggi su misura per ogni viaggiatore',
    depositGuarantee: 'Garanzia di protezione del deposito al 100%',
    headline: 'I Migliori Tour Privati in Ecuador e Galapagos',
    subheadline: 'Guide Locali Certificate • Spedizioni Esclusive',
    worlds: ['Galapagos', 'Ande', 'Amazzonia', 'Pacifico']
  },
  pt: {
    rating: 'Excelência no TripAdvisor',
    mintur: 'Licença oficial Mintur #1793215456001',
    tailorMade: 'Viagens sob medida para cada viajante',
    depositGuarantee: 'Garantia de proteção do depósito a 100%',
    headline: 'Os Melhores Passeios Privados no Equador e Galápagos',
    subheadline: 'Guias Nativos Certificados • Expedições Exclusivas',
    worlds: ['Galápagos', 'Andes', 'Amazonas', 'Pacífico']
  },
  ja: {
    rating: 'TripAdvisor 評価の卓越性',
    mintur: 'エクアドル観光省公式認定 #1793215456001',
    tailorMade: 'お客様ごとのオーダーメイド旅行',
    depositGuarantee: '手付金を100%保護する保証',
    headline: 'エクアドルとガラパゴスの最高のプライベートツアー',
    subheadline: '認定ネイティブガイド • 特別なプライベート探検',
    worlds: ['ガラパゴス', 'アンデス', 'アマゾン', '太平洋']
  },
  zh: {
    rating: 'TripAdvisor 卓越好评',
    mintur: '厄瓜多尔旅游部官方执照 #1793215456001',
    tailorMade: '为每位旅客量身定制的旅程',
    depositGuarantee: '100% 定金保护保障',
    headline: '厄瓜多尔与加拉帕戈斯顶级私人旅行',
    subheadline: '专业持证本地向导 • 专属尊贵探险',
    worlds: ['加拉帕戈斯', '安第斯', '亚马逊', '太平洋']
  }
};

export function SplashScreen() {
  const locale = useLocale();
  const text = SPLASH_TEXTS[locale] || SPLASH_TEXTS.en;

  return (
    <div
      id="splash-screen"
      onClick={() => (window as any).skipSplash?.()}
      className="absolute inset-0 z-[40] w-full h-full bg-zinc-950 overflow-hidden flex items-center justify-center pointer-events-auto cursor-pointer"
    >
      {/* Background Image – mobile portrait vs desktop landscape */}
      <Image
        id="splash-bg-image-mobile"
        src="/splash-4-worlds-mobile.webp"
        alt="Vermilion Routes Welcome"
        fill
        priority
        loading="eager"
        fetchPriority="high"
        quality={100}
        unoptimized
        sizes="100vw"
        className="object-cover scale-[1.03] transition-transform duration-[5000ms] ease-out md:hidden"
      />
      <Image
        id="splash-bg-image"
        src="/splash-4-worlds-original.webp"
        alt="Vermilion Routes Welcome"
        fill
        priority
        loading="eager"
        fetchPriority="high"
        quality={100}
        unoptimized
        sizes="100vw"
        className="object-cover scale-[1.03] transition-transform duration-[5000ms] ease-out hidden md:block"
      />

      {/* Deep cinematic vignette & dark gradient */}
      <div
        id="splash-bg-gradient"
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/60 backdrop-blur-[1px]"
      />

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto pt-16 sm:pt-20 md:pt-16">

        {/* "ALL YOU NEED IS" Colorful Vibrant Typo - Primary H1 for Landing Page */}
        <div id="splash-text-content" className="flex flex-col items-center justify-center mb-2.5 sm:mb-3">
          <span className="flex gap-2.5 sm:gap-4 md:gap-5 font-oswald font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            {/* ALL */}
            <span className="flex">
              <span className="text-[#FDB913]">A</span>
              <span className="text-[#F58220]">L</span>
              <span className="text-[#F05A28]">L</span>
            </span>
            {/* YOU */}
            <span className="flex">
              <span className="text-[#EF4136]">Y</span>
              <span className="text-[#ED1C24]">O</span>
              <span className="text-[#E6007E]">U</span>
            </span>
            {/* NEED */}
            <span className="flex">
              <span className="text-[#D21B7E]">N</span>
              <span className="text-[#B12285]">E</span>
              <span className="text-[#9C27B0]">E</span>
              <span className="text-[#673AB7]">D</span>
            </span>
            {/* IS */}
            <span className="flex">
              <span className="text-[#3F51B5]">I</span>
              <span className="text-[#2196F3]">S</span>
            </span>
          </span>
          <span className="sr-only">Vermilion Routes — {text.headline}</span>
        </div>

        {/* Logo Card with Glassmorphism & Subtle Glow */}
        <div
          id="splash-glass-card"
          className="relative w-[260px] h-[95px] sm:w-[350px] sm:h-[120px] md:w-[440px] md:h-[145px] mb-3 sm:mb-4 bg-gradient-to-r from-emerald-950/40 via-cyan-900/30 to-emerald-950/40 backdrop-blur-lg rounded-full p-3 sm:p-4 border border-white/30 shadow-[0_12px_40px_rgba(0,0,0,0.7)] flex items-center justify-center transition-all"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <Image quality={100}
              src="/logo_inicio.png"
              alt="Vermilion Routes"
              fill
              sizes="(max-width: 768px) 80vw, 500px"
              className="object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.8)]"
              priority
            />
          </div>
        </div>

        {/* Middle Impact Headline */}
        <div id="splash-headline" className="mb-3 space-y-0.5">
          <p className="text-sm sm:text-base md:text-lg font-serif font-bold text-white tracking-wide drop-shadow-md">
            {text.headline}
          </p>
          <p className="text-xs sm:text-sm text-emerald-300 font-medium tracking-wider uppercase flex items-center justify-center gap-2 drop-shadow">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{text.subheadline}</span>
          </p>
        </div>

        {/* Four compact trust bars: balanced 2 × 2 layout */}
        <div id="splash-trust-grid" className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-[760px] mb-3 text-[10px] sm:text-xs md:text-sm font-semibold">
          <div className="min-h-9 rounded-full border border-amber-400/60 bg-black/60 px-3 py-2 text-amber-300 flex items-center justify-center gap-1.5 text-center">
            <span aria-hidden="true" className="text-amber-400 tracking-tight">★</span>
            <span className="text-white/90">5.0 · {text.rating}</span>
          </div>
          <div className="min-h-9 rounded-full border border-emerald-400/60 bg-black/60 px-3 py-2 text-emerald-300 flex items-center justify-center gap-1.5 text-center">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{text.mintur}</span>
          </div>
          <div className="min-h-9 rounded-full border border-violet-300/60 bg-black/60 px-3 py-2 text-violet-200 flex items-center justify-center gap-1.5 text-center">
            <span aria-hidden="true" className="text-violet-300">✦</span>
            <span>{text.tailorMade}</span>
          </div>
          <div className="min-h-9 rounded-full border border-cyan-400/60 bg-black/60 px-3 py-2 text-cyan-200 flex items-center justify-center gap-1.5 text-center">
            <span aria-hidden="true" className="text-cyan-300">✓</span>
            <span>{text.depositGuarantee}</span>
          </div>
        </div>

        {/* 4 Worlds Subtext Pills */}
        <div
          id="splash-subtext"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-white/90 font-medium tracking-[0.2em] uppercase text-[10px] sm:text-xs drop-shadow-md pt-2 border-t border-white/15"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">{text.worlds[0]}</span>
          <span className="w-1 h-1 rounded-full bg-emerald-400" />
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">{text.worlds[1]}</span>
          <span className="w-1 h-1 rounded-full bg-emerald-400" />
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">{text.worlds[2]}</span>
          <span className="w-1 h-1 rounded-full bg-emerald-400" />
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">{text.worlds[3]}</span>
        </div>

      </div>
    </div>
  );
}
