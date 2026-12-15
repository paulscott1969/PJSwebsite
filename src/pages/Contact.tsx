import React, { useState, useRef } from 'react';
import { Phone, Mail, MapPin, Send, ShieldCheck, Clock, CheckCircle2, Facebook, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '@/components/SEO';

// Paul's WhatsApp — same number as the landline, confirmed 2026-07-20.
const WHATSAPP_URL = 'https://wa.me/441514402614';

// Where the visitor came from (set by the capture snippet in index.html).
function leadSource(): string {
  try { return (window as unknown as { pjsSource?: () => string }).pjsSource?.() || ''; } catch { return ''; }
}

// Sanitise input: strip HTML tags and script content
function sanitise(input: string): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim();
}

// Validation helpers
function isValidName(name: string): boolean {
  return name.length >= 2 && /^[a-zA-Z\s'-]+$/.test(name);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-\(\)]/g, '');
  return /^(\+44|0)7\d{9}$/.test(digits) || /^0\d{10}$/.test(digits);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidMessage(message: string): boolean {
  return message.length >= 10;
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [rateLimitMsg, setRateLimitMsg] = useState('');
  const [waUrl, setWaUrl] = useState('');
  const lastSubmitRef = useRef<number>(0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Honeypot check — silently reject bots
    const honeypot = formRef.current.querySelector<HTMLInputElement>('input[name="_honey"]');
    if (honeypot && honeypot.value) {
      setFormState('success');
      return;
    }

    // Rate limiting — 60 second cooldown
    const now = Date.now();
    if (now - lastSubmitRef.current < 60000) {
      setRateLimitMsg('Please wait before sending another message.');
      return;
    }
    setRateLimitMsg('');

    // Gather and sanitise form data
    const formData = new FormData(formRef.current);
    const name = sanitise(formData.get('from_name') as string || '');
    const phone = sanitise(formData.get('phone') as string || '');
    const message = sanitise(formData.get('message') as string || '');

    // Validate inputs
    const errors: Record<string, string> = {};
    if (!isValidName(name)) errors.from_name = 'Enter your name (letters only, at least 2 characters).';
    if (!isValidPhone(phone)) errors.phone = 'Enter a valid UK phone number (e.g. 07xxx or +447xxx).';
    if (!isValidMessage(message)) errors.message = 'Please give a bit more detail (at least 10 characters).';

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});

    // Hand the enquiry straight to Paul's WhatsApp, prefilled — visitor just taps send.
    const serviceType = sanitise(formData.get('service_type') as string || '');
    const lines = [
      'New enquiry from liverpoolsplumber.co.uk',
      `Name: ${name}`,
      `Phone: ${phone}`,
      serviceType ? `Service: ${serviceType}` : '',
      `Message: ${message}`,
      leadSource() ? `Source: ${leadSource()}` : '',
    ].filter(Boolean);
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWaUrl(url);
    try { (window as unknown as { rvTrack?: (ev: string, p?: Record<string, string>) => void }).rvTrack?.('Lead', { method: 'form' }); } catch { /* tracking must never block the lead */ }
    window.open(url, '_blank', 'noopener');
    lastSubmitRef.current = Date.now();
    setFormState('success');
  };

  return (
    <>
      <SEO 
        title="Contact Paul Scott | Local Plumber Liverpool &amp; Knowsley"
        description="Get in touch with Paul Scott at PJS Plumbing. Call directly or fill in the form for a quick callback. Gas Safe registered, covering Liverpool and Knowsley."
        keywords="contact plumber liverpool, plumber knowsley contact, emergency plumber number liverpool, pjs plumbing contact"
        canonical="https://liverpoolsplumber.co.uk/contact"
      />

      {/* Hero */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="mb-6 text-5xl font-black tracking-tight text-gray-900 sm:text-7xl">Get in Touch — Liverpool &amp; Knowsley Plumber</h1>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            Need a repair sorted or just want a straight answer on a quote? Call Paul directly or drop a message below.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="mb-8 text-3xl font-black text-gray-900">Call me directly</h2>
              <div className="space-y-8">
                <a
                  href="tel:01514402614"
                  className="group flex items-center gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white transition-transform group-hover:scale-110">
                    <Phone className="h-7 w-7 fill-current" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Speak to Paul (24/7)</p>
                    <p className="text-3xl font-black text-blue-600">0151 440 2614</p>
                  </div>
                </a>

                <div className="flex items-center gap-6 p-8">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-gray-600">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Office Address</p>
                    <p className="text-xl font-bold text-gray-900">48 Archway Rd, Liverpool L36 9XE</p>
                    <p className="mt-1 text-sm text-gray-500">I cover Liverpool, Knowsley &amp; surrounding areas.</p>
                  </div>
                </div>

                <div className="rounded-3xl bg-blue-50 p-8">
                  <h4 className="mb-4 flex items-center gap-2 font-bold text-blue-900">
                    <Clock className="h-5 w-5" />
                    I'll be there fast
                  </h4>
                  <p className="text-sm leading-relaxed text-blue-800/80">
                    If it's an emergency, don't mess about with forms—just call. I'm usually on a job but I'll answer if I can, or call you right back.
                  </p>
                </div>

                <div className="flex items-center gap-4 px-8">
                  <a
                    href="https://www.facebook.com/TheHuytonPlumber/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-md transition-all hover:scale-110 active:scale-95"
                  >
                    <Facebook className="h-6 w-6 fill-current" />
                  </a>
                  <a
                    href="https://www.instagram.com/paulyplumb1969"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white shadow-md transition-all hover:scale-110 active:scale-95"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="order-first rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-black/5 lg:order-none lg:p-12">
              {formState === 'success' ? (
                <div className="text-center py-12">
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="mb-4 text-3xl font-black text-gray-900">Nearly there!</h3>
                  <p className="text-gray-600">WhatsApp has opened with your message ready — just tap <strong>send</strong> and it goes straight to Paul&apos;s phone.</p>
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-block rounded-full bg-green-600 px-8 py-3 font-bold text-white hover:bg-green-700"
                    >
                      WhatsApp didn&apos;t open? Tap here
                    </a>
                  )}
                  <p className="mt-4 text-sm text-gray-500">Urgent? Ring Paul on 0151 440 2614.</p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="mt-6 block mx-auto font-bold text-blue-600 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="mb-8 text-2xl font-bold text-gray-900">Ask for a Quote</h3>
                  
                  {formState === 'error' && (
                    <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-600 border border-red-100 flex items-start gap-3">
                      <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Something went wrong. Please try again or call directly.</p>
                        <p className="text-sm mt-1">Call Paul on 0151 440 2614.</p>
                      </div>
                    </div>
                  )}

                  {rateLimitMsg && (
                    <div className="mb-6 rounded-xl bg-yellow-50 p-4 text-yellow-700 border border-yellow-100">
                      <p className="font-bold">{rateLimitMsg}</p>
                    </div>
                  )}

                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot — hidden from humans */}
                    <input
                      type="text"
                      name="_honey"
                      aria-hidden="true"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ position: 'absolute', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}
                    />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Who am I speaking to?</label>
                        <input
                          required
                          type="text"
                          name="from_name"
                          className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Your Name"
                        />
                        {validationErrors.from_name && (
                          <p className="text-sm text-red-500">{validationErrors.from_name}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Best number to reach you on?</label>
                        <input
                          required
                          type="tel"
                          name="phone"
                          className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Phone Number"
                        />
                        {validationErrors.phone && (
                          <p className="text-sm text-red-500">{validationErrors.phone}</p>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">What&apos;s gone wrong?</label>
                      <select name="service_type" className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Emergency Leak</option>
                        <option>Boiler Repair / Service</option>
                        <option>New Boiler Quote</option>
                        <option>Heating Issue</option>
                        <option>General Plumbing</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">A bit more detail...</label>
                      <textarea
                        required
                        name="message"
                        rows={4}
                        className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Tell me what's going on..."
                      />
                      {validationErrors.message && (
                        <p className="text-sm text-red-500">{validationErrors.message}</p>
                      )}
                    </div>
                    <button
                      disabled={formState === 'submitting'}
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-full bg-blue-600 py-4 text-lg font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
                    >
                      {formState === 'submitting' ? 'Sending...' : (
                        <>
                          Send Message
                          <Send className="h-5 w-5" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
