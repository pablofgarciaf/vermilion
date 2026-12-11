'use client';

import React, { useEffect, useState } from 'react';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { FloatingPlanButton } from '@/components/ui/FloatingPlanButton';
import { ConciergeWidgetLazy } from '@/components/ui/ConciergeWidgetLazy';

/**
 * Envuelve los 3 widgets flotantes y los muestra SOLO cuando el usuario
 * ha scrolleado más allá del hero (> 80% del viewport de altura).
 *
 * Si sube de vuelta al hero, los widgets se ocultan automáticamente.
 * Esto evita la superposición sobre el hero y reduce TBT/CLS.
 */
export function FloatingWidgets() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const threshold = window.innerHeight * 0.8;

    const onScroll = () => {
      setVisible(window.scrollY > threshold);
    };

    // Comprobar posición inicial (por si la página carga con scroll previo)
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none' }}
      aria-hidden={!visible}
    >
      <WhatsAppButton />
      <FloatingPlanButton />
      <ConciergeWidgetLazy />
    </div>
  );
}
