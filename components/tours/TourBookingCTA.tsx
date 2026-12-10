'use client';

/**
 * TourBookingCTA — client component for booking buttons on the tour detail page.
 *
 * Uses router.push (programmatic navigation) instead of <Link> so that parameterised
 * booking URLs (/booking?addTour=…) are never rendered as crawlable <a> tags.
 * This eliminates "URL: Parámetros" and "Canonicals: Canonicalizadas" in Screaming Frog.
 */

import React from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Hotel, ArrowRight } from 'lucide-react';

const DAILY_TOUR_CTA: Record<string, string> = {
  es: 'Reservar tour', en: 'Book tour', fr: 'Réserver le circuit', de: 'Tour buchen',
  it: 'Prenota il tour', pt: 'Reservar tour', ja: 'ツアーを予約', zh: '预订行程',
};

const PER_PERSON_LABEL: Record<string, string> = {
  es: '/persona', en: '/person', fr: '/personne', de: '/Person',
  it: '/persona', pt: '/pessoa', ja: '/名', zh: '/人',
};

interface TourBookingCTAProps {
  tourId: string;
  locale: string;
  isDailyTour: boolean;
  priceClub: number;
  priceVip: number;
}

export function TourBookingCTA({ tourId, locale, isDailyTour, priceClub, priceVip }: TourBookingCTAProps) {
  const router = useRouter();
  const perPerson = PER_PERSON_LABEL[locale] || PER_PERSON_LABEL.en;

  if (isDailyTour) {
    return (
      <button
        onClick={() => router.push(`/${locale}/booking?addTour=${tourId}`)}
        className="inline-flex items-center gap-2 rounded-xl border border-amber-400/70 bg-gradient-to-r from-[#DFBA62] via-[#F2D88E] to-[#C7A048] px-5 py-3 text-sm font-bold text-zinc-950 shadow-sm shadow-amber-500/20 transition-all hover:brightness-105 group"
      >
        {DAILY_TOUR_CTA[locale] || DAILY_TOUR_CTA.en}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Club button */}
      <button
        onClick={() => router.push(`/${locale}/booking?addTour=${tourId}&tier=club`)}
        className="relative flex items-center justify-between rounded-xl border-2 border-emerald-600/70 bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 p-4 shadow-sm transition-all hover:brightness-110 hover:shadow-emerald-900/40 group"
      >
        <div className="flex flex-col text-left gap-0.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-100/90">
            <Hotel className="w-3.5 h-3.5 text-emerald-300" />
            <span>Vermilion Club (3★)</span>
          </div>
          <p className="text-base sm:text-lg font-extrabold text-white tracking-tight">
            ${priceClub.toLocaleString('en-US')} <span className="text-[10px] font-normal text-emerald-200">USD {perPerson}</span>
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-emerald-300 transition-transform group-hover:translate-x-1" />
      </button>

      {/* VIP button */}
      <button
        onClick={() => router.push(`/${locale}/booking?addTour=${tourId}&tier=vip`)}
        className="relative flex items-center justify-between rounded-xl border border-amber-400/65 bg-gradient-to-r from-[#DFBA62] via-[#F2D88E] to-[#C7A048] p-4 shadow-sm transition-all hover:brightness-105 hover:shadow-amber-500/30 group"
      >
        <div className="flex flex-col text-left gap-0.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-800/90">
            <Sparkles className="w-3.5 h-3.5 text-zinc-900 fill-zinc-900" />
            <span>Vermilion VIP (4★)</span>
          </div>
          <p className="text-base sm:text-lg font-extrabold text-zinc-950 tracking-tight">
            ${priceVip.toLocaleString('en-US')} <span className="text-[10px] font-bold text-zinc-800">USD {perPerson}</span>
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-zinc-950 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}
