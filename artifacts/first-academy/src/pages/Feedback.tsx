import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Wrench, Radio, Star, Send, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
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

const ACADEMIES = [
  'Rookie Academy',
  'Programming Academy',
  'Mechanical Academy',
  'Electrical Academy',
  'CAD Academy',
  'General / Other',
];

const CATEGORIES = [
  'Bug Report',
  'Incorrect Information',
  'Confusing Lesson',
  'Suggestion',
  'Feature Request',
  'Other',
];

const STAR_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  const active = hovered || value;
  return (
    <div className="flex gap-1" role="group" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          aria-label={`${n} star${n !== 1 ? 's' : ''}`}
          aria-pressed={value >= n}
          className="p-0.5 transition-transform hover:scale-110 active:scale-95"
        >
          <Star
            className={`h-7 w-7 transition-colors ${
              active >= n ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'
            }`}
            aria-hidden
          />
        </button>
      ))}
    </div>
  );
}

export default function Feedback() {
  const [, navigate] = useLocation();
  const [rating, setRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<'activation' | 'network' | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('https://formsubmit.co/ajax/karthik.oakview@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      });
      // Parse JSON — if FormSubmit returns HTML (activation page) this will throw
      let data: { success?: string | boolean } | null = null;
      try { data = await res.json(); } catch { /* HTML response = activation pending */ }

      if (data?.success === 'true' || data?.success === true) {
        navigate('/thank-you');
      } else {
        // FormSubmit returned something other than success — likely awaiting activation
        setError('activation');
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
              <span className="text-primary">Feedback</span>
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
              <p className="font-mono text-xs text-primary tracking-widest uppercase">Help Us Improve</p>
              <h1 className="text-3xl font-bold tracking-tight">Submit Feedback</h1>
              <p className="text-base text-foreground/70 leading-relaxed">
                Found a bug, spotted an error, or have an idea? Tell us about it — every submission helps make First Academy better.
              </p>
            </motion.div>

            {/* Form
                ── FormSubmit setup ──────────────────────────────────────────────
                1. Replace YOUR_FEEDBACK_EMAIL_HERE with your email address.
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
                <input type="hidden" name="_subject"  value="First Academy — Feedback Submission" />
                <input type="hidden" name="_captcha"  value="false" />
                <input type="hidden" name="_template" value="table" />
                {/* Rating is passed as text since it's controlled by React state */}
                <input type="hidden" name="rating"    value={rating > 0 ? `${rating}/5 — ${STAR_LABELS[rating]}` : 'Not rated'} />

                {/* Academy + Mission */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fb-academy" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      Academy <span className="text-primary" aria-hidden>*</span>
                    </label>
                    <select
                      id="fb-academy"
                      name="academy"
                      required
                      defaultValue=""
                      className={INPUT + ' appearance-none cursor-pointer'}
                    >
                      <option value="" disabled>Select academy…</option>
                      {ACADEMIES.map((a) => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fb-mission" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      Mission / Lesson{' '}
                      <span className="text-muted-foreground/40 font-normal normal-case tracking-normal">(optional)</span>
                    </label>
                    <input
                      id="fb-mission"
                      name="mission"
                      type="text"
                      placeholder="e.g. MSN-007, Lesson 3…"
                      className={INPUT}
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="fb-category" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Category <span className="text-primary" aria-hidden>*</span>
                  </label>
                  <select
                    id="fb-category"
                    name="category"
                    required
                    defaultValue=""
                    className={INPUT + ' appearance-none cursor-pointer'}
                  >
                    <option value="" disabled>Select category…</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Star rating */}
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Overall Rating{' '}
                    <span className="text-muted-foreground/40 font-normal normal-case tracking-normal">(optional)</span>
                  </p>
                  <StarRating value={rating} onChange={setRating} />
                  {rating > 0 && (
                    <p className="font-mono text-xs text-muted-foreground/60">
                      {STAR_LABELS[rating]} — {rating}/5 stars
                    </p>
                  )}
                </div>

                {/* Comments */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="fb-comments" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Comments <span className="text-primary" aria-hidden>*</span>
                  </label>
                  <textarea
                    id="fb-comments"
                    name="comments"
                    required
                    rows={6}
                    placeholder="Describe the issue, suggestion, or feedback in detail…"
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
                      : <><Send className="h-3.5 w-3.5" aria-hidden />Submit Feedback</>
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
