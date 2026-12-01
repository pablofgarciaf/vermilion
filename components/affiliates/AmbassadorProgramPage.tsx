import Link from 'next/link';
import { CheckCircle2, Handshake, ShieldCheck } from 'lucide-react';

type Copy = {
  eyebrow: string;
  title: string;
  intro: string;
  benefitTitle: string;
  benefits: string[];
  howTitle: string;
  steps: string[];
  terms: string;
  register: string;
  signIn: string;
};

const COPY: Record<string, Copy> = {
  es: {
    eyebrow: 'PROGRAMA DE EMBAJADORES',
    title: 'Comparte viajes que conoces y recomiendas',
    intro: 'El programa está pensado para colaboradores que desean compartir expediciones de Vermilion Routes con sus comunidades de forma transparente.',
    benefitTitle: 'Cómo funciona',
    benefits: [
      'Los viajeros referidos pueden recibir un 10% de descuento cuando las condiciones vigentes lo permitan.',
      'Las ventas directas calificadas pueden generar una comisión del 10%, conforme a los términos aplicables.',
      'Cada referencia y pago se revisa antes de confirmar una comisión.',
    ],
    howTitle: 'Proceso claro',
    steps: ['Regístrate o inicia sesión en el portal.', 'Comparte tu enlace personal solo con información veraz.', 'Consulta el estado de tus referencias y comisiones en el portal.'],
    terms: 'Las condiciones, elegibilidad, cancelaciones y pagos se rigen por los términos del programa. No es una oferta de inversión ni una promesa de ingresos.',
    register: 'Registrarme',
    signIn: 'Acceder al portal',
  },
  en: {
    eyebrow: 'AMBASSADOR PROGRAMME',
    title: 'Share journeys you genuinely recommend',
    intro: 'This programme is for collaborators who want to introduce Vermilion Routes expeditions to their communities with clear, responsible information.',
    benefitTitle: 'How it works',
    benefits: [
      'Referred travellers may receive a 10% discount when current terms allow it.',
      'Qualified direct sales may generate a 10% commission under the applicable terms.',
      'Each referral and payment is reviewed before a commission is confirmed.',
    ],
    howTitle: 'A clear process',
    steps: ['Register or sign in to the portal.', 'Share your personal link using accurate information only.', 'Review referrals and commissions in your portal.'],
    terms: 'Eligibility, cancellations and payments are governed by the programme terms. This is not an investment offer or a promise of earnings.',
    register: 'Register',
    signIn: 'Access portal',
  },
  fr: {
    eyebrow: 'PROGRAMME AMBASSADEURS', title: 'Partagez des voyages que vous recommandez réellement',
    intro: 'Ce programme est destiné aux collaborateurs qui présentent les expéditions Vermilion Routes avec des informations claires et responsables.',
    benefitTitle: 'Fonctionnement', benefits: ['Les voyageurs recommandés peuvent recevoir 10 % de réduction lorsque les conditions en vigueur le permettent.', 'Les ventes directes éligibles peuvent donner droit à 10 % de commission selon les conditions applicables.', 'Chaque recommandation et paiement est vérifié avant confirmation d’une commission.'],
    howTitle: 'Un processus clair', steps: ['Inscrivez-vous ou connectez-vous au portail.', 'Partagez votre lien personnel avec des informations exactes.', 'Consultez vos recommandations et commissions dans le portail.'],
    terms: 'L’éligibilité, les annulations et les paiements sont régis par les conditions du programme. Il ne s’agit pas d’une offre d’investissement ni d’une promesse de revenus.', register: 'M’inscrire', signIn: 'Accéder au portail',
  },
  de: {
    eyebrow: 'BOTSCHAFTERPROGRAMM', title: 'Teilen Sie Reisen, die Sie ehrlich empfehlen',
    intro: 'Dieses Programm richtet sich an Partner, die Vermilion-Routes-Expeditionen mit klaren und verantwortungsvollen Informationen vorstellen.',
    benefitTitle: 'So funktioniert es', benefits: ['Empfohlene Reisende können 10 % Rabatt erhalten, sofern die aktuellen Bedingungen dies zulassen.', 'Qualifizierte Direktverkäufe können gemäß den geltenden Bedingungen 10 % Provision bringen.', 'Jede Empfehlung und Zahlung wird vor der Bestätigung einer Provision geprüft.'],
    howTitle: 'Ein klarer Ablauf', steps: ['Registrieren Sie sich oder melden Sie sich im Portal an.', 'Teilen Sie Ihren persönlichen Link nur mit korrekten Informationen.', 'Prüfen Sie Empfehlungen und Provisionen im Portal.'],
    terms: 'Teilnahme, Stornierungen und Zahlungen richten sich nach den Programmbedingungen. Dies ist weder ein Anlageangebot noch ein Einkommensversprechen.', register: 'Registrieren', signIn: 'Zum Portal',
  },
  it: {
    eyebrow: 'PROGRAMMA AMBASCIATORI', title: 'Condividi viaggi che consigli davvero',
    intro: 'Il programma è destinato ai collaboratori che presentano le spedizioni Vermilion Routes in modo chiaro e responsabile.',
    benefitTitle: 'Come funziona', benefits: ['I viaggiatori segnalati possono ricevere il 10% di sconto quando le condizioni vigenti lo consentono.', 'Le vendite dirette qualificate possono generare una commissione del 10% secondo i termini applicabili.', 'Ogni segnalazione e pagamento viene verificato prima della conferma della commissione.'],
    howTitle: 'Un processo chiaro', steps: ['Registrati o accedi al portale.', 'Condividi il tuo link personale solo con informazioni accurate.', 'Consulta segnalazioni e commissioni nel portale.'],
    terms: 'Idoneità, cancellazioni e pagamenti sono regolati dai termini del programma. Non è un’offerta di investimento né una promessa di guadagni.', register: 'Registrati', signIn: 'Accedi al portale',
  },
  pt: {
    eyebrow: 'PROGRAMA DE EMBAIXADORES', title: 'Compartilhe viagens que você realmente recomenda',
    intro: 'O programa é voltado a colaboradores que apresentam expedições da Vermilion Routes com informações claras e responsáveis.',
    benefitTitle: 'Como funciona', benefits: ['Viajantes indicados podem receber 10% de desconto quando as condições vigentes permitirem.', 'Vendas diretas qualificadas podem gerar comissão de 10% conforme os termos aplicáveis.', 'Cada indicação e pagamento é revisado antes da confirmação de uma comissão.'],
    howTitle: 'Um processo claro', steps: ['Cadastre-se ou entre no portal.', 'Compartilhe seu link pessoal apenas com informações corretas.', 'Consulte indicações e comissões no portal.'],
    terms: 'Elegibilidade, cancelamentos e pagamentos são regidos pelos termos do programa. Isto não é uma oferta de investimento nem uma promessa de ganhos.', register: 'Cadastrar', signIn: 'Acessar portal',
  },
  ja: {
    eyebrow: 'アンバサダープログラム', title: '心から薦められる旅を紹介する',
    intro: 'Vermilion Routes の旅を、正確で責任ある情報とともに紹介したい協力者のためのプログラムです。',
    benefitTitle: '仕組み', benefits: ['現行の条件を満たす場合、紹介された旅行者は10%割引を受けられることがあります。', '対象となる直接販売は、適用条件に基づき10%のコミッションの対象となることがあります。', '紹介と支払いはコミッション確定前に確認されます。'],
    howTitle: '明確な流れ', steps: ['ポータルに登録またはログインします。', '正確な情報のみを添えて個人リンクを共有します。', 'ポータルで紹介とコミッションを確認します。'],
    terms: '適格性、キャンセル、支払いにはプログラム規約が適用されます。投資の勧誘や収益の保証ではありません。', register: '登録する', signIn: 'ポータルへ',
  },
  zh: {
    eyebrow: '品牌大使计划', title: '分享您真心推荐的旅行',
    intro: '本计划面向愿意以清晰、负责任的信息介绍 Vermilion Routes 探险之旅的合作伙伴。',
    benefitTitle: '运作方式', benefits: ['在现行条款允许的情况下，受推荐旅客可获得9折优惠。', '符合资格的直接销售可依据适用条款获得10%佣金。', '每笔推荐与付款均会在佣金确认前进行审核。'],
    howTitle: '清晰流程', steps: ['注册或登录门户。', '仅使用准确信息分享您的专属链接。', '在门户中查看推荐与佣金。'],
    terms: '资格、取消和付款均受计划条款约束。这不是投资邀约，也不承诺收益。', register: '注册', signIn: '进入门户',
  },
};

function translated(locale: string): Copy {
  return COPY[locale] || COPY.en;
}

export function AmbassadorProgramPage({ locale }: { locale: string }) {
  const copy = translated(locale);

  return (
    <main className="min-h-screen bg-[#07110B] px-5 py-24 text-white sm:px-8">
      <section className="mx-auto max-w-5xl">
        <p className="text-xs font-bold tracking-[0.22em] text-amber-300">{copy.eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">{copy.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-emerald-50/85">{copy.intro}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl border border-emerald-800/60 bg-white/5 p-7">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-bold"><Handshake className="h-5 w-5 text-amber-300" />{copy.benefitTitle}</h2>
            <ul className="mt-5 space-y-4 text-emerald-50/85">
              {copy.benefits.map((benefit) => <li key={benefit} className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" />{benefit}</li>)}
            </ul>
          </section>
          <section className="rounded-3xl border border-emerald-800/60 bg-white/5 p-7">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-bold"><ShieldCheck className="h-5 w-5 text-emerald-300" />{copy.howTitle}</h2>
            <ol className="mt-5 space-y-4 text-emerald-50/85">
              {copy.steps.map((step, index) => <li key={step} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-200">{index + 1}</span>{step}</li>)}
            </ol>
          </section>
        </div>

        <p className="mt-7 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6 text-amber-100">{copy.terms}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${locale}/auth/affiliates?tab=register`} className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-[#07110B] transition hover:bg-amber-200">{copy.register}</Link>
          <Link href={`/${locale}/affiliates`} className="rounded-xl border border-emerald-700 px-5 py-3 text-sm font-bold text-emerald-50 transition hover:bg-emerald-950">{copy.signIn}</Link>
        </div>
      </section>
    </main>
  );
}
