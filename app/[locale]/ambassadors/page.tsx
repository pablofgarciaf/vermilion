import type { Metadata } from 'next';
import { AmbassadorProgramPage } from '@/components/affiliates/AmbassadorProgramPage';
import { getSeoAlternates } from '@/utils/seoHelper';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isSpanish = locale === 'es';
  const title = isSpanish
    ? 'Programa de Embajadores | Vermilion Routes'
    : 'Travel Ambassador Programme | Vermilion Routes';
  const description = isSpanish
    ? 'Conoce el programa de embajadores de Vermilion Routes, sus referencias, comisiones y condiciones aplicables.'
    : 'Learn about the Vermilion Routes ambassador programme, referrals, commissions, and applicable terms.';

  return { title, description, alternates: getSeoAlternates('/ambassadors', locale) };
}

export default async function AmbassadorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <AmbassadorProgramPage locale={locale} />;
}
