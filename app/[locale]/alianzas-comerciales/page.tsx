import type { Metadata } from 'next';
import { TravelTradePage } from '@/components/b2b/TravelTradePage';

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'es' }]; }
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Socio DMC en Ecuador y Galápagos | Vermilion Routes',
    description: 'Alianzas B2B con operación local para viajes privados, grupos, guías bilingües y programas a medida en Ecuador y Galápagos.',
    alternates: {
      canonical: 'https://www.vermilionroutes.com/es/alianzas-comerciales',
      languages: {
        en: 'https://www.vermilionroutes.com/en/travel-trade',
        es: 'https://www.vermilionroutes.com/es/alianzas-comerciales',
        'x-default': 'https://www.vermilionroutes.com/en/travel-trade',
      },
    },
  };
}
export default function Page() { return <TravelTradePage locale="es" />; }
