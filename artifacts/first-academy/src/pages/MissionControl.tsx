import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Terminal, Wrench, Zap, Star, Radio,
  Award, RotateCcw, AlertTriangle, X,
  Code2, ChevronRight, CheckCircle, Lock, PlayCircle,
  Trophy, ChevronDown, BookOpen, Braces,
} from 'lucide-react';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import { BadgeCollectionModal } from '@/components/BadgeCollectionModal';
import { missions } from '@/data/missions';
import { useProgress, BADGE_CATALOG, MISSION_BADGES } from '@/context/ProgressContext';

// ── Mission ID sets ────────────────────────────────────────────────────────────

const ROOKIE_IDS = new Set(['MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-044', 'MSN-045']);
const PROGRAMMING_IDS = new Set(['MSN-006', 'MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013', 'MSN-014', 'MSN-015', 'MSN-016', 'MSN-017', 'MSN-018', 'MSN-019', 'MSN-020', 'MSN-021', 'MSN-022', 'MSN-023', 'MSN-056', 'MSN-057', 'MSN-058', 'MSN-059', 'MSN-060', 'MSN-061']);
const MECHANICAL_IDS = new Set(['MSN-024', 'MSN-025', 'MSN-026', 'MSN-027', 'MSN-028', 'MSN-029', 'MSN-030', 'MSN-031', 'MSN-032', 'MSN-062', 'MSN-063', 'MSN-033']);
const ELECTRICAL_IDS_ORDERED = ['MSN-034', 'MSN-035', 'MSN-036', 'MSN-037', 'MSN-038', 'MSN-039', 'MSN-040', 'MSN-041', 'MSN-042', 'MSN-064', 'MSN-065', 'MSN-043'];
const ELECTRICAL_IDS = new Set(ELECTRICAL_IDS_ORDERED);
const CAD_IDS_ORDERED = ['MSN-046', 'MSN-047', 'MSN-048', 'MSN-049', 'MSN-050', 'MSN-051', 'MSN-052', 'MSN-053', 'MSN-054', 'MSN-055'];
const CAD_IDS = new Set(CAD_IDS_ORDERED);

// ── Animation variants ─────────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const XP_PER_LEVEL = 500;

// ── Compact academy row (summary panel) ───────────────────────────────────────

interface AcademyRowProps {
  icon:      React.ReactNode;
  label:     string;
  accentCls: string;
  barCls:    string;
  completed: number;
  total:     number;
  allDone:   boolean;
  unlocked:  boolean;
  href:      string;
  onNav:     (href: string) => void;
  isLast:    boolean;
}

function AcademyRow({
  icon, label, accentCls, barCls,
  completed, total, allDone, unlocked,
  href, onNav, isLast,
}: AcademyRowProps) {
  const pct    = total > 0 ? Math.round((completed / total) * 100) : 0;
  const status = allDone ? 'done' : !unlocked ? 'locked' : 'active';

  return (
    <button
      onClick={() => onNav(href)}
      aria-label={`${label}: ${completed} of ${total}${status === 'locked' ? ' — locked' : ''}`}
      className={[
        'group w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/50',
        !isLast && 'border-b border-border/20',
        status === 'done'   && 'hover:bg-emerald-400/5',
        status === 'active' && 'hover:bg-primary/[0.05] cursor-pointer',
        status === 'locked' && 'opacity-50 hover:bg-border/[0.03] cursor-default',
      ].filter(Boolean).join(' ')}
    >
      <span className="shrink-0 opacity-80">{icon}</span>
      <span className={`font-mono text-base font-bold uppercase tracking-wider flex-1 min-w-0 truncate ${
        status === 'done'   ? 'text-emerald-300/80' :
        status === 'active' ? accentCls :
                              'text-muted-foreground/50'
      }`}>
        {label}
      </span>

      {/* Mini progress bar */}
      <div
        className="hidden sm:block w-28 h-1.5 rounded-full bg-border/20 overflow-hidden shrink-0"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={`h-full rounded-full ${status === 'done' ? 'bg-emerald-400/70' : barCls}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
        />
      </div>

      <span className="font-mono text-xs text-muted-foreground/50 tabular-nums shrink-0 w-12 text-right">
        {completed}<span className="text-muted-foreground/25">/{total}</span>
      </span>
      <span className="hidden md:block font-mono text-[11px] text-muted-foreground/35 tabular-nums shrink-0 w-9 text-right">
        {pct}%
      </span>

      <span className="shrink-0 ml-1">
        {status === 'done'   && <CheckCircle  className="h-4 w-4 text-emerald-400/60 group-hover:text-emerald-400/90 transition-colors" aria-hidden />}
        {status === 'active' && <ChevronRight className="h-4 w-4 text-primary/40 group-hover:text-primary/80 group-hover:translate-x-0.5 transition-all" aria-hidden />}
        {status === 'locked' && <Lock         className="h-3.5 w-3.5 text-muted-foreground/25" aria-hidden />}
      </span>
    </button>
  );
}

// ── Collapsible detail section ────────────────────────────────────────────────

interface DetailSectionProps {
  id:          string;
  isOpen:      boolean;
  onToggle:    (id: string) => void;
  allDone:     boolean;
  unlocked:    boolean;
  // header
  badgeLabel:  string;
  badgeCls:    string;           // border + text colour classes for the badge pill
  titleIcon:   React.ReactNode;
  title:       string;
  completed:   number;
  total:       string;           // "X missions" or "X lessons"
  // body
  description: string;
  children:    React.ReactNode; // lesson list
  // footer
  onAction:    () => void;
  actionLabel: string;
  actionCls:   string;          // className for the action Button
}

function DetailSection({
  id, isOpen, onToggle,
  allDone, unlocked,
  badgeLabel, badgeCls, titleIcon, title, completed, total,
  description, children,
  onAction, actionLabel, actionCls,
}: DetailSectionProps) {
  return (
    <CornerCard className={
      allDone   ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' :
      !unlocked ? 'opacity-60' :
                  ''
    }>
      {allDone && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />}

      {/* Clickable header row */}
      <button
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        className="group relative z-10 w-full flex items-center gap-3 px-4 sm:px-6 py-4 text-left hover:bg-white/[0.02] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/40"
      >
        {/* Academy badge */}
        <span className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest shrink-0 ${badgeCls}`}>
          {badgeLabel}
        </span>

        {/* Title */}
        <span className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="shrink-0">{titleIcon}</span>
          <span className="font-mono text-base font-bold uppercase tracking-wider truncate">{title}</span>
        </span>

        {/* Completion status */}
        <span className={`hidden sm:inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest shrink-0 ${
          allDone   ? 'text-emerald-400' :
          !unlocked ? 'text-muted-foreground/30' :
                      'text-primary/70'
        }`}>
          {allDone   ? <><CheckCircle className="h-3 w-3" aria-hidden /> Completed</> :
           !unlocked ? <><Lock        className="h-3 w-3" aria-hidden /> Locked</>    :
                       <><PlayCircle  className="h-3 w-3" aria-hidden /> {completed}/{total}</>}
        </span>

        {/* Chevron */}
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground/40 group-hover:text-muted-foreground/70 transition-all duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      {/* Collapsible body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="relative z-10 px-4 sm:px-6 pb-5 pt-1 flex flex-col gap-4 border-t border-border/20">

              {/* Description */}
              <p className="text-base text-muted-foreground leading-relaxed">
                {description}
              </p>

              {/* Lesson list */}
              <div className="flex flex-col gap-1.5 pl-1">
                {children}
              </div>

              {/* Action button */}
              <div className="flex justify-end pt-1">
                <Button
                  size="sm"
                  className={actionCls}
                  onClick={onAction}
                >
                  {actionLabel}
                  <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                </Button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </CornerCard>
  );
}

// ── Lesson list row ───────────────────────────────────────────────────────────

function LessonRow({
  prefix, title, status, accentColour,
}: {
  prefix:       string;
  title:        string;
  status:       'completed' | 'available' | 'in-progress' | 'locked';
  accentColour: string;  // Tailwind text-* class
}) {
  const isComplete   = status === 'completed';
  const isUnlocked   = status !== 'locked';
  const isActive     = status === 'in-progress' || status === 'available';

  return (
    <div className="flex items-center gap-2">
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
        isComplete ? 'bg-emerald-400' :
        isActive   ? `${accentColour.replace('text-', 'bg-')} animate-pulse` :
                     'bg-border/40'
      }`} aria-hidden />
      <span className={`font-mono text-sm ${
        isComplete ? 'text-emerald-400/70' :
        isActive   ? accentColour :
                     'text-muted-foreground'
      }`}>
        {prefix} — {title}
      </span>
      <span className="ml-auto shrink-0">
        {isComplete && <CheckCircle className="h-3 w-3 text-emerald-400/50" aria-hidden />}
        {status === 'locked' && <Lock className="h-3 w-3 text-muted-foreground/20" aria-hidden />}
      </span>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function MissionControl() {
  const [, navigate] = useLocation();
  const {
    xp, completedMissions, badges, currentObjective,
    getMissionStatus, resetProgress, storageError, dismissStorageError, hydrated,
  } = useProgress();

  const [confirmReset,        setConfirmReset]        = useState(false);
  const [showBadgeCollection, setShowBadgeCollection] = useState(false);
  const [openSections,        setOpenSections]        = useState<Record<string, boolean>>({
    rookie: true, programming: true, mechanical: true, electrical: true, cad: true,
  });

  // ── Badge helpers ────────────────────────────────────────────────────────────

  const recentBadges = [...badges]
    .sort((a, b) => (b.earnedAt ?? 0) - (a.earnedAt ?? 0))
    .slice(0, 4);

  const BADGE_MISSION_ORDER = [
    'MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-044', 'MSN-045', 'MSN-006',
    'MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013', 'MSN-014', 'MSN-015', 'MSN-016', 'MSN-017', 'MSN-018', 'MSN-019', 'MSN-020', 'MSN-021', 'MSN-022', 'MSN-023', 'MSN-056', 'MSN-057', 'MSN-058', 'MSN-059', 'MSN-060', 'MSN-061',
    'MSN-024', 'MSN-025', 'MSN-026', 'MSN-027', 'MSN-028', 'MSN-029', 'MSN-030', 'MSN-031', 'MSN-032', 'MSN-033',
    'MSN-034', 'MSN-035', 'MSN-036', 'MSN-037', 'MSN-038', 'MSN-039', 'MSN-040', 'MSN-041', 'MSN-042', 'MSN-064', 'MSN-065', 'MSN-043',
    'MSN-046', 'MSN-047', 'MSN-048', 'MSN-049', 'MSN-050', 'MSN-051', 'MSN-052', 'MSN-053', 'MSN-054', 'MSN-055',
  ];
  const earnedBadgeIds    = new Set(badges.map(b => b.id));
  const nextBadgeMissionId = BADGE_MISSION_ORDER.find(mId => {
    const badgeIds = MISSION_BADGES[mId] ?? [];
    return badgeIds.some(bid => !earnedBadgeIds.has(bid));
  });
  const nextBadgeId      = nextBadgeMissionId ? (MISSION_BADGES[nextBadgeMissionId] ?? []).find(bid => !earnedBadgeIds.has(bid)) : undefined;
  const nextBadgeCatalog = nextBadgeId ? BADGE_CATALOG[nextBadgeId] : undefined;
  const nextBadgeMission = nextBadgeMissionId ? missions.find(m => m.id === nextBadgeMissionId) : undefined;
  const nextBadgeStatus  = nextBadgeMissionId ? getMissionStatus(nextBadgeMissionId) : 'locked';

  // ── Rookie Academy ───────────────────────────────────────────────────────────
  const rookieMissions  = missions.filter(m => ROOKIE_IDS.has(m.id));
  const rookieCompleted = rookieMissions.filter(m => completedMissions.includes(m.id)).length;
  const rookieTotal     = rookieMissions.length;
  const rookieUnlocked  = rookieMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const rookieAllDone   = rookieCompleted === rookieTotal;

  // ── Programming Academy ──────────────────────────────────────────────────────
  const programmingMissions = missions.filter(m => PROGRAMMING_IDS.has(m.id));
  const progLessons         = programmingMissions.filter(m => m.id !== 'MSN-006');
  const advancedProgLessons = progLessons.filter(m => m.id === 'MSN-056' || m.id === 'MSN-057' || m.id === 'MSN-058' || m.id === 'MSN-059' || m.id === 'MSN-060' || m.id === 'MSN-061');
  const progCompleted = progLessons.filter(m => completedMissions.includes(m.id)).length;
  const progTotal     = progLessons.length;
  const progUnlocked  = programmingMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const progAllDone   = progCompleted === progTotal;

  // ── Mechanical Academy ───────────────────────────────────────────────────────
  const mechanicalMissions = missions.filter(m => MECHANICAL_IDS.has(m.id));
  const mechCompleted = mechanicalMissions.filter(m => completedMissions.includes(m.id)).length;
  const mechTotal     = mechanicalMissions.length;
  const mechUnlocked  = mechanicalMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const mechAllDone   = mechCompleted === mechTotal;

  // ── Electrical Academy ───────────────────────────────────────────────────────
  const electricalMissions = ELECTRICAL_IDS_ORDERED
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;
  const elecCompleted = electricalMissions.filter(m => completedMissions.includes(m.id)).length;
  const elecTotal     = electricalMissions.length;
  const elecUnlocked  = electricalMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const elecAllDone   = elecCompleted === elecTotal;

  // ── CAD Academy ──────────────────────────────────────────────────────────────
  const cadMissions  = CAD_IDS_ORDERED
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;
  const cadCompleted = cadMissions.filter(m => completedMissions.includes(m.id)).length;
  const cadTotal     = cadMissions.length;
  const cadUnlocked  = cadMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const cadAllDone   = cadCompleted === cadTotal;

  // ── XP / Level (logic preserved, not rendered) ───────────────────────────────
  const level       = 1 + Math.floor(xp / XP_PER_LEVEL);
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const xpPercent   = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);

  // ── Overall progress — scoped to missions tracked in academy ID sets ─────────
  // missions.ts may contain missions (e.g. standalone challenges) that aren't
  // part of any academy track. Computing from the union of academy IDs keeps
  // the overall % consistent with per-academy completion totals.
  // MSN-006 is the Programming hub page, not a lesson — exclude it from the
  // overall count to match how Programming Academy computes its own total.
  const PROG_LESSON_IDS  = new Set([...PROGRAMMING_IDS].filter(id => id !== 'MSN-006'));
  const ALL_TRACKED_IDS  = new Set([...ROOKIE_IDS, ...PROG_LESSON_IDS, ...MECHANICAL_IDS, ...ELECTRICAL_IDS, ...CAD_IDS]);
  const overallTotal     = missions.filter(m => ALL_TRACKED_IDS.has(m.id)).length;
  const overallCompleted = completedMissions.filter(id => ALL_TRACKED_IDS.has(id)).length;
  const overallPct       = overallTotal > 0 ? Math.round((overallCompleted / overallTotal) * 100) : 0;

  const continueHref =
    !rookieAllDone && rookieUnlocked ? '/rookie-academy'       :
    !progAllDone   && progUnlocked   ? '/programming-academy'  :
    !mechAllDone   && mechUnlocked   ? '/mechanical-academy'   :
    !elecAllDone   && elecUnlocked   ? '/electrical-academy'   :
    !cadAllDone    && cadUnlocked    ? '/cad-academy'           :
    '/rookie-academy';


  function toggleSection(id: string) {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function handleReset() {
    resetProgress();
    setConfirmReset(false);
  }

  // ── Shared button class builders ─────────────────────────────────────────────
  function doneBtn()    { return 'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10 border bg-transparent'; }
  function lockedBtn()  { return 'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm border border-border/30 text-muted-foreground/50 hover:border-primary/40 hover:text-primary/70 hover:bg-primary/5 bg-transparent'; }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">

        {/* ── Navbar ──────────────────────────────────────────────────────── */}
        <nav
          className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
          aria-label="Student Dashboard navigation"
        >
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="font-mono font-bold text-xl tracking-widest uppercase group-hover:text-primary transition-colors">
                First Academy
              </span>
            </Link>
            <div className="flex items-center gap-6">
              <nav className="hidden sm:flex items-center gap-5 font-mono text-sm uppercase tracking-widest text-muted-foreground" aria-label="Site navigation">
                <a href="https://www.youtube.com/watch?v=rKCTFYyErGM&feature=youtu.be" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Watch Demo</a>
                <Link href="/about"     className="hover:text-primary transition-colors">About</Link>
                <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
                <Link href="/contact"   className="hover:text-primary transition-colors">Contact</Link>
                <Link href="/feedback"  className="hover:text-primary transition-colors">Feedback</Link>
              </nav>
              <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground uppercase tracking-wider" aria-hidden="true">
                <Radio className="h-3 w-3 text-primary animate-pulse" />
                <span className="text-primary">Student Dashboard</span>
              </div>
            </div>
          </div>
        </nav>

        {/* ── Storage error banner ─────────────────────────────────────────── */}
        {storageError && (
          <div role="alert" className="border-b border-amber-400/20 bg-amber-400/5 px-6 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-amber-400/80">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-mono text-sm uppercase tracking-wider">
                Progress data was corrupted and has been reset. Your previous progress could not be recovered.
              </p>
            </div>
            <button onClick={dismissStorageError} aria-label="Dismiss warning" className="text-amber-400/60 hover:text-amber-400 transition-colors shrink-0">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <main className="container mx-auto px-4 sm:px-6 py-10 md:py-14 max-w-5xl">
          <motion.div initial="hidden" animate="show" variants={staggerContainer} className="flex flex-col gap-6">

            {/* ── Page header ───────────────────────────────────────────────── */}
            <motion.div variants={fadeUp}>
              <SectionDivider label="Student Dashboard" />
            </motion.div>

            {/* ═══════════════════════════════════════════════════════════════ */}
            {/*   SUMMARY DASHBOARD                                            */}
            {/* ═══════════════════════════════════════════════════════════════ */}

            {/* ── Overall Progress — hero card ───────────────────────────────── */}
            <motion.div variants={fadeUp}>
              <CornerCard className="!border-primary/25 !bg-primary/[0.04]">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden />
                <div className="relative z-10 p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden />
                      <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest">Overall Progress</span>
                    </div>
                    {hydrated && (
                      <span className="font-mono text-[11px] text-muted-foreground/40 tabular-nums">
                        {overallCompleted} of {overallTotal} missions
                      </span>
                    )}
                  </div>

                  {!hydrated ? (
                    <div className="h-3 w-full rounded-full bg-primary/10 border border-primary/20 animate-pulse mb-5" aria-hidden />
                  ) : (
                    <div
                      className="h-3 w-full rounded-full bg-primary/10 border border-primary/20 overflow-hidden mb-5"
                      role="progressbar"
                      aria-valuenow={overallPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Overall progress: ${overallPct}%`}
                    >
                      <motion.div
                        className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(0,255,255,0.45)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${overallPct}%` }}
                        transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4">
                      {!hydrated ? (
                        <div className="h-4 w-24 rounded bg-primary/10 animate-pulse" aria-hidden />
                      ) : (
                        <>
                          <span className="font-mono text-base font-bold text-primary tabular-nums">
                            {overallCompleted}
                            <span className="font-normal text-muted-foreground/40 text-sm"> / {overallTotal}</span>
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-wider">
                            {overallPct}% complete
                          </span>
                        </>
                      )}
                    </div>
                    <Button
                      size="default"
                      className="font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground font-bold shadow-[0_0_22px_rgba(0,255,255,0.28)] hover:brightness-110 hover:shadow-[0_0_30px_rgba(0,255,255,0.40)] transition-all"
                      onClick={() => navigate(continueHref)}
                    >
                      Continue Learning
                      <ChevronRight className="h-4 w-4 ml-1.5" aria-hidden />
                    </Button>
                  </div>
                </div>
              </CornerCard>
            </motion.div>

            {/* ── Two-column: Academy summary (left) + Achievements (right) ── */}
            <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-[1fr_276px] gap-4 items-start">

              {/* Academy list */}
              <CornerCard className="overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border/25 bg-muted/[0.04]">
                  <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest">Academies</span>
                  <span className="h-px flex-1 bg-border/20" aria-hidden />
                  <div className="hidden md:flex items-center gap-3 font-mono text-[10px] text-muted-foreground/25 uppercase tracking-widest">
                    <span className="w-28 text-right">Progress</span>
                    <span className="w-12 text-right">Done</span>
                    <span className="w-9 text-right">%</span>
                    <span className="w-5" aria-hidden />
                  </div>
                </div>
                <div role="list" aria-label="Academy list">
                  <AcademyRow icon={<Star   className="h-4 w-4 text-amber-400"  aria-hidden />} label="Rookie"      accentCls="text-amber-300"  barCls="bg-amber-400"  completed={rookieCompleted} total={rookieTotal} allDone={rookieAllDone} unlocked={rookieUnlocked} href="/rookie-academy"       onNav={navigate} isLast={false} />
                  <AcademyRow icon={<Code2  className="h-4 w-4 text-primary"    aria-hidden />} label="Programming" accentCls="text-primary"     barCls="bg-primary"    completed={progCompleted}   total={progTotal}   allDone={progAllDone}   unlocked={progUnlocked}   href="/programming-academy"  onNav={navigate} isLast={false} />
                  <AcademyRow icon={<Wrench className="h-4 w-4 text-orange-400" aria-hidden />} label="Mechanical"  accentCls="text-orange-300" barCls="bg-orange-400" completed={mechCompleted}   total={mechTotal}   allDone={mechAllDone}   unlocked={mechUnlocked}   href="/mechanical-academy"   onNav={navigate} isLast={false} />
                  <AcademyRow icon={<Zap    className="h-4 w-4 text-yellow-400" aria-hidden />} label="Electrical"  accentCls="text-yellow-300" barCls="bg-yellow-400" completed={elecCompleted}   total={elecTotal}   allDone={elecAllDone}   unlocked={elecUnlocked}   href="/electrical-academy"   onNav={navigate} isLast={false} />
                  <AcademyRow icon={<Code2  className="h-4 w-4 text-sky-400"    aria-hidden />} label="CAD"         accentCls="text-sky-300"    barCls="bg-sky-400"    completed={cadCompleted}    total={cadTotal}    allDone={cadAllDone}    unlocked={cadUnlocked}    href="/cad-academy"          onNav={navigate} isLast={true}  />
                </div>
              </CornerCard>

              {/* Achievements panel */}
              <CornerCard className="overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/25 bg-muted/[0.04]">
                  <Award className="h-3.5 w-3.5 text-amber-400" aria-hidden />
                  <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest flex-1">Achievements</span>
                  <span className="font-mono text-[11px] text-muted-foreground/35 tabular-nums">
                    {badges.length}<span className="text-muted-foreground/20">/{Object.keys(BADGE_CATALOG).length}</span>
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-5">
                  {/* Latest Badge */}
                  <div>
                    <p className="font-mono text-[10px] text-muted-foreground/35 uppercase tracking-widest mb-2.5">Latest Badge</p>
                    {!hydrated ? (
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-sm bg-amber-400/10 animate-pulse" aria-hidden />
                        <div className="flex flex-col gap-1.5">
                          <div className="h-3 w-24 rounded bg-muted/20 animate-pulse" aria-hidden />
                          <div className="h-2.5 w-16 rounded bg-muted/15 animate-pulse" aria-hidden />
                        </div>
                      </div>
                    ) : recentBadges[0] ? (
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-sm border border-amber-400/25 bg-amber-400/[0.07] flex items-center justify-center shrink-0">
                          <span className="text-xl leading-none" aria-hidden>{recentBadges[0].icon}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-semibold text-amber-400/90 uppercase tracking-wider truncate">{recentBadges[0].label}</p>
                          <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mt-0.5">Latest Earned</p>
                        </div>
                      </div>
                    ) : (
                      <p className="font-mono text-[11px] text-muted-foreground/30 uppercase tracking-wider">No badges yet</p>
                    )}
                  </div>

                  <div className="h-px bg-border/20" aria-hidden />

                  {/* Next Badge */}
                  <div>
                    <p className="font-mono text-[10px] text-muted-foreground/35 uppercase tracking-widest mb-2.5">Next Badge</p>
                    {!hydrated ? (
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-sm bg-primary/10 animate-pulse" aria-hidden />
                        <div className="flex flex-col gap-1.5">
                          <div className="h-3 w-20 rounded bg-muted/20 animate-pulse" aria-hidden />
                          <div className="h-2.5 w-28 rounded bg-muted/15 animate-pulse" aria-hidden />
                        </div>
                      </div>
                    ) : nextBadgeCatalog && nextBadgeMission ? (
                      <div className="flex items-start gap-3">
                        <div className="relative h-9 w-9 rounded-sm border border-primary/20 bg-primary/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                          <span className={`text-xl leading-none ${nextBadgeStatus === 'locked' ? 'opacity-25' : ''}`} aria-hidden>{nextBadgeCatalog.icon}</span>
                          {nextBadgeStatus === 'locked' && <Lock className="absolute h-3 w-3 text-muted-foreground/40" aria-hidden />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-xs font-semibold text-foreground/70 uppercase tracking-wider truncate">{nextBadgeCatalog.label}</p>
                          <p className="font-mono text-[10px] text-muted-foreground/35 truncate mt-0.5">{nextBadgeMission.title}</p>
                          <span className={`inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-widest rounded-sm border px-1.5 py-0.5 mt-1.5 ${
                            nextBadgeStatus === 'in-progress' ? 'text-primary/80 border-primary/30 bg-primary/10' :
                            nextBadgeStatus === 'available'   ? 'text-emerald-400/70 border-emerald-400/25 bg-emerald-400/5' :
                                                                'text-muted-foreground/30 border-border/20'
                          }`}>
                            {nextBadgeStatus === 'in-progress' ? <PlayCircle  className="h-2 w-2" aria-hidden /> :
                             nextBadgeStatus === 'available'   ? <CheckCircle className="h-2 w-2" aria-hidden /> :
                                                                 <Lock        className="h-2 w-2" aria-hidden />}
                            {nextBadgeStatus === 'in-progress' ? 'Active' : nextBadgeStatus === 'available' ? 'Ready' : 'Locked'}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-amber-400/40 shrink-0" aria-hidden />
                        <p className="font-mono text-[11px] text-amber-400/50 uppercase tracking-wider">All badges earned!</p>
                      </div>
                    )}
                  </div>

                  <div className="h-px bg-border/20" aria-hidden />

                  <button
                    onClick={() => setShowBadgeCollection(true)}
                    className="w-full flex items-center justify-center gap-1.5 font-mono text-[11px] text-amber-400/45 uppercase tracking-widest hover:text-amber-400/80 transition-colors py-0.5"
                    aria-label="View all badges"
                  >
                    View All Badges
                    <ChevronRight className="h-3 w-3" aria-hidden />
                  </button>
                </div>
              </CornerCard>

            </motion.div>

            {/* ═══════════════════════════════════════════════════════════════ */}
            {/*   DETAILED ACADEMY SECTIONS                                    */}
            {/* ═══════════════════════════════════════════════════════════════ */}

            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-sm text-muted-foreground uppercase tracking-[0.2em]">Academy Details</span>
                <span className="h-px flex-1 bg-border/40" />
                <span className="font-mono text-[11px] text-muted-foreground/35 uppercase tracking-wider">
                  {completedMissions.length}/{missions.length} missions complete
                </span>
              </div>

              <div className="flex flex-col gap-3" role="list" aria-label="Detailed academy list">

                {/* ── Rookie Academy ──────────────────────────────────────── */}
                <DetailSection
                  id="rookie"
                  isOpen={!!openSections['rookie']}
                  onToggle={toggleSection}
                  allDone={rookieAllDone}
                  unlocked={rookieUnlocked}
                  badgeLabel="Rookie"
                  badgeCls="border-amber-400/30 bg-amber-400/10 text-amber-400"
                  titleIcon={<Star className="h-4 w-4 text-amber-400" aria-hidden />}
                  title="Rookie Academy"
                  completed={rookieCompleted}
                  total={`${rookieTotal} missions`}
                  description={`Start here. Learn your robot's hardware, power systems, and how to drive in competition. Complete all ${rookieTotal} missions to unlock the full academy.`}
                  onAction={() => navigate('/rookie-academy')}
                  actionLabel={rookieAllDone ? 'Review' : rookieCompleted > 0 ? 'Continue' : 'Enter Academy'}
                  actionCls={rookieAllDone
                    ? doneBtn()
                    : 'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm bg-amber-500 text-black font-bold hover:brightness-110 hover:shadow-[0_0_18px_rgba(251,191,36,0.35)]'}
                >
                  <button
                    type="button"
                    onClick={() => navigate('/know-your-ftc-robot')}
                    className="group flex w-full items-center gap-2 rounded-sm border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-left hover:border-amber-400/40 hover:bg-amber-400/10 transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden />
                    <span className="font-mono text-sm text-amber-300">
                      Intro — Know Your FTC Robot
                    </span>
                    <span className="ml-auto font-mono text-[9px] text-muted-foreground/50 uppercase tracking-wider">
                      Reference
                    </span>
                    <ChevronRight className="h-3 w-3 text-amber-400/50 group-hover:translate-x-0.5 transition-transform" aria-hidden />
                  </button>
                  {rookieMissions.map((rm, i) => (
                    <LessonRow
                      key={rm.id}
                      prefix={`R${i + 1}`}
                      title={rm.title}
                      status={getMissionStatus(rm.id) as any}
                      accentColour="text-amber-400"
                    />
                  ))}
                </DetailSection>

                {/* ── Programming Academy ─────────────────────────────────── */}
                <DetailSection
                  id="programming"
                  isOpen={!!openSections['programming']}
                  onToggle={toggleSection}
                  allDone={progAllDone}
                  unlocked={progUnlocked}
                  badgeLabel="Programming"
                  badgeCls="border-primary/30 bg-primary/10 text-primary"
                  titleIcon={<Code2 className="h-4 w-4 text-primary" aria-hidden />}
                  title="Programming Academy"
                  completed={progCompleted}
                  total={`${progTotal} lessons`}
                  description={`Learn to think like a programmer and write real FTC Java code. Contains ${progTotal} lessons — complete them in order.`}
                  onAction={() => navigate('/programming-academy')}
                  actionLabel={progAllDone ? 'Review' : !progUnlocked ? 'Preview' : progCompleted > 0 ? 'Continue' : 'Enter Academy'}
                  actionCls={
                    progAllDone   ? doneBtn() :
                    !progUnlocked ? lockedBtn() :
                    'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)]'
                  }
                >
                  <button
                    type="button"
                    onClick={() => navigate('/programming-practice')}
                    className="group flex w-full items-center gap-2 rounded-sm border border-primary/20 bg-primary/5 px-3 py-2 text-left hover:border-primary/40 hover:bg-primary/10 transition-colors"
                  >
                    <Braces className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                    <span className="font-mono text-sm text-primary">
                      Programming Practice
                    </span>
                    <span className="ml-auto font-mono text-[9px] text-muted-foreground/50 uppercase tracking-wider">
                      Optional
                    </span>
                    <ChevronRight className="h-3 w-3 text-primary/50 group-hover:translate-x-0.5 transition-transform" aria-hidden />
                  </button>
                  {/* Core Programming label */}
                  <div className="flex items-center gap-2 pb-0.5">
                    <span className="font-mono text-sm font-bold text-foreground uppercase tracking-wider whitespace-nowrap">Core Programming</span>
                    <span className="h-px flex-1 bg-border/30" aria-hidden />
                  </div>
                  {/* Core: P1–P16 */}
                  {progLessons.filter(pm => pm.id !== 'MSN-023' && pm.id !== 'MSN-056' && pm.id !== 'MSN-057' && pm.id !== 'MSN-058' && pm.id !== 'MSN-059' && pm.id !== 'MSN-060' && pm.id !== 'MSN-061').map((pm, i) => (
                    <LessonRow
                      key={pm.id}
                      prefix={`P${i + 1}`}
                      title={pm.title}
                      status={getMissionStatus(pm.id) as any}
                      accentColour="text-primary"
                    />
                  ))}
                  {/* Final Challenge */}
                  {progLessons.filter(pm => pm.id === 'MSN-023').map(pm => (
                    <LessonRow
                      key={pm.id}
                      prefix="Final"
                      title={pm.title}
                      status={getMissionStatus(pm.id) as any}
                      accentColour="text-primary"
                    />
                  ))}
                  {/* Advanced Programming label */}
                  {advancedProgLessons.length > 0 && (
                    <div className="flex items-center gap-2 pt-2 pb-0.5">
                      <span className="font-mono text-sm font-bold text-foreground uppercase tracking-wider whitespace-nowrap">Advanced Programming</span>
                      <span className="h-px flex-1 bg-border/30" aria-hidden />
                    </div>
                  )}
                  {/* Advanced: P17+ */}
                  {advancedProgLessons.map((pm, i) => (
                    <LessonRow
                      key={pm.id}
                      prefix={`A${i + 1}`}
                      title={pm.title}
                      status={getMissionStatus(pm.id) as any}
                      accentColour="text-primary"
                    />
                  ))}
                </DetailSection>

                {/* ── Mechanical Academy ──────────────────────────────────── */}
                <DetailSection
                  id="mechanical"
                  isOpen={!!openSections['mechanical']}
                  onToggle={toggleSection}
                  allDone={mechAllDone}
                  unlocked={mechUnlocked}
                  badgeLabel="Mechanical"
                  badgeCls="border-orange-400/30 bg-orange-400/10 text-orange-400"
                  titleIcon={<Wrench className="h-4 w-4 text-orange-400" aria-hidden />}
                  title="Mechanical Academy"
                  completed={mechCompleted}
                  total={`${mechTotal} lessons`}
                  description={`Design, build, and iterate on robot mechanisms. Master chassis geometry, structural rigidity, and drivetrain design. Contains ${mechTotal} lessons — complete them in order.`}
                  onAction={() => navigate('/mechanical-academy')}
                  actionLabel={mechAllDone ? 'Review' : !mechUnlocked ? 'Preview' : mechCompleted > 0 ? 'Continue' : 'Enter Academy'}
                  actionCls={
                    mechAllDone   ? doneBtn() :
                    !mechUnlocked ? lockedBtn() :
                    'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm bg-orange-500 text-white hover:brightness-110 hover:shadow-[0_0_18px_rgba(251,146,60,0.35)]'
                  }
                >
                  {mechanicalMissions.map((mm, i) => (
                    <LessonRow
                      key={mm.id}
                      prefix={`M${i + 1}`}
                      title={mm.title}
                      status={getMissionStatus(mm.id) as any}
                      accentColour="text-orange-400"
                    />
                  ))}
                </DetailSection>

                {/* ── Electrical Academy ──────────────────────────────────── */}
                <DetailSection
                  id="electrical"
                  isOpen={!!openSections['electrical']}
                  onToggle={toggleSection}
                  allDone={elecAllDone}
                  unlocked={elecUnlocked}
                  badgeLabel="Electrical"
                  badgeCls="border-yellow-400/30 bg-yellow-400/10 text-yellow-400"
                  titleIcon={<Zap className="h-4 w-4 text-yellow-400" aria-hidden />}
                  title="Electrical Academy"
                  completed={elecCompleted}
                  total={`${elecTotal} lessons`}
                  description={`Wire sensors, motors, and servos correctly. Understand power distribution, REV hardware configuration, and electrical safety practices. Contains ${elecTotal} lessons — complete them in order.`}
                  onAction={() => navigate('/electrical-academy')}
                  actionLabel={elecAllDone ? 'Review' : !elecUnlocked ? 'Preview' : elecCompleted > 0 ? 'Continue' : 'Enter Academy'}
                  actionCls={
                    elecAllDone   ? doneBtn() :
                    !elecUnlocked ? lockedBtn() :
                    'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm bg-yellow-500 text-black font-bold hover:brightness-110 hover:shadow-[0_0_18px_rgba(250,204,21,0.35)]'
                  }
                >
                  {electricalMissions.map((em, i) => (
                    <LessonRow
                      key={em.id}
                      prefix={`E${i + 1}`}
                      title={em.title}
                      status={getMissionStatus(em.id) as any}
                      accentColour="text-yellow-400"
                    />
                  ))}
                </DetailSection>

                {/* ── CAD Academy ─────────────────────────────────────────── */}
                <DetailSection
                  id="cad"
                  isOpen={!!openSections['cad']}
                  onToggle={toggleSection}
                  allDone={cadAllDone}
                  unlocked={cadUnlocked}
                  badgeLabel="CAD"
                  badgeCls="border-sky-400/30 bg-sky-400/10 text-sky-400"
                  titleIcon={<Code2 className="h-4 w-4 text-sky-400" aria-hidden />}
                  title="CAD Academy"
                  completed={cadCompleted}
                  total={`${cadTotal} lessons`}
                  description={`Design your FTC robot in software before cutting a single piece of metal. Master engineering design thinking, trade-off analysis, and the iterative design process used by championship teams. Contains ${cadTotal} lessons — complete them in order.`}
                  onAction={() => navigate('/cad-academy')}
                  actionLabel={cadAllDone ? 'Review' : !cadUnlocked ? 'Preview' : cadCompleted > 0 ? 'Continue' : 'Enter Academy'}
                  actionCls={
                    cadAllDone   ? doneBtn() :
                    !cadUnlocked ? lockedBtn() :
                    'h-9 px-5 font-mono uppercase tracking-widest text-sm rounded-sm bg-sky-500 text-white hover:brightness-110 hover:shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                  }
                >
                  {cadMissions.map((cm, i) => (
                    <LessonRow
                      key={cm.id}
                      prefix={`C${i + 1}`}
                      title={cm.title}
                      status={getMissionStatus(cm.id) as any}
                      accentColour="text-sky-400"
                    />
                  ))}
                </DetailSection>

              </div>
            </motion.div>

            {/* ── System status + Reset ──────────────────────────────────────── */}
            <motion.div variants={fadeUp} className="flex flex-col items-center gap-4 pt-2">
              <div className="flex items-center justify-center gap-3 font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span>All Systems Nominal</span>
                <span>—</span>
                <span>FTC Season Active</span>
              </div>

              {!confirmReset ? (
                <Button
                  variant="ghost" size="sm"
                  onClick={() => setConfirmReset(true)}
                  className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground/25 hover:text-rose-400/60 hover:bg-rose-400/5 gap-1.5"
                  aria-label="Reset all progress"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset Progress
                </Button>
              ) : (
                <div className="flex items-center gap-3" role="group" aria-label="Confirm reset">
                  <span className="font-mono text-[11px] text-rose-400/70 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    This will erase all progress.
                  </span>
                  <Button
                    variant="ghost" size="sm"
                    onClick={handleReset}
                    className="font-mono text-[11px] uppercase tracking-widest text-rose-400/70 hover:text-rose-400 hover:bg-rose-400/10 border border-rose-400/20 hover:border-rose-400/40"
                  >
                    Confirm Reset
                  </Button>
                  <Button
                    variant="ghost" size="sm"
                    onClick={() => setConfirmReset(false)}
                    className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground/40 hover:text-muted-foreground"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </motion.div>

          </motion.div>
        </main>

        {/* ── Badge collection modal ──────────────────────────────────────────── */}
        <BadgeCollectionModal
          open={showBadgeCollection}
          onClose={() => setShowBadgeCollection(false)}
        />

      </div>
    </PageTransition>
  );
}
