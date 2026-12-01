import { B2BLeadForm } from '@/components/lead/B2BLeadForm';

type Props = { locale: 'es' | 'en' };

const content = {
  es: {
    eyebrow: 'TRAVEL TRADE · ECUADOR DMC',
    h1: 'Tu socio DMC local para Ecuador y Galápagos a medida',
    intro: 'Operación receptiva para agencias y diseñadores de viaje que necesitan un equipo local, itinerarios privados y coordinación responsable.',
    title: 'Operación local para viajes excepcionales',
    items: ['Itinerarios privados y programas a medida', 'Grupos, FIT y combinados Ecuador + Galápagos', 'Guías bilingües y coordinación logística local', 'Soporte de operación para agencias internacionales'],
  },
  en: {
    eyebrow: 'TRAVEL TRADE · ECUADOR DMC',
    h1: 'Your local DMC partner for tailored Ecuador and Galapagos',
    intro: 'Ground handling for travel advisors and agencies that need a local team, private itineraries, and responsible coordination.',
    title: 'Local operations for exceptional journeys',
    items: ['Private journeys and tailor-made programmes', 'Groups, FIT, and Ecuador + Galapagos combinations', 'Bilingual guides and local logistics coordination', 'Operational support for international agencies'],
  },
} as const;

export function TravelTradePage({ locale }: Props) {
  const copy = content[locale];
  const schema = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Vermilion Routes', areaServed: ['Ecuador', 'Galapagos Islands'], serviceType: 'Destination management company and private travel operations' };
  return <main className="min-h-screen bg-[#07110B] px-5 py-24 text-white sm:px-8"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><section className="mx-auto max-w-6xl"><p className="text-xs font-bold tracking-[0.22em] text-amber-300">{copy.eyebrow}</p><h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-6xl">{copy.h1}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-emerald-50/85">{copy.intro}</p><div className="mt-14 grid gap-10 lg:grid-cols-2"><section><h2 className="font-serif text-3xl font-bold">{copy.title}</h2><ul className="mt-6 space-y-4 text-emerald-50/85">{copy.items.map((item) => <li key={item} className="rounded-2xl border border-emerald-900/70 bg-white/5 p-4">{item}</li>)}</ul></section><B2BLeadForm locale={locale} /></div></section></main>;
}
