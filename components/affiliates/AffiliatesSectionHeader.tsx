'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import {
  Banknote,
  BookOpen,
  LayoutDashboard,
  Network,
  TrendingUp,
  UserCircle,
} from 'lucide-react';

type SectionKey = 'dashboard' | 'earnings' | 'network' | 'withdrawals' | 'profile' | 'resources';

type SectionCopy = {
  title: string;
  description: string;
  label: string;
};

const SECTION_COPY: Record<SectionKey, Record<string, SectionCopy>> = {
  dashboard: {
    es: { label: 'Portal de embajadores', title: 'Resumen de tu actividad', description: 'Enlaces, comisiones y novedades de tu programa.' },
    en: { label: 'Ambassador portal', title: 'Your activity overview', description: 'Links, commissions, and programme updates.' },
  },
  earnings: {
    es: { label: 'Portal de embajadores', title: 'Ventas y comisiones', description: 'Consulta tus referidos, ventas acreditadas y comisiones.' },
    en: { label: 'Ambassador portal', title: 'Sales and commissions', description: 'Review your referrals, credited sales, and commissions.' },
  },
  network: {
    es: { label: 'Portal de embajadores', title: 'Tu red de embajadores', description: 'Revisa los contactos y la actividad de tu red.' },
    en: { label: 'Ambassador portal', title: 'Your ambassador network', description: 'Review your network contacts and activity.' },
  },
  withdrawals: {
    es: { label: 'Portal de embajadores', title: 'Retiros y pagos', description: 'Solicita el pago de comisiones disponibles de forma segura.' },
    en: { label: 'Ambassador portal', title: 'Withdrawals and payments', description: 'Request payment of available commissions securely.' },
  },
  profile: {
    es: { label: 'Portal de embajadores', title: 'Tu perfil de embajador', description: 'Mantén actualizados tus datos y preferencias.' },
    en: { label: 'Ambassador portal', title: 'Your ambassador profile', description: 'Keep your details and preferences up to date.' },
  },
  resources: {
    es: { label: 'Portal de embajadores', title: 'Recursos para compartir', description: 'Accede a materiales y enlaces para tus conversaciones comerciales.' },
    en: { label: 'Ambassador portal', title: 'Resources to share', description: 'Access materials and links for your commercial conversations.' },
  },
};

const SECTION_META: Record<SectionKey, { Icon: typeof LayoutDashboard; path: string }> = {
  dashboard: { Icon: LayoutDashboard, path: '/affiliates/dashboard' },
  earnings: { Icon: TrendingUp, path: '/affiliates/earnings' },
  network: { Icon: Network, path: '/affiliates/network' },
  withdrawals: { Icon: Banknote, path: '/affiliates/withdrawals' },
  profile: { Icon: UserCircle, path: '/affiliates/profile' },
  resources: { Icon: BookOpen, path: '/affiliates/resources' },
};

function getSection(pathname: string): SectionKey {
  if (pathname.includes('/withdrawals')) return 'withdrawals';
  if (pathname.includes('/earnings')) return 'earnings';
  if (pathname.includes('/network')) return 'network';
  if (pathname.includes('/profile')) return 'profile';
  if (pathname.includes('/resources')) return 'resources';
  return 'dashboard';
}

export function AffiliatesSectionHeader() {
  const locale = useLocale();
  const pathname = usePathname();
  const section = getSection(pathname);
  const copy = SECTION_COPY[section][locale] || SECTION_COPY[section].en;
  const { Icon, path } = SECTION_META[section];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#fdfbf7]/95 px-5 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1622]/95 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c9a84c]/35 bg-[#c9a84c]/10 text-[#9a7319] sm:flex dark:text-[#f5d78a]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a27b21]">{copy.label}</p>
            <h1 className="mt-0.5 truncate font-serif text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">{copy.title}</h1>
            <p className="mt-1 hidden text-sm text-zinc-600 dark:text-zinc-300 sm:block">{copy.description}</p>
          </div>
        </div>
        <Link
          href={`/${locale}${path}`}
          className="hidden shrink-0 items-center gap-2 rounded-xl border border-[#c9a84c]/35 bg-[#c9a84c]/10 px-3 py-2 text-xs font-bold text-[#8b6914] transition hover:bg-[#c9a84c]/20 dark:text-[#f5d78a] md:inline-flex"
          aria-current="page"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {copy.title}
        </Link>
      </div>
    </header>
  );
}
