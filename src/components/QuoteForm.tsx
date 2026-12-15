import React, { useRef, useState } from 'react';
import { Phone, Send } from 'lucide-react';

// The same quote form the static pages use (form.pjs-quote: name / postcode / phone / job,
// hidden source, "company" honeypot), sat directly under the hero. On submit it opens Paul's
// WhatsApp with the details filled in, exactly like the static pages. /bw-capture.js listens
// for submit on the document, so every valid submit also goes to GHL as an attributed lead.
const WHATSAPP_URL = 'https://wa.me/441514402614';

type Props = {
  source: string;
  /** "band" = full-width strip under the hero; "inline" = just the card (e.g. inside an article column) */
  variant?: 'band' | 'inline';
};

const field =
  'block w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-[15px] font-medium text-gray-900 outline-none transition-colors focus:border-blue-600';

export default function QuoteForm({ source, variant = 'band' }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [msgUrl, setMsgUrl] = useState('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const f = formRef.current;
    if (!f) return;
    const honey = f.querySelector<HTMLInputElement>('input[name="company"]');
    if (honey && honey.value) { e.preventDefault(); return; }
    if (!f.checkValidity()) return; // let the browser show what is missing
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries()) as Record<string, string>;
    const lines = [
      'New quote request from liverpoolsplumber.co.uk',
      `Name: ${d.name || ''}`,
      `Phone: ${d.phone || ''}`,
      `Postcode: ${d.postcode || ''}`,
      `Job: ${d.job || ''}`,
    ];
    try {
      const src = (window as unknown as { pjsSource?: () => string }).pjsSource?.();
      if (src) lines.push(`Source: ${src}`);
    } catch { /* never block the lead */ }
    if (d.source) lines.push(`Page: ${d.source}`);
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
    try { (window as unknown as { rvTrack?: (ev: string, p?: Record<string, string>) => void }).rvTrack?.('Lead', { method: 'form' }); } catch { /* tracking must never block the lead */ }
    window.open(url, '_blank', 'noopener');
    f.reset();
    setMsgUrl(url);
  };

  const card = (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6" id="quote">
      <form ref={formRef} className="pjs-quote" method="get" action={WHATSAPP_URL} data-source={source} onSubmit={onSubmit}>
        <div className="mb-4">
          <p className="text-[20px] font-black text-gray-900">Get a fixed quote</p>
          <p className="mt-1 text-[14px] leading-relaxed text-gray-600">Tell Paul your postcode and what has gone wrong. He comes back to you himself, no pushy sales.</p>
        </div>
        <input type="hidden" name="source" value={source} />
        {/* honeypot */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-[12.5px] font-semibold text-gray-900">Your name</span>
            <input className={field} type="text" name="name" required autoComplete="name" placeholder="e.g. John" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[12.5px] font-semibold text-gray-900">Postcode</span>
            <input className={`${field} uppercase`} type="text" name="postcode" required autoComplete="postal-code" placeholder="e.g. L36 9XE" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-[12.5px] font-semibold text-gray-900">Phone (so Paul can call you back)</span>
            <input className={field} type="tel" name="phone" required autoComplete="tel" placeholder="e.g. 07…" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-[12.5px] font-semibold text-gray-900">What has gone wrong?</span>
            <textarea className={field} name="job" rows={3} placeholder="e.g. Boiler not firing up, no hot water" />
          </label>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-blue-700 sm:w-auto">
            <Send className="h-4 w-4" />
            Send it to Paul
          </button>
          <a href="tel:+441514402614" className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-gray-200 px-6 py-3 text-[15px] font-bold text-gray-900 transition-colors hover:border-blue-600 sm:w-auto">
            <Phone className="h-4 w-4" />
            Or call 0151 440 2614
          </a>
        </div>
        {msgUrl && (
          <p className="mt-3 text-[14px] font-medium text-green-700" role="status" aria-live="polite">
            WhatsApp is opening with your details ready to send to Paul - just tap <b>send</b> and it goes straight to his phone. If it did not open,{' '}
            <a href={msgUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">tap here</a>. Urgent? Ring 0151 440 2614.
          </p>
        )}
        <p className="mt-3 text-[12px] leading-relaxed text-gray-500">No obligation. Your details go straight to Paul, not a call centre.</p>
      </form>
    </div>
  );

  if (variant === 'inline') return <div className="mb-10">{card}</div>;
  return (
    <section className="border-b border-gray-100 bg-gray-50 py-8 sm:py-10" aria-label="Get a fixed quote">
      <div className="container mx-auto max-w-3xl px-6">{card}</div>
    </section>
  );
}
