import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import {
  Wrench, Radio, Trophy, Code2, Zap, Layers,
  Users, Download, Package, ExternalLink, BookOpen,
  ChevronLeft, Lock,
} from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { CornerCard } from '@/components/CornerCard';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.08 } },
};

// ── Resource data ────────────────────────────────────────────────────────────
// All hrefs are placeholders — replace with real URLs before publishing.

interface ResourceLink { label: string; href: string; }
interface ResourceSection {
  id:       string;
  emoji:    string;
  label:    string;
  Icon:     React.ElementType;
  color:    string;
  bg:       string;
  border:   string;
  accent:   string;
  desc:     string;
  links:    ResourceLink[];
}

const SECTIONS: ResourceSection[] = [
  {
    id:     'first',
    emoji:  '🏆',
    label:  'Official FIRST Resources',
    Icon:   Trophy,
    color:  'text-amber-400',
    bg:     'bg-amber-400/10',
    border: 'border-amber-400/20',
    accent: 'hover:border-amber-400/40 hover:bg-amber-400/5',
    desc:   'Official documentation, game manuals, and season materials straight from FIRST Robotics.',
    links: [
      { label: 'FTC Game Manual Part 1 — General Rules',        href: '#placeholder' },
      { label: 'FTC Game Manual Part 2 — Season-Specific Rules',href: '#placeholder' },
      { label: 'FTC Robot Inspection Checklist',                href: '#placeholder' },
      { label: 'FIRST Awards & Recognition Guide',              href: '#placeholder' },
      { label: 'FTC Season Kickoff Presentation',               href: '#placeholder' },
    ],
  },
  {
    id:     'programming',
    emoji:  '💻',
    label:  'Programming',
    Icon:   Code2,
    color:  'text-primary',
    bg:     'bg-primary/10',
    border: 'border-primary/20',
    accent: 'hover:border-primary/40 hover:bg-primary/5',
    desc:   'Java programming references, SDK documentation, and autonomous development tools for FTC robots.',
    links: [
      { label: 'FTC SDK GitHub Repository',                     href: '#placeholder' },
      { label: 'REV Hardware Client Software',                  href: '#placeholder' },
      { label: 'Road Runner Motion Planning Library',           href: '#placeholder' },
      { label: 'EasyOpenCV Vision Library',                     href: '#placeholder' },
      { label: 'FTC Java Programming Cookbook',                 href: '#placeholder' },
    ],
  },
  {
    id:     'mechanical',
    emoji:  '🔧',
    label:  'Mechanical',
    Icon:   Wrench,
    color:  'text-orange-400',
    bg:     'bg-orange-400/10',
    border: 'border-orange-400/20',
    accent: 'hover:border-orange-400/40 hover:bg-orange-400/5',
    desc:   'Drivetrain guides, goBILDA/REV build system references, and mechanical design resources.',
    links: [
      { label: 'goBILDA Product Catalog & CAD Files',           href: '#placeholder' },
      { label: 'REV Robotics Build System Guide',               href: '#placeholder' },
      { label: 'FTC Drivetrain Comparison Chart',               href: '#placeholder' },
      { label: 'Chain & Belt Drive Engineering Reference',      href: '#placeholder' },
    ],
  },
  {
    id:     'electrical',
    emoji:  '⚡',
    label:  'Electrical',
    Icon:   Zap,
    color:  'text-yellow-400',
    bg:     'bg-yellow-400/10',
    border: 'border-yellow-400/20',
    accent: 'hover:border-yellow-400/40 hover:bg-yellow-400/5',
    desc:   'Wiring diagrams, REV Control Hub documentation, and power system references.',
    links: [
      { label: 'REV Control Hub Getting Started Guide',         href: '#placeholder' },
      { label: 'REV Expansion Hub Documentation',               href: '#placeholder' },
      { label: 'FTC Wiring Diagram Template',                   href: '#placeholder' },
      { label: 'FTC Legal Electrical Components List',          href: '#placeholder' },
      { label: 'REV Power Distribution Guide',                  href: '#placeholder' },
    ],
  },
  {
    id:     'cad',
    emoji:  '📐',
    label:  'CAD',
    Icon:   Layers,
    color:  'text-sky-400',
    bg:     'bg-sky-400/10',
    border: 'border-sky-400/20',
    accent: 'hover:border-sky-400/40 hover:bg-sky-400/5',
    desc:   'CAD model libraries, Onshape resources, and part design references for FTC robots.',
    links: [
      { label: 'Onshape FTC Starter Document Template',         href: '#placeholder' },
      { label: 'goBILDA Onshape Part Library',                  href: '#placeholder' },
      { label: 'REV Robotics CAD Models Repository',            href: '#placeholder' },
      { label: 'FTC Field Elements CAD Files',                  href: '#placeholder' },
    ],
  },
  {
    id:     'coach',
    emoji:  '👨‍🏫',
    label:  'Coach Resources',
    Icon:   Users,
    color:  'text-violet-400',
    bg:     'bg-violet-400/10',
    border: 'border-violet-400/20',
    accent: 'hover:border-violet-400/40 hover:bg-violet-400/5',
    desc:   'Mentoring guides, engineering notebook templates, and team management resources for coaches.',
    links: [
      { label: 'FTC Engineering Notebook Rubric',               href: '#placeholder' },
      { label: 'Team Meeting Agenda Template',                  href: '#placeholder' },
      { label: 'Gracious Professionalism Guide for Mentors',    href: '#placeholder' },
      { label: 'FTC Judging Interview Preparation Guide',       href: '#placeholder' },
      { label: 'Outreach & Community Impact Documentation',     href: '#placeholder' },
    ],
  },
];

// ── Coming-soon sections ─────────────────────────────────────────────────────
const COMING_SOON = [
  {
    emoji:  '📥',
    label:  'Downloads',
    Icon:   Download,
    color:  'text-emerald-400',
    bg:     'bg-emerald-400/10',
    border: 'border-emerald-400/20',
    desc:   'Printable checklists, wiring diagrams, notebook templates, and quick-reference cards — all in one place.',
  },
  {
    emoji:  '🧰',
    label:  'FTC Toolkit',
    Icon:   Package,
    color:  'text-rose-400',
    bg:     'bg-rose-400/10',
    border: 'border-rose-400/20',
    desc:   'A curated collection of community-built tools, calculators, and utilities to help teams design and plan faster.',
  },
];

// ── Resource link row ────────────────────────────────────────────────────────
function ResourceLink({ label, href }: ResourceLink) {
  return (
    <a
      href={href}
      onClick={(e) => e.preventDefault()}
      title="URL placeholder — will be updated soon"
      className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-sm
                 border border-transparent hover:border-border/30 hover:bg-muted/10
                 transition-all duration-150 cursor-pointer"
    >
      <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors leading-snug">
        {label}
      </span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground/30 group-hover:text-primary/60 transition-colors" aria-hidden />
    </a>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export default function Resources() {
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
              <span className="text-primary">Resources</span>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-5xl">
          <motion.div initial="hidden" animate="show" variants={stagger} className="flex flex-col gap-14">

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

            {/* Hero */}
            <motion.section variants={fadeUp} className="flex flex-col gap-4">
              <p className="font-mono text-xs text-primary tracking-widest uppercase">Learning Hub</p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">FTC Resources</h1>
              <p className="text-base text-foreground/70 leading-relaxed max-w-2xl">
                A curated collection of the best learning materials for FTC teams — official documentation,
                programming references, mechanical build guides, electrical diagrams, CAD libraries, and
                coach tools, all organized in one place.
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" aria-hidden />
                <p className="font-mono text-xs text-muted-foreground/60 tracking-wide">
                  Resource links are placeholders — real URLs will be added before publishing.
                </p>
              </div>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* Main resource sections */}
            {SECTIONS.map((section) => (
              <motion.section key={section.id} variants={fadeUp} className="flex flex-col gap-5">

                {/* Section header */}
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">
                    {section.emoji} {section.label}
                  </p>
                  <p className="text-sm text-foreground/55 max-w-xl">{section.desc}</p>
                </div>

                {/* Card */}
                <CornerCard className="overflow-hidden">
                  {/* Card header strip */}
                  <div className={`flex items-center gap-3 px-5 py-4 border-b border-border/20 ${section.bg}`}>
                    <div className={`h-8 w-8 rounded ${section.bg} border ${section.border} flex items-center justify-center shrink-0`}>
                      <section.Icon className={`h-4 w-4 ${section.color}`} aria-hidden />
                    </div>
                    <div>
                      <p className="font-mono font-bold text-sm tracking-widest uppercase">{section.label}</p>
                      <p className="font-mono text-[10px] text-muted-foreground/50 tracking-wider uppercase mt-0.5">
                        {section.links.length} resources
                      </p>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-col divide-y divide-border/10 px-2 py-1">
                    {section.links.map((link) => (
                      <ResourceLink key={link.label} {...link} />
                    ))}
                  </div>
                </CornerCard>

              </motion.section>
            ))}

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* Coming Soon sections */}
            <motion.section variants={fadeUp} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs text-primary tracking-widest uppercase">🔜 Coming Soon</p>
                <p className="text-sm text-foreground/55 max-w-xl">
                  More resources are on the way. These sections will be unlocked in a future update.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMING_SOON.map((item) => (
                  <CornerCard key={item.label} className="p-6 flex flex-col gap-4 opacity-70">
                    <div className="flex items-center gap-3">
                      <div className={`h-9 w-9 rounded ${item.bg} border ${item.border} flex items-center justify-center`}>
                        <item.Icon className={`h-4 w-4 ${item.color}`} aria-hidden />
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="font-mono font-bold text-sm tracking-widest uppercase">{item.label}</p>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-border/40 text-muted-foreground/60">
                          <Lock className="h-2.5 w-2.5" aria-hidden />
                          Soon
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/55 leading-relaxed">{item.desc}</p>
                    <div className="flex flex-col gap-1.5 mt-1">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-2 rounded-full bg-muted/20 animate-pulse" style={{ width: `${75 - i * 12}%` }} aria-hidden />
                      ))}
                    </div>
                  </CornerCard>
                ))}
              </div>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* CTA */}
            <motion.section
              variants={fadeUp}
              className="border border-primary/20 rounded-sm bg-primary/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <BookOpen className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <div className="flex flex-col gap-1">
                  <p className="font-mono font-bold text-sm tracking-widest uppercase">Learn by doing</p>
                  <p className="text-sm text-foreground/60">
                    Resources are great — but nothing beats hands-on missions. Jump into First Academy to apply what you've found.
                  </p>
                </div>
              </div>
              <Link
                href="/mission-control"
                className="shrink-0 font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Enter Mission Control
              </Link>
            </motion.section>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-8">
          <div className="container mx-auto px-6 flex flex-col items-center gap-2 text-center">
            <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">First Academy</span>
            <p className="font-mono text-xs text-muted-foreground/70 tracking-wide">Interactive FTC Learning Platform</p>
            <p className="font-mono text-xs text-muted-foreground/50 tracking-wide">Created by Karthik Arumugam</p>
            <nav className="flex items-center gap-3 font-mono text-xs text-muted-foreground tracking-widest pt-1" aria-label="Footer navigation">
              <Link href="/contact"   className="hover:text-primary transition-colors">Contact</Link>
              <span className="text-muted-foreground/30" aria-hidden>|</span>
              <Link href="/feedback"  className="hover:text-primary transition-colors">Feedback</Link>
              <span className="text-muted-foreground/30" aria-hidden>|</span>
              <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
            </nav>
          </div>
        </footer>

      </div>
    </PageTransition>
  );
}
