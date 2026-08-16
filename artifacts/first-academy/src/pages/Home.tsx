import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Terminal, Zap, Star, Wrench, Menu, X } from 'lucide-react';
import { useState, useEffect, useId } from 'react';
import { PageTransition } from '@/components/PageTransition';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <nav
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
      aria-label="Main navigation"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
            <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
          </div>
          <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
            First Academy
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest text-muted-foreground" aria-label="Site navigation">
            <a href="https://www.youtube.com/watch?v=rKCTFYyErGM&feature=youtu.be" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Watch Demo</a>
            <Link href="/about"     className="hover:text-primary transition-colors">About</Link>
            <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
            <Link href="/contact"   className="hover:text-primary transition-colors">Contact</Link>
            <Link href="/feedback"  className="hover:text-primary transition-colors">Feedback</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button
              variant="outline" size="sm"
              disabled
              className="font-mono uppercase text-xs h-9 border-border/30 text-muted-foreground/30 bg-transparent pointer-events-none select-none"
            >
              Sign In
            </Button>
            <Button
              size="sm"
              disabled
              className="font-mono uppercase text-xs h-9 bg-muted/20 text-muted-foreground/30 border border-border/20 pointer-events-none select-none shadow-none"
            >
              Join
            </Button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors p-1 rounded-sm"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-controls={menuId}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen
            ? <X    className="h-6 w-6" aria-hidden="true" />
            : <Menu className="h-6 w-6" aria-hidden="true" />
          }
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          id={menuId}
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border/40 bg-background px-6 py-4 flex flex-col gap-3"
        >
          <nav className="flex flex-col pb-2 border-b border-border/30" aria-label="Mobile site navigation">
            <a href="https://www.youtube.com/watch?v=rKCTFYyErGM&feature=youtu.be" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-2">Watch Demo</a>
            <Link href="/about"     onClick={() => setMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-2">About</Link>
            <Link href="/resources" onClick={() => setMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-2">Resources</Link>
            <Link href="/contact"   onClick={() => setMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-2">Contact</Link>
            <Link href="/feedback"  onClick={() => setMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-2">Feedback</Link>
          </nav>
          <Button
            variant="outline"
            disabled
            className="w-full font-mono uppercase text-xs border-primary/30 opacity-40 cursor-not-allowed"
          >
            Sign In
          </Button>
          <Button
            disabled
            className="w-full font-mono uppercase text-xs bg-primary text-primary-foreground opacity-40 cursor-not-allowed"
          >
            Join
          </Button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [, navigate] = useLocation();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-border/50 bg-background" aria-label="Hero">

      {/* Decorative background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" aria-hidden="true" />
      <div className="absolute left-0 right-0 top-1/4 -z-10 m-auto h-[400px] w-[400px] rounded-full bg-primary/10 opacity-30 blur-[100px] pointer-events-none" aria-hidden="true" />

      {/* Tech corner markers */}
      <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-primary/30 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-primary/30 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-primary/30 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-primary/30 pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto relative z-10 px-6 py-20 md:py-32 flex flex-col items-center text-center">
        <motion.div
          initial="hidden" animate="show" variants={staggerContainer}
          className="flex flex-col items-center max-w-4xl"
        >
          <motion.div variants={fadeUp} className="mb-8 flex items-center gap-2 rounded bg-primary/10 border border-primary/30 px-4 py-1.5 text-sm font-medium text-primary shadow-[0_0_15px_rgba(0,255,255,0.15)]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono tracking-widest uppercase text-xs">Systems Online</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-mono text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground mb-6 uppercase flex flex-col md:flex-row gap-2 md:gap-6">
            <span>First</span>
            <span className="text-primary relative">
              Academy
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary shadow-[0_0_15px_rgba(0,255,255,0.5)]" aria-hidden="true" />
            </span>
          </motion.h1>

          <motion.h2 variants={fadeUp} className="text-2xl md:text-4xl font-mono font-medium text-muted-foreground mb-6 uppercase tracking-wider">
            Learn. <span className="text-foreground">Build.</span> Compete.
          </motion.h2>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground/80 mb-12 max-w-2xl leading-relaxed">
            Interactive robotics training for FIRST Tech Challenge students and teams.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Button
              size="lg"
              className="h-14 px-8 text-sm md:text-base font-mono uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary hover:brightness-110 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-300 rounded-sm"
              onClick={() => navigate('/mission-control')}
            >
              Start Learning
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Paths() {
  const paths = [
    { title: 'Rookie Training',        icon: Star,     id: 'RKT-01',  href: '/rookie-academy'      },
    { title: 'Mechanical Engineering', icon: Wrench,   id: 'MECH-02', href: '/mechanical-academy'  },
    { title: 'Programming',            icon: Terminal, id: 'PRG-03',  href: '/programming-academy' },
    { title: 'Electrical',             icon: Zap,      id: 'ELEC-04', href: '/electrical-academy'  },
  ];

  return (
    <section id="training" className="py-24 md:py-32 bg-background relative overflow-hidden" aria-label="Career tracks">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 opacity-30 blur-[150px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-4 mb-6" aria-hidden="true">
            <span className="h-px w-12 bg-primary/50" />
            <span className="font-mono text-sm text-primary uppercase tracking-[0.3em]">Career Tracks</span>
            <span className="h-px w-12 bg-primary/50" />
          </div>
          <h2 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter">
            Become an FTC Engineer
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paths.map((path, i) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
            >
              <Link href={path.href}>
                <Card className="group relative h-48 bg-card border-border/40 overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-300 rounded-sm">
                  <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" aria-hidden="true" />
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/0 group-hover:border-primary/50 transition-colors" aria-hidden="true" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/0 group-hover:border-primary/50 transition-colors" aria-hidden="true" />
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/40 tracking-wider" aria-hidden="true">{path.id}</div>
                  <div className="p-6 relative z-10 flex flex-col items-center justify-center text-center h-full">
                    <path.icon className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300 mb-4" aria-hidden="true" />
                    <h3 className="font-mono text-lg font-bold uppercase tracking-widest group-hover:text-primary transition-colors">{path.title}</h3>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 bg-[#070b14] py-10">
      <div className="container mx-auto px-6 flex flex-col items-center gap-2 text-center">
        <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">First Academy</span>
        <p className="font-mono text-xs text-muted-foreground/70 tracking-wide">Interactive FTC Learning Platform</p>
        <p className="font-mono text-xs text-muted-foreground/50 tracking-wide">Created by Karthik Arumugam</p>
        <nav className="flex items-center gap-3 font-mono text-xs text-muted-foreground tracking-widest pt-1" aria-label="Footer navigation">
          <Link href="/contact"  className="hover:text-primary transition-colors">Contact</Link>
          <span className="text-muted-foreground/30" aria-hidden>|</span>
          <Link href="/feedback" className="hover:text-primary transition-colors">Feedback</Link>
        </nav>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
        <Navbar />
        <main>
          <Hero />
          <Paths />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
