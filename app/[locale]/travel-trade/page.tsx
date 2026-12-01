import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { TravelTradePage } from '@/components/b2b/TravelTradePage';

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }, { locale: 'es' }]; }
export async function generateMetadata(): Promise<Metadata> {
  const title = 'Ecuador DMC Partner for Travel Trade | Vermilion Routes';
  const description = 'Work with a local Ecuador and Galapagos DMC for private travel, groups, bilingual guides and tailored ground operations.';
  return {
    title,
    description,
    alternates: {
      canonical: 'https://www.vermilionroutes.com/en/travel-trade',
      languages: {
        en: 'https://www.vermilionroutes.com/en/travel-trade',
        es: 'https://www.vermilionroutes.com/es/alianzas-comerciales',
        'x-default': 'https://www.vermilionroutes.com/en/travel-trade',
      },
    },
  };
}
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === 'es') redirect('/es/alianzas-comerciales');
  return <TravelTradePage locale="en" />;
}
