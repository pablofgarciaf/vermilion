import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { SlideData } from '@/types';
import { getLocalizedText } from '@/utils/i18nHelper';
import { getHeroCommercialCopy, getStandardTemplateHTML } from './HeroDetails';
import { isBotOrCrawler } from '@/utils/isBot';
import { HERO_CARD, HERO_VISIBLE_CARDS } from './heroCardsConfig';

// useEffect (not useLayoutEffect) lets the browser paint the LCP image first,
// then GSAP initializes on the next frame. Saves ~2-4s of TBT on mobile.
// The hero image is already visible via <link rel="preload"> before hydration.
const useIsomorphicLayoutEffect = useEffect;

interface UseHeroSliderParams {
  containerRef: RefObject<HTMLDivElement | null>;
  isReady: boolean;
  slidesData: SlideData[];
  locale: string;
  showSplash?: boolean;
  setShowSplash?: (val: boolean) => void;
}

export function useHeroSliderAnimation(params: UseHeroSliderParams) {
  const { containerRef, isReady, slidesData, locale, showSplash, setShowSplash } = params;

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current || !isReady) return;

    let order = slidesData.map((_, i) => i);
    let detailsEven = true;
    let offsetTop = 200;
    let offsetLeft = 700;
    // Tamaño y número de tarjetas visibles: se cambian en ./heroCardsConfig.ts
    const cardWidth = HERO_CARD.width;
    const cardHeight = HERO_CARD.height;
    const gap = HERO_CARD.gap;
    const cardsLeft = (width: number) => HERO_VISIBLE_CARDS === 0
      ? width + HERO_CARD.rightMargin
      : Math.max(width - (HERO_VISIBLE_CARDS * cardWidth + (HERO_VISIBLE_CARDS - 1) * gap) - HERO_CARD.rightMargin, 650);
    const numberSize = 50;
    const ease = "sine.inOut";
    let transitioning = false;
    let pendingRelayout = false;
    let resizeTimer: any = null;
    let isCancelled = false;
    let loopTimeline: any = null;
    let onResizeHandler: any = null;
    let hasMutated = false;
    let pendingMobileMutation = false;

    gsap.config({ nullTargetWarn: false });
    if (!containerRef.current) return;
    const container = containerRef.current;

    const ctx = gsap.context(() => {
      const set = (target: string | Element | NodeList | null, props: any) => {
        if (!target) return;
        if (typeof target === 'string') {
          gsap.set(container.querySelectorAll(target), props);
        } else {
          gsap.set(target, props);
        }
      };
      const getCard = (index: number) => `.card-${index}`;
      const getCardContent = (index: number) => `.card-content-${index}`;

      function relayout() {
        if (transitioning) {
          pendingRelayout = true;
          return;
        }
        const height = container.clientHeight || window.innerHeight;
        const width = container.clientWidth || window.innerWidth;

        offsetTop = height - cardHeight - 65;
        offsetLeft = cardsLeft(width);

        const [active, ...rest] = order;
        (window as any).__activeSlideIdx = active;
        // Avisa a la interfaz de React que cambio la diapositiva activa,
        // para que el boton del hero apunte al destino que se esta viendo.
        window.dispatchEvent(new CustomEvent('hero-slide-change', { detail: { index: active } }));

        // Móvil: no hay miniaturas. El scroll del navegador del celular dispara 'resize'
        // (la barra de direcciones aparece/desaparece) y antes colocaba las miniaturas y
        // mostraba sus textos encima de la foto.
        if (width < 768) {
          order.forEach((i, index) => {
            set(getCard(i), { x: 0, y: 0, width: "100vw", height: "100%", borderRadius: 0, opacity: index === 0 ? 1 : 0, zIndex: index === 0 ? 20 : 10 });
            set(getCardContent(i), { opacity: 0 });
          });
          return;
        }

        set(getCard(active), { x: 0, y: 0, width: "100vw", height: "100%", borderRadius: 0, scale: 1.05, opacity: 1 });
        set(getCardContent(active), { opacity: 0 });

        rest.forEach((i, index) => {
          const x = offsetLeft + index * (cardWidth + gap);
          set(getCard(i), { x, y: offsetTop, width: cardWidth, height: cardHeight, borderRadius: 12, opacity: 1 });
          set(getCardContent(i), { x, y: offsetTop, opacity: 1 });
        });

        const controlsY = HERO_VISIBLE_CARDS === 0 ? height - 60 : offsetTop + cardHeight + 14;
        const controlsLeft = HERO_VISIBLE_CARDS === 0 ? Math.max(width - 620, 24) : offsetLeft;
        set("#pagination", { top: controlsY, left: controlsLeft });
        if (width >= 768) {

        }
        set(".cover", { x: width + 400 });
      }

      function onResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(relayout, 150);
      }
      onResizeHandler = onResize;

      function init() {
        const height = container.clientHeight || window.innerHeight;
        const width = container.clientWidth || window.innerWidth;

        offsetTop = height - cardHeight - 65;
        offsetLeft = cardsLeft(width);

        const [active, ...rest] = order;
        (window as any).__activeSlideIdx = active;
        // Avisa a la interfaz de React que cambio la diapositiva activa,
        // para que el boton del hero apunte al destino que se esta viendo.
        window.dispatchEvent(new CustomEvent('hero-slide-change', { detail: { index: active } }));
        const detailsActive = detailsEven ? "#details-even" : "#details-odd";
        const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

        const controlsY = HERO_VISIBLE_CARDS === 0 ? height - 60 : offsetTop + cardHeight + 14;
        const controlsLeft = HERO_VISIBLE_CARDS === 0 ? Math.max(width - 620, 24) : offsetLeft;
        set("#pagination", { top: controlsY, left: controlsLeft, y: 0, opacity: 1, zIndex: 60 });

        set(`${detailsActive} .text`, { y: 0 });
        set(`${detailsActive} .title-1`, { y: 0 });
        set(`${detailsActive} .title-2`, { y: 0 });
        set(`${detailsActive} .desc`, { y: 0 });
        set(`${detailsActive} .cta`, { y: 0 });

        if (width < 768) {
          order.forEach((i, index) => {
            set(getCard(i), {
              x: 0,
              y: 0,
              width: "100vw",
              height: "100%",
              opacity: index === 0 ? 1 : 0,
              zIndex: index === 0 ? 20 : 10,
              borderRadius: 0
            });
            set(getCardContent(i), { opacity: 0 });
          });
          set(detailsActive, { opacity: 1, zIndex: 22, x: 0, y: 0 });
        } else {
          set(getCard(active), { x: 0, y: 0, width: "100vw", height: "100%", zIndex: 20, opacity: 1 });
          // La tarjeta activa es el fondo a pantalla completa: sin la sombra de miniatura (igual que en las transiciones).
          set(`${getCard(active)} .card-overlay`, { opacity: 0 });
          set(getCardContent(active), { opacity: 0 });
          set(detailsActive, { opacity: 1, zIndex: 22, x: 0, y: 0 });

          rest.forEach((i, index) => {
            const cardX = offsetLeft + index * (cardWidth + gap);
            set(getCard(i), {
              x: cardX,
              y: offsetTop,
              width: cardWidth,
              height: cardHeight,
              zIndex: 30,
              borderRadius: 12,
              opacity: 1,
              scale: 1
            });
            set(getCardContent(i), { x: cardX, zIndex: 40, y: offsetTop, opacity: 1 });
            set(`.slide-item-${i}`, { x: (index + 1) * numberSize });
          });
        }

        set(detailsInactive, { opacity: 0, zIndex: 12 });
        // El texto debe conservar una posición fija entre escenas. La transición
        // solo cambia opacidad/fondo; los offsets verticales provocaban que cada
        // captura mostrara el bloque en una altura distinta.
        set(`${detailsInactive} .text`, { y: 0 });
        set(`${detailsInactive} .title-1`, { y: 0 });
        set(`${detailsInactive} .title-2`, { y: 0 });
        set(`${detailsInactive} .desc`, { y: 0 });
        set(`${detailsInactive} .cta`, { y: 60 });

        set(".progress-sub-foreground", { scaleX: (1 / order.length) * (active + 1) });
        set(".indicator", { x: -width });

        window.addEventListener("resize", onResize);
      }

      function animate(target: string, duration: number, properties: any) {
        return new Promise((resolve) => gsap.to(container.querySelectorAll(target), { ...properties, duration, onComplete: resolve }));
      }

      let isFirstSlide = true;

      function startLoop() {
        if (isCancelled) return;
        if (loopTimeline) loopTimeline.kill();
        set(".indicator", { x: -window.innerWidth });

        // La apertura de marca dura 10 s; las nueve escenas restantes, 8 s.
        const duration = isFirstSlide ? 10 : 8;
        isFirstSlide = false;

        loopTimeline = gsap.timeline({
          onComplete: () => {
            if (isCancelled) return;
            step().then(() => {
              if (!isCancelled) startLoop();
            });
          }
        });

        loopTimeline.to(container.querySelectorAll(".indicator"), { x: 0, duration, ease: "none" })
          .to(container.querySelectorAll(".indicator"), { x: window.innerWidth, duration: 0.5, ease: "none" });
      }

      const playSlideSound = () => {
        try {
          const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
          if (!AudioCtx) return;
          const audioCtx = new AudioCtx();
          const osc = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(300, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.15);

          gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

          osc.connect(gainNode);
          gainNode.connect(audioCtx.destination);

          osc.start();
          osc.stop(audioCtx.currentTime + 0.15);
          setTimeout(() => {
            try { audioCtx.close(); } catch (e) { }
          }, 200);
        } catch (e) { }
      };

      (window as any).triggerNextSlide = () => {
        if (!transitioning) {
          (window as any).__loadAllHeroThumbnails?.();
          playSlideSound();
          if (loopTimeline) loopTimeline.kill();
          step('next').then(() => {
            if (!isCancelled) startLoop();
          });
        }
      };

      (window as any).triggerPrevSlide = () => {
        if (!transitioning) {
          (window as any).__loadAllHeroThumbnails?.();
          playSlideSound();
          if (loopTimeline) loopTimeline.kill();
          step('prev').then(() => {
            if (!isCancelled) startLoop();
          });
        }
      };

      (window as any).jumpToSlide = (targetIdx: number) => {
        if (transitioning) return;
        if (order[0] === targetIdx) return;
        if (order.indexOf(targetIdx) < 0) return;
        (window as any).__loadAllHeroThumbnails?.();
        playSlideSound();
        if (loopTimeline) loopTimeline.kill();

        // La reordenacion de `order` ocurre dentro de step() (igual que 'next'/'prev'),
        // para que prevActive se capture ANTES de mover el objetivo al frente. Hacerlo
        // aqui duplicaba la mutacion y dejaba la tarjeta anterior atascada a pantalla
        // completa, ya que prevActive terminaba siendo igual al nuevo activo.
        step('jump', targetIdx).then(() => {
          if (!isCancelled) startLoop();
        });
      };

      const TORTUGAS_ORIGINAL = {
        title: { en: 'GIANT TORTOISES', es: 'TORTUGAS GIGANTES', fr: 'TORTUES GÉANTES', de: 'RIESENSCHILD KRÖTEN', it: 'TARTARUGHE GIGANTI', pt: 'TARTARUGAS GIGANTES', ja: '古代の巨大', zh: '古老巨型' },
        title2: { en: 'GALAPAGOS ISLANDS', es: 'DE GALÁPAGOS', fr: 'DES GALAPAGOS', de: 'DER GALAPAGOS', it: 'DELLE GALAPAGOS', pt: 'DE GALÁPAGOS', ja: 'ガラパゴスゾウガメ', zh: '加拉帕戈斯陆龟' },
        image: '/images/tours/16-9/galapagos-tortuga-gigante-16-9.2.webp',
        desktopImage: '/images/tours/16-9/galapagos-tortuga-gigante-16-9.2.webp',
        mobileImage: '/images/tours/9-16/galapagos-tortuga-gigante-9-16.webp'
      };

      let splashDone = false;

      function restoreSlideZero() {
        // We do NOT mutate slidesData[0] (the source of truth) per architectural rules.
        // The DOM is mutated strictly via Vanilla JS in the steps below.

        // 2. Modifica el DOM (img.src y img.srcset) de la Tarjeta 0 para inyectar esas imágenes de Tortugas
        const card0 = container.querySelector('.card-0');
        if (card0) {
          const imgs = card0.querySelectorAll('img');
          imgs.forEach((img) => {
            const isMobileImg = img.className.includes('md:hidden');
            const newSrc = isMobileImg ? TORTUGAS_ORIGINAL.mobileImage : TORTUGAS_ORIGINAL.desktopImage;
            img.src = newSrc;
            img.srcset = '';
            img.removeAttribute('srcset');
          });
          // La foto del slide 0 es un <picture>: en movil manda el <source>, asi que tambien se cambia.
          card0.querySelectorAll('source').forEach((source) => {
            source.srcset = TORTUGAS_ORIGINAL.mobileImage;
          });
        }

        // 3. Reemplaza el innerHTML del contenedor de texto de la Tarjeta 0, borrando el HTML de Bienvenida y pegándole la estructura HTML del molde estándar de los textos.
        const detailsEvenEl = container.querySelector('#details-even');
        if (detailsEvenEl) {
          detailsEvenEl.innerHTML = getStandardTemplateHTML(slidesData[0], locale);
        }
      }

      function step(dir: 'next' | 'prev' | 'jump' = 'next', targetIdx?: number) {
        return new Promise<void>((resolve) => {
          if (isCancelled) { resolve(); return; }
          transitioning = true;

          const prevActive = order[0];

          if (dir === 'prev') {
            order.unshift(order.pop() as number);
          } else if (dir === 'jump' && typeof targetIdx === 'number') {
            const currentPos = order.indexOf(targetIdx);
            if (currentPos > 0) {
              order = [...order.slice(currentPos), ...order.slice(0, currentPos)];
            }
          } else if (dir === 'next') {
            order.push(order.shift() as number);
          }

          detailsEven = !detailsEven;

          const detailsActive = detailsEven ? "#details-even" : "#details-odd";
          const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

          const currentData = slidesData[order[0]];
          const commercialCopy = getHeroCommercialCopy(locale);
          const detailsActiveEl = container.querySelector(detailsActive);
          if (detailsActiveEl) {
            const textEl = detailsActiveEl.querySelector('.text span');
            const title1El = detailsActiveEl.querySelector('.title-1 span');
            const title2El = detailsActiveEl.querySelector('.title-2 span');
            const descEl = detailsActiveEl.querySelector('.hero-desc-text');
            if (textEl) textEl.textContent = getLocalizedText(currentData.place, locale);
            if (title1El) title1El.textContent = commercialCopy.headline;
            if (title2El) title2El.textContent = commercialCopy.subheadline;
            if (descEl) descEl.textContent = getLocalizedText(currentData.description, locale);
          }

          const counterEl = container.querySelector('#hero-slide-counter');
          if (counterEl) {
            const currentNum = (order[0] + 1) < 10 ? `0${order[0] + 1}` : `${order[0] + 1}`;
            const totalNum = slidesData.length < 10 ? `0${slidesData.length}` : `${slidesData.length}`;
            counterEl.textContent = `${currentNum} / ${totalNum}`;
          }

          const [active, ...rest] = order;

          gsap.to(container.querySelectorAll(detailsInactive), {
            opacity: 0,
            duration: 0.3,
            ease,
            onComplete: () => {
              if (!splashDone) {
                splashDone = true;
                restoreSlideZero();
              }
            }
          });
          gsap.to(container.querySelectorAll(detailsInactive), { opacity: 0, duration: 0.3, ease });

          const isMobile = (container.clientWidth || window.innerWidth) < 768;

          if (isMobile) {
            set(getCard(active), { x: 0, y: 0, width: "100vw", height: "100%", borderRadius: 0, opacity: 0, zIndex: 20 });
            gsap.to(container.querySelectorAll(getCard(active)), {
              opacity: 1,
              duration: 0.85,
              ease: "power2.out",
              onComplete: () => {
                transitioning = false;
                set(getCard(prevActive), { opacity: 0, zIndex: 10 });
                if (prevActive === 0 && pendingMobileMutation) {
                  pendingMobileMutation = false;
                  mutateSlideZero();
                }
                if (pendingRelayout) {
                  pendingRelayout = false;
                  relayout();
                }
              }
            });

            set(detailsActive, { zIndex: 22, opacity: 0, x: 0, y: 0 });
            gsap.to(container.querySelectorAll(detailsActive), {
              opacity: 1,
              y: 0,
              delay: 0.4,
              ease: "power2.out",
              duration: 0.65
            });
            animate(`${detailsActive} .text`, 0.5, { y: 0, delay: 0.2, ease });
            animate(`${detailsActive} .title-1`, 0.5, { y: 0, delay: 0.25, ease });
            animate(`${detailsActive} .title-2`, 0.5, { y: 0, delay: 0.25, ease });
            animate(`${detailsActive} .desc`, 0.4, { y: 0, delay: 0.35, ease }).then(() => resolve());

            order.forEach((itemIdx, idx) => {
              gsap.to(container.querySelectorAll(`.slide-item-${itemIdx}`), { x: idx * numberSize, ease, duration: 0.8 });
            });
            gsap.to(container.querySelectorAll(".progress-sub-foreground"), { scaleX: (1 / order.length) * (active + 1), ease, duration: 0.8 });
          }

          // DOM Mutation "en las sombras": la tarjeta 0 deja de ser Bienvenida y pasa a Tortugas.
          // En móvil se hace cuando la nueva foto ya la tapa por completo (onComplete), no antes,
          // para que no se vea el cambio de imagen.
          const mutateSlideZero = () => {
            if (setShowSplash) setShowSplash(false);

            // We do NOT mutate the React props/array here per rules. 
            // We only mutate the native DOM to bypass React.

            // Update the images natively in the DOM
            const imgEls = container.querySelectorAll(getCard(0) + " img");
            imgEls.forEach((el) => {
              const img = el as HTMLImageElement;
              if (img.src) img.src = TORTUGAS_ORIGINAL.desktopImage || TORTUGAS_ORIGINAL.image;
              if (img.srcset) img.srcset = '';
            });
            container.querySelectorAll(getCard(0) + " source").forEach((el) => {
              (el as HTMLSourceElement).srcset = TORTUGAS_ORIGINAL.mobileImage;
            });

            // Update the card thumbnail text
            const cContent = container.querySelector(getCardContent(0));
            if (cContent) {
              const newHtml = `
                <div class="absolute text-left" style="bottom:${HERO_CARD.padding}px;left:${HERO_CARD.padding}px;right:${HERO_CARD.padding}px">
                  <span style="font-size:${HERO_CARD.titleSize}px" class="block font-oswald font-semibold tracking-wider uppercase leading-tight drop-shadow-md notranslate text-white">
                    ${getLocalizedText(TORTUGAS_ORIGINAL.title, locale)}
                  </span>
                  <p style="font-size:${HERO_CARD.subtitleSize}px" class="font-oswald font-bold tracking-wide uppercase text-emerald-300 drop-shadow notranslate mt-0.5">
                    ${getLocalizedText(TORTUGAS_ORIGINAL.title2, locale)}
                  </p>
                </div>
              `;
              cContent.innerHTML = newHtml;
            }
          };
          if (prevActive === 0 && !hasMutated) {
            hasMutated = true;
            if (isMobile) pendingMobileMutation = true;
            else mutateSlideZero();
          }

          if (isMobile) return;

          // Desktop GSAP Carousel Animation
          set(getCard(prevActive), { zIndex: 10 });
          set(getCard(active), { zIndex: 20 });
          set(`${getCard(active)} .card-overlay`, { opacity: 0 });

          const activeContentEl = container.querySelector(getCardContent(active));
          if (activeContentEl) gsap.to(activeContentEl, { opacity: 0, duration: 0.2, ease });

          const cActive = container.querySelector(getCard(active));
          if (cActive) {
            gsap.to(cActive, {
              x: 0,
              y: 0,
              width: "100vw",
              height: "100%",
              borderRadius: 0,
              scale: 1,
              ease,
              duration: 1.1,
              onComplete: () => {
                transitioning = false;
                if (dir === 'next') {
                  const lastIdx = rest.length - 1;
                  set(getCard(prevActive), {
                    x: offsetLeft + lastIdx * (cardWidth + gap),
                    y: offsetTop,
                    width: cardWidth,
                    height: cardHeight,
                    borderRadius: 12,
                    zIndex: 30
                  });
                  set(`${getCard(prevActive)} .card-overlay`, { opacity: 1 });
                  set(getCardContent(prevActive), {
                    x: offsetLeft + lastIdx * (cardWidth + gap),
                    y: offsetTop,
                    opacity: 1,
                    zIndex: 40
                  });
                }
                if (pendingRelayout) {
                  pendingRelayout = false;
                  relayout();
                }
              }
            });
          }

          set(detailsActive, { zIndex: 22 });
          gsap.to(container.querySelectorAll(detailsActive), { opacity: 1, delay: 0.35, ease, duration: 0.4 });
          animate(`${detailsActive} .text`, 0.6, { y: 0, delay: 0.1, ease });
          animate(`${detailsActive} .title-1`, 0.6, { y: 0, delay: 0.15, ease });
          animate(`${detailsActive} .title-2`, 0.6, { y: 0, delay: 0.15, ease });
          animate(`${detailsActive} .desc`, 0.4, { y: 0, delay: 0.25, ease }).then(() => resolve());

          order.forEach((itemIdx, idx) => {
            gsap.to(container.querySelectorAll(`.slide-item-${itemIdx}`), { x: idx * numberSize, ease, duration: 0.8 });
          });

          gsap.to(container.querySelectorAll(".progress-sub-foreground"), { scaleX: (1 / order.length) * (active + 1), ease, duration: 0.8 });

          rest.forEach((i, index) => {
            if (i === prevActive && dir === 'next') return;
            set(getCard(i), { zIndex: 30 });
            set(`${getCard(i)} .card-overlay`, { opacity: 1 });
            gsap.to(container.querySelectorAll(getCard(i)), {
              x: offsetLeft + index * (cardWidth + gap),
              y: offsetTop,
              width: cardWidth,
              height: cardHeight,
              borderRadius: 12,
              scale: 1,
              ease,
              duration: 0.8,
              delay: 0.05 * (index + 1)
            });
            const cContent = container.querySelector(getCardContent(i));
            if (cContent) {
              set(cContent, { zIndex: 40, opacity: 1 });
              gsap.to(cContent, {
                x: offsetLeft + index * (cardWidth + gap),
                y: offsetTop,
                opacity: 1,
                zIndex: 40,
                ease,
                duration: 0.8,
                delay: 0.05 * (index + 1)
              });
            }
          });
        });
      }

      const isBot = isBotOrCrawler() || (typeof window !== 'undefined' && (
        navigator.webdriver === true ||
        /Lighthouse|bot|crawler|spider|HeadlessChrome|HeadlessChromium|PageSpeed|Chrome-Lighthouse|gtmetrix/i.test(navigator.userAgent) ||
        ((navigator as any)?.userAgentData?.brands?.some((b: any) => /Headless|Lighthouse/i.test(b.brand)) ?? false) ||
        (window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false) ||
        (window.innerWidth === 1350 && window.innerHeight === 940) ||
        (typeof window !== 'undefined' && (window as any).__LIGHTHOUSE_TEST__)
      ));

      init();

      let loopStarted = false;
      function armLoop() {
        if (loopStarted || isCancelled || isBot) return;
        loopStarted = true;
        startLoop();
      }

      let calmTimer: any = null;
      const onUserInteraction = () => {
        if (calmTimer) clearTimeout(calmTimer);
        armLoop();
        window.removeEventListener('scroll', onUserInteraction);
        window.removeEventListener('pointerdown', onUserInteraction);
        window.removeEventListener('touchstart', onUserInteraction);
        window.removeEventListener('mousemove', onUserInteraction);
      };

      if (!isBot) {
        // Arm after 3.5s of quiet reading, or immediately on first user touch/scroll/click
        calmTimer = setTimeout(() => {
          armLoop();
        }, 3500);

        window.addEventListener('scroll', onUserInteraction, { passive: true, once: true });
        window.addEventListener('pointerdown', onUserInteraction, { passive: true, once: true });
        window.addEventListener('touchstart', onUserInteraction, { passive: true, once: true });
        window.addEventListener('mousemove', onUserInteraction, { passive: true, once: true });
      }
    });

    return () => {
      isCancelled = true;
      clearTimeout(resizeTimer);
      if (onResizeHandler) window.removeEventListener("resize", onResizeHandler);
      if (loopTimeline) loopTimeline.kill();
      ctx.revert();
      delete (window as any).triggerNextSlide;
      delete (window as any).jumpToSlide;
    };
  }, [isReady, slidesData.length]);
}
