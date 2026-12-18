import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const CONTACT_API_URL =
  process.env.NEXT_PUBLIC_CONTACT_API_URL ||
  'https://1lcmabh570.execute-api.ap-southeast-1.amazonaws.com/contact';

const easeOut = [0.16, 1, 0.3, 1] as const;

type Status = 'idle' | 'loading' | 'success' | 'error';

const FIELDS = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', required: true, half: true },
  { id: 'company', label: 'Company / Organization', type: 'text', placeholder: 'Acme Corp', required: false, half: true },
  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@company.com', required: true, half: true },
  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+60 12 345 6789', required: false, half: true },
  { id: 'subject', label: 'Subject', type: 'text', placeholder: 'Partnership Inquiry', required: true, half: false },
  { id: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us about your needs...', required: true, half: false },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [requestDemo, setRequestDemo] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (id: string, value: string) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) return;
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, requestDemo }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || 'Something went wrong. Please try again.');
      }
      setStatus('success');
      setForm({ name: '', company: '', email: '', phone: '', subject: '', message: '' });
      setRequestDemo(false);
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: easeOut }}
      className="relative rounded-3xl border border-sky-400/20 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl sm:rounded-4xl sm:p-10"
    >
      {/* Glow border accent */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-sky-500/15 via-transparent to-indigo-500/15" />

      <div className="relative">
        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center py-8 text-center sm:py-12">
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30 sm:h-16 sm:w-16"
            >
              <CheckCircle2 className="h-7 w-7 sm:h-8 sm:w-8" />
            </motion.span>
            <h3 className="mt-4 font-display text-lg font-bold text-white sm:text-xl">Message sent!</h3>
            <p className="mt-2 text-sm text-slate-400">
              We&apos;ll get back to you within 24 hours.
              {requestDemo && ' Our team will also reach out to schedule your demo.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-7">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {FIELDS.filter((f) => f.half).map((f) => (
                <FieldInput
                  key={f.id}
                  field={f}
                  value={form[f.id]}
                  onChange={(v) => handleChange(f.id, v)}
                />
              ))}
            </div>
            {FIELDS.filter((f) => !f.half).map((f) => (
              <FieldInput
                key={f.id}
                field={f}
                value={form[f.id]}
                onChange={(v) => handleChange(f.id, v)}
              />
            ))}

            {status === 'error' && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                {errorMsg}
              </div>
            )}

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-sky-400/15 bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition-colors hover:border-sky-400/30">
              <input
                type="checkbox"
                checked={requestDemo}
                onChange={(e) => setRequestDemo(e.target.checked)}
                className="h-4 w-4 flex-shrink-0 rounded border-sky-400/30 bg-white/5 text-sky-500 focus:ring-2 focus:ring-sky-400/40 focus:ring-offset-0"
              />
              I&apos;d also like to request a live demo
            </label>

            <motion.button
              type="submit"
              disabled={status === 'loading'}
              whileHover={{ scale: status === 'loading' ? 1 : 1.01 }}
              whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.6)] transition-all hover:shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </motion.button>
          </form>
        )}
      </div>
    </motion.div>
  );
}

type FieldDef = (typeof FIELDS)[number];

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: string;
  onChange: (v: string) => void;
}) {
  const baseClass =
    'peer w-full rounded-xl border border-sky-400/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:border-sky-400/50 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-sky-400/20';

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">
        {field.label}
        {field.required && <span className="ml-1 text-sky-400">*</span>}
      </label>
      {field.type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          required={field.required}
          placeholder={field.placeholder}
          className={baseClass}
        />
      ) : (
        <input
          type={field.type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
          placeholder={field.placeholder}
          className={baseClass}
        />
      )}
    </div>
  );
}