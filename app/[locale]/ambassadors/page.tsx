import type { Metadata } from 'next';
import { AmbassadorProgramPage } from '@/components/affiliates/AmbassadorProgramPage';
import { getSeoAlternates } from '@/utils/seoHelper';

const AMBASSADOR_META: Record<string, { title: string; description: string }> = {
  es: {
    title: 'Programa de Embajadores | Vermilion Routes',
    description: 'Conoce el programa de embajadores de Vermilion Routes, sus referencias, comisiones y condiciones aplicables.',
  },
  en: {
    title: 'Travel Ambassador Programme | Vermilion Routes',
    description: 'Learn about the Vermilion Routes ambassador programme, referrals, commissions, and applicable terms.',
  },
  fr: {
    title: 'Programme Ambassadeur Voyage | Vermilion Routes',
    description: 'Découvrez le programme ambassadeur de Vermilion Routes, ses parrainages, commissions et conditions applicables.',
  },
  de: {
    title: 'Reise-Botschafterprogramm | Vermilion Routes',
    description: 'Erfahren Sie mehr über das Botschafterprogramm von Vermilion Routes, Empfehlungen, Provisionen und Bedingungen.',
  },
  it: {
    title: 'Programma Ambasciatori Viaggi | Vermilion Routes',
    description: 'Scopri il programma ambasciatori di Vermilion Routes, referenze, commissioni e condizioni applicabili.',
  },
  pt: {
    title: 'Programa de Embaixadores | Vermilion Routes',
    description: 'Conheça o programa de embaixadores da Vermilion Routes, referências, comissões e condições aplicáveis.',
  },
  ja: {
    title: 'トラベルアンバサダープログラム | Vermilion Routes',
    description: 'Vermilion Routesのアンバサダープログラム、紹介制度、コミッション、適用条件についてご覧ください。',
  },
  zh: {
    title: '旅行大使计划 | Vermilion Routes',
    description: '了解 Vermilion Routes 大使计划，包括推荐机制、佣金及适用条款。',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const meta = AMBASSADOR_META[locale] || AMBASSADOR_META.en;
  return { title: meta.title, description: meta.description, alternates: getSeoAlternates('/ambassadors', locale) };
}

export default async function AmbassadorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <AmbassadorProgramPage locale={locale} />;
}
