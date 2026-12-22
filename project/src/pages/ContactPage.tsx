import { Ask } from '@/components/Sections';
import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/lib/hooks';

export function ContactPage() {
  const { settings } = useSiteSettings();
  const [form, setForm] = useState({ name: '', email: '', subject: sessionStorage.getItem('topic') ?? '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError('');

    const { error: err } = await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
    });

    if (err) {
      setStatus('error');
      setError(err.message);
    } else {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div>
      <PageHero
        badge="Contact"
        title="Let’s Build a Product the Industry Actually Needs."
        subtitle="Request a pilot, partner with us or collaborate with us on real industry security problems."
      />

      <Ask />

      <section className="section-pad">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact info */}
            <Reveal className="lg:col-span-2">
              <div className="space-y-5">
                <div className="card">
                  <div className="w-11 h-11 rounded-xl bg-cyber-violet/10 border border-cyber-violet/20 flex items-center justify-center mb-4">
                    <Mail size={22} className="text-cyber-violet-bright" />
                  </div>
                  <h3 className="font-display text-white mb-1">Email</h3>
                  <p className="text-sm text-slate-400">{settings?.contact_email ?? 'contact@sentrix.io'}</p>
                </div>

                <div className="card">
                  <div className="w-11 h-11 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center mb-4">
                    <MapPin size={22} className="text-cyber-cyan" />
                  </div>
                  <h3 className="font-display text-white mb-1">Location</h3>
                  <p className="text-sm text-slate-400">{settings?.contact_location ?? 'Department of Computer Science'}</p>
                </div>

                <div className="card border-cyber-violet/20">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-cyber-cyan font-mono uppercase tracking-wider">Authorized use only</span>
                    <span className="block mt-2">
                      Sentrix is designed for authorized security testing of web applications you own or have
                      explicit permission to audit. Unauthorized scanning is not supported.
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal className="lg:col-span-3" delay={150}>
              <form onSubmit={handleSubmit} className="card space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-field"
                    placeholder="What is this about?"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input-field resize-none"
                    placeholder="Your message…"
                  />
                </div>

                {status === 'sent' && (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-success/10 border border-success/20">
                    <CheckCircle2 size={20} className="text-success flex-shrink-0" />
                    <p className="text-sm text-success">Message sent successfully. The team will get back to you soon.</p>
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-error/10 border border-error/20">
                    <p className="text-sm text-error">{error || 'Something went wrong. Please try again.'}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Sending…' : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
