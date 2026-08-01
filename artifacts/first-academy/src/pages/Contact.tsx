import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Wrench, Radio, Send, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const INPUT =
  'w-full rounded-sm border border-border/40 bg-muted/10 px-3 py-2.5 text-sm font-mono ' +
  'text-foreground placeholder:text-muted-foreground/50 focus:outline-none ' +
  'focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors';

export default function Contact() {
  const [, navigate] = useLocation();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<'activation' | 'network' | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const fd = new FormData(e.currentTarget);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:            fd.get('name'),
          email:           fd.get('email'),
          ftc_team_number: fd.get('ftc_team_number'),
          subject:         fd.get('subject'),
          message:         fd.get('message'),
        }),
      });
      const data = await res.json() as { success: boolean; reason?: string };
      if (data.success) {
        navigate('/thank-you');
      } else {
        setError(data.reason === 'activation' ? 'activation' : 'network');
      }
    } catch {
      setError('network');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">

        {/* Navbar */}
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden />
              </div>
              <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
                First Academy
              </span>
            </Link>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider" aria-hidden>
              <Radio className="h-3 w-3 text-primary animate-pulse" />
              <span className="text-primary">Contact</span>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-2xl">
          <motion.div initial="hidden" animate="show" variants={stagger} className="flex flex-col gap-8">

            {/* Back */}
            <motion.div variants={fadeUp}>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors group"
              >
                <ChevronLeft className="h-3 w-3 group-hover:-translate-x-0.5 transition-transform" aria-hidden />
                Back to Home
              </Link>
            </motion.div>

            {/* Header */}
            <motion.div variants={fadeUp} className="flex flex-col gap-2">
              <p className="font-mono text-xs text-primary tracking-widest uppercase">Get in Touch</p>
              <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
              <p className="text-base text-foreground/70 leading-relaxed">
                Have a question, found a bug, or want to get involved? Fill out the form below and we'll get back to you.
              </p>
            </motion.div>

            {/* Form
                ── FormSubmit setup ──────────────────────────────────────────────
                1. Replace YOUR_EMAIL_HERE with your email address.
                2. Replace the _next value with your deployed site URL + /thank-you
                   e.g. https://firstacademy.example.com/thank-you
                3. On first submission FormSubmit will send a confirmation email —
                   click the link to activate the form endpoint.
                ─────────────────────────────────────────────────────────────── */}
            <motion.div variants={fadeUp}>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                {/* FormSubmit configuration */}
                <input type="hidden" name="_subject"  value="First Academy — Contact Form" />
                <input type="hidden" name="_captcha"  value="false" />
                <input type="hidden" name="_template" value="table" />

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-name" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      Full Name <span className="text-primary" aria-hidden>*</span>
                    </label>
                    <input id="c-name" name="name" type="text" required placeholder="Jane Smith" className={INPUT} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-email" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      Email Address <span className="text-primary" aria-hidden>*</span>
                    </label>
                    <input id="c-email" name="email" type="email" required placeholder="jane@ftcteam.org" className={INPUT} />
                  </div>
                </div>

                {/* FTC Team Number */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="c-team" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    FTC Team Number{' '}
                    <span className="text-muted-foreground/40 font-normal normal-case tracking-normal">(optional)</span>
                  </label>
                  <input id="c-team" name="ftc_team_number" type="text" placeholder="e.g. 12345" className={INPUT} />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="c-subject" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Subject <span className="text-primary" aria-hidden>*</span>
                  </label>
                  <input id="c-subject" name="subject" type="text" required placeholder="What is this about?" className={INPUT} />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="c-message" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Message <span className="text-primary" aria-hidden>*</span>
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Write your message here…"
                    className={INPUT + ' resize-y min-h-[120px]'}
                  />
                </div>

                {/* Error message */}
                {error === 'activation' && (
                  <div className="flex items-start gap-2 rounded-sm border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-300">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden />
                    <span>
                      <strong className="font-mono uppercase tracking-wide text-amber-300">Action needed:</strong> FormSubmit sent a one-time confirmation email to karthik.oakview@gmail.com. Click the activation link in that email, then submit this form again and it will go through.
                    </span>
                  </div>
                )}
                {error === 'network' && (
                  <div className="flex items-center gap-2 rounded-sm border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-400">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
                    Unable to send your message. Please email us directly at karthik.oakview@gmail.com.
                  </div>
                )}

                {/* Submit row */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-muted-foreground/50 font-mono">
                    <span className="text-primary">*</span> Required fields
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 transition-all disabled:opacity-60 disabled:pointer-events-none"
                  >
                    {submitting
                      ? <><Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />Sending…</>
                      : <><Send className="h-3.5 w-3.5" aria-hidden />Send Message</>
                    }
                  </button>
                </div>
              </form>
            </motion.div>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-8">
          <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center border border-primary/30" aria-hidden>
                <Wrench className="h-3 w-3 text-primary" />
              </div>
              <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">First Academy</span>
            </div>
            <nav className="flex gap-4 font-mono text-xs text-muted-foreground tracking-widest" aria-label="Footer navigation">
              <Link href="/about"    className="hover:text-primary transition-colors">ABOUT</Link>
              <Link href="/contact"  className="hover:text-primary transition-colors">CONTACT</Link>
              <Link href="/feedback" className="hover:text-primary transition-colors">FEEDBACK</Link>
            </nav>
            <p className="text-xs text-muted-foreground/60 font-mono tracking-widest">
              &copy; {new Date().getFullYear()} ALL SYSTEMS NOMINAL.
            </p>
          </div>
        </footer>

      </div>
    </PageTransition>
  );
}
