'use client';

import React, { useEffect, useState } from 'react';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { FloatingPlanButton } from '@/components/ui/FloatingPlanButton';
import { ConciergeWidgetLazy } from '@/components/ui/ConciergeWidgetLazy';

/**
 * Envuelve los 3 widgets flotantes y los muestra solo después del primer scroll
 * o de 4 segundos de inactividad, lo que ocurra primero.
 *
 * Esto elimina su peso del Time to Interactive inicial y reduce el TBT/CLS
 * en el hero — los widgets aparecen con una transición suave de opacidad.
 */
export function FloatingWidgets() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;

    const show = () => {
      setVisible(true);
      cleanup();
    };

    // Mostrar en el primer gesto del usuario
    const cleanup = () => {
      window.removeEventListener('scroll', show);
      window.removeEventListener('pointerdown', show);
      window.removeEventListener('touchstart', show);
      clearTimeout(timer);
    };

    window.addEventListener('scroll', show, { passive: true, once: true });
    window.addEventListener('pointerdown', show, { passive: true, once: true });
    window.addEventListener('touchstart', show, { passive: true, once: true });

    // Fallback: 4 segundos si el usuario no interactúa
    const timer = setTimeout(show, 4000);

    return cleanup;
  }, [visible]);

  return (
    <div
      className="transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none' }}
      aria-hidden={!visible}
    >
      <WhatsAppButton />
      <FloatingPlanButton />
      <ConciergeWidgetLazy />
    </div>
  );
}
