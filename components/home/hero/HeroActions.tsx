import React from 'react';
import { ArrowRight, MessageCircle, Star, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { openPlanTrip } from '@/data/planTrip';
import { trackCommercialFunnel } from '@/lib/analytics/trackLead';
import { useLocale } from 'next-intl';
import { getHeroCommercialCopy } from './HeroDetails';

interface HeroActionsProps {
  exploreLabel: string;
  planLabel: string;
}

export function HeroActions({ exploreLabel, planLabel }: HeroActionsProps) {
  const locale = useLocale();
  const trust = getHeroCommercialCopy(locale);
  {/* Las acciones respetan la barra inferior móvil y quedan separadas de las
      señales de confianza en escritorio. */}
  return (
    <div
      id="hero-action-buttons"
      className="absolute inset-x-0 bottom-[88px] sm:bottom-[92px] md:bottom-[22px] lg:bottom-[24px] xl:bottom-[26px] md:inset-x-auto md:left-[30px] lg:left-[60px] xl:left-[60px] z-30 flex flex-col items-center md:items-start gap-3 md:gap-4 px-4 md:px-0 pointer-events-auto"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2.5 sm:gap-3.5">
      <button
        suppressHydrationWarning
        className="w-[270px] sm:w-auto px-6 py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold uppercase tracking-wider text-xs md:text-[12.5px] md:px-5 md:py-3.5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-red-900/40 hover:scale-[1.02] active:scale-95 cursor-pointer text-center shrink-0 group border-none"
        onClick={() => {
          trackCommercialFunnel({ step: 'hero_explore', placement: 'home_hero_primary' });
          const el = document.getElementById('destinations');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span>{exploreLabel}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </button>

      <button
        suppressHydrationWarning
        className="hidden md:flex w-[270px] sm:w-auto px-6 py-4 bg-black/60 hover:bg-black/80 text-white font-bold uppercase tracking-wider text-xs md:text-[12.5px] md:px-5 md:py-3.5 rounded-2xl transition-all duration-300 items-center justify-center gap-2 border border-emerald-500/30 hover:border-emerald-500/60 active:scale-95 cursor-pointer backdrop-blur-md shadow-lg text-center shrink-0 group"
        onClick={() => {
          trackCommercialFunnel({ step: 'hero_plan', placement: 'home_hero_secondary' });
          openPlanTrip();
        }}
      >
        <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
        <span>{planLabel}</span>
      </button>
      </div>
      <div className="hidden md:grid grid-cols-2 gap-2 w-[min(560px,calc(100vw-32px))] text-[10px] sm:text-xs md:text-sm font-semibold">
        <a
          href="https://www.tripadvisor.com/Attraction_Review-g294308-d26260308-Reviews-Vermilion_Routes-Quito_Pichincha_Province.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center justify-center gap-1 px-2 py-1 rounded-full bg-black/65 backdrop-blur-md border border-amber-400/50 text-amber-300 shadow-xl text-center"
        >
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
          <span className="font-bold">5.0</span>
          <span className="text-zinc-300">|</span>
          <span className="tracking-tight">{trust.rating}</span>
        </a>
        <div className="inline-flex min-h-9 items-center justify-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-emerald-500/50 text-emerald-300 shadow-xl text-center">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{trust.mintur}</span>
        </div>
        <div className="inline-flex min-h-9 items-center justify-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-violet-400/50 text-violet-200 shadow-xl text-center">
          <span className="text-violet-300">✦</span>
          <span>{trust.tailorMade}</span>
        </div>
        <div className="inline-flex min-h-9 items-center justify-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-cyan-500/50 text-cyan-300 shadow-xl text-center">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{trust.depositGuarantee}</span>
        </div>
      </div>
    </div>
  );
}
