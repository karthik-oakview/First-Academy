import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Wrench, CheckCircle2, Radio } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.12 } },
};

export default function ThankYou() {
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
              <span className="text-primary">Message Sent</span>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-24 md:py-36 max-w-xl">
          <motion.div initial="hidden" animate="show" variants={stagger} className="flex flex-col items-center text-center gap-6">

            <motion.div variants={fadeUp}>
              <div className="h-16 w-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shadow-[0_0_24px_rgba(0,255,255,0.15)]">
                <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-2">
              <p className="font-mono text-xs text-primary tracking-widest uppercase">Transmission Received</p>
              <h1 className="text-3xl font-bold tracking-tight">Thank You!</h1>
              <p className="text-base text-foreground/70 leading-relaxed">
                Your message has been sent successfully. We appreciate you reaching out and will get back to you as soon as possible.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Back to Home
              </Link>
              <Link
                href="/mission-control"
                className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm border border-border/40 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                Mission Control
              </Link>
            </motion.div>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8">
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
