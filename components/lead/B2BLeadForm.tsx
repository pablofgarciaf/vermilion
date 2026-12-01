'use client';

import { FormEvent, useState } from 'react';
import { trackEngagement } from '@/lib/analytics/trackLead';

type Props = { locale: string };

const copy = {
  es: { submit: 'Enviar solicitud B2B', success: 'Gracias. Nuestro equipo comercial te responderá pronto.', error: 'No pudimos enviar tu solicitud. Inténtalo nuevamente.', consent: 'Autorizo que Vermilion Routes contacte a mi empresa sobre esta alianza.' },
  en: { submit: 'Send B2B enquiry', success: 'Thank you. Our trade team will reply shortly.', error: 'We could not send your enquiry. Please try again.', consent: 'I agree that Vermilion Routes may contact my company about this partnership.' },
} as const;

export function B2BLeadForm({ locale }: Props) {
  const text = copy[locale === 'es' ? 'es' : 'en'];
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, leadType: 'b2b', tourId: 'travel-trade-partnership', tourTitle: 'Travel Trade Partnership', destination: 'Ecuador & Galapagos', travelDates: 'Commercial partnership', guestsCount: 'Not applicable', customerName: payload.name, customerEmail: payload.email, customerPhone: payload.phone, message: payload.message, marketingConsent: payload.marketingConsent === 'on', locale }),
      });
      if (!response.ok) throw new Error('Lead rejected');
      trackEngagement('b2b_lead_submitted', 'travel_trade_form', 'travel-trade-partnership');
      event.currentTarget.reset(); setStatus('success');
    } catch { setStatus('error'); }
  }

  const fields = [
    ['name', 'Full name / Nombre completo', true], ['company', 'Company / Empresa', true],
    ['jobTitle', 'Role / Cargo', true], ['country', 'Country / País', true],
    ['email', 'Business email / Correo corporativo', true], ['phone', 'Phone or WhatsApp / Teléfono o WhatsApp', false],
    ['website', 'Website / Sitio web', false], ['markets', 'Markets served / Mercados', false],
    ['estimatedVolume', 'Estimated annual volume / Volumen anual estimado', false],
  ] as const;

  return <form onSubmit={submit} className="grid gap-4 rounded-3xl border border-emerald-800/40 bg-[#08140d] p-6 sm:grid-cols-2">
    {fields.map(([name, label, required]) => <label key={name} className="text-sm font-medium text-emerald-50">{label}<input required={required} name={name} type={name === 'email' ? 'email' : name === 'website' ? 'url' : 'text'} className="mt-1.5 w-full rounded-xl border border-emerald-900 bg-black/30 px-3 py-2.5 text-white" /></label>)}
    <label className="sm:col-span-2 text-sm font-medium text-emerald-50">Interest and message / Interés y mensaje<textarea required name="message" rows={4} className="mt-1.5 w-full rounded-xl border border-emerald-900 bg-black/30 px-3 py-2.5 text-white" /></label>
    <label className="sm:col-span-2 flex gap-2 text-xs text-emerald-100/75"><input name="marketingConsent" type="checkbox" className="mt-0.5" />{text.consent}</label>
    <div className="sm:col-span-2"><button disabled={status === 'sending'} className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-black disabled:opacity-60">{text.submit}</button>{status === 'success' && <p className="mt-3 text-sm text-emerald-300">{text.success}</p>}{status === 'error' && <p className="mt-3 text-sm text-rose-300">{text.error}</p>}</div>
  </form>;
}
