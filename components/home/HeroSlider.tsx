'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSettings } from '@/hooks/useSettings';
import { useTranslations, useLocale } from 'next-intl';
import { HERO_SLIDES_DATA } from './hero/heroData';
import { HeroDetails } from './hero/HeroDetails';
import { HeroActions } from './hero/HeroActions';
import { HeroThumbnails } from './hero/HeroThumbnails';
import { HeroPagination } from './hero/HeroPagination';
import { useHeroSliderAnimation } from './hero/useHeroSliderAnimation';
import { DESTINATIONS } from '@/data/destinationsData';
import { trackEngagement } from '@/lib/analytics/trackLead';

export function HeroSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Ensure initial landing starts at Hero
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.scrollTo(0, 0);
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const locale = useLocale();
  const t = useTranslations('hero');

  const getPlanLabel = () => {
    const fallbackMap: Record<string, string> = {
      es: 'Planifica Tu Viaje',
      en: 'Plan Your Trip',
      fr: 'Planifiez Votre Voyage',
      de: 'Planen Sie Ihre Reise',
      it: 'Pianifica Il Tuo Viaggio',
      pt: 'Planeje Sua Viagem',
      ja: '旅行を計画する',
      zh: '规划您的行程'
    };
    try {
      const val = t('cta.plan');
      return (!val || val.includes('hero.cta.plan')) ? (fallbackMap[locale] || 'Plan Your Trip') : val;
    } catch {
      return fallbackMap[locale] || 'Plan Your Trip';
    }
  };

  const getExploreLabel = () => {
    const fallbackMap: Record<string, string> = {
      es: 'Explorar Rutas',
      en: 'Explore Routes',
      fr: 'Explorer les itinéraires',
      de: 'Routen erkunden',
      it: 'Esplora i percorsi',
      pt: 'Explorar rotas',
      ja: 'ルートを探す',
      zh: '探索路线'
    };
    try {
      const val = t('cta.explore');
      return (!val || val.includes('hero.cta.explore') || val.toLowerCase().includes('todos') || val.toLowerCase().includes('all'))
        ? (fallbackMap[locale] || 'Explore Routes')
        : val;
    } catch {
      return fallbackMap[locale] || 'Explore Routes';
    }
  };

  // Sigue que diapositiva esta al frente para que el boton del hero apunte
  // al destino que el visitante esta viendo en ese momento.
  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    const onChange = (e: Event) => {
      const idx = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof idx === 'number') {
        setActiveSlide(idx);
        trackEngagement('hero_slide_change', 'home_hero', String(idx + 1));
      }
    };
    window.addEventListener('hero-slide-change', onChange);
    return () => window.removeEventListener('hero-slide-change', onChange);
  }, []);

  useEffect(() => {
    trackEngagement('hero_impression', 'home_hero', 'slide_1');
  }, []);

  const activeDestination = DESTINATIONS.find((d) => d.heroIndex === activeSlide);

  const getDestinationLabel = () => {
    const map: Record<string, string> = {
      es: 'Conoce este destino',
      en: 'Discover this destination',
      fr: 'Découvrir cette destination',
      de: 'Dieses Reiseziel entdecken',
      it: 'Scopri questa destinazione',
      pt: 'Conheça este destino',
      ja: 'この目的地を見る',
      zh: '了解这个目的地',
    };
    return map[locale] || map.en;
  };

  const slidesData = HERO_SLIDES_DATA;
  const initialData = slidesData[0];

  useHeroSliderAnimation({
    containerRef,
    isReady,
    slidesData,
    locale
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[100svh] min-h-[580px] sm:min-h-[620px] md:min-h-[650px] overflow-hidden bg-zinc-950 text-white font-sans select-none z-0"
    >
      {/* Top Indicator */}
      <div className="indicator fixed top-0 left-0 right-0 h-[3px] bg-white z-[60] will-change-transform" />

        {/* 0. Sombra lateral izquierda para legibilidad del texto (sobre la foto z-20, bajo el texto z-22) */}
        <div aria-hidden="true" className="absolute inset-0 z-[21] pointer-events-none bg-transparent md:bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.6)_28%,rgba(0,0,0,0.25)_52%,transparent_70%)]" />

        {/* 1. Destination Details Panel */}
        <HeroDetails initialData={initialData} locale={locale} />

        {/* 2. Action Buttons */}
        <HeroActions
          exploreLabel={getExploreLabel()}
          planLabel={getPlanLabel()}
        />

        {/* 3. Thumbnail Cards Carousel */}
        <HeroThumbnails slidesData={slidesData} locale={locale} isMobile={isMobile} />

        {/* 4. Navigation & Pagination HUD */}
        <HeroPagination totalSlides={slidesData.length} />
      </div>
  );
}
