import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Terminal, Wrench, Zap, Star, Radio,
  Award, RotateCcw, AlertTriangle, X,
  Code2, ChevronRight, CheckCircle, Lock, PlayCircle,
  Trophy,
} from 'lucide-react';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import { BadgeCollectionModal } from '@/components/BadgeCollectionModal';
import { missions } from '@/data/missions';
import { useProgress, BADGE_CATALOG, MISSION_BADGES } from '@/context/ProgressContext';

// ── Mission ID sets ────────────────────────────────────────────────────────────

const ROOKIE_IDS = new Set(['MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-044', 'MSN-045']);
const PROGRAMMING_IDS = new Set(['MSN-006', 'MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013', 'MSN-014', 'MSN-015', 'MSN-016', 'MSN-017', 'MSN-018', 'MSN-019', 'MSN-020', 'MSN-021', 'MSN-022', 'MSN-023']);
const MECHANICAL_IDS = new Set(['MSN-024', 'MSN-025', 'MSN-026', 'MSN-027', 'MSN-028', 'MSN-029', 'MSN-030', 'MSN-031', 'MSN-032', 'MSN-033']);
const ELECTRICAL_IDS_ORDERED = ['MSN-034', 'MSN-035', 'MSN-036', 'MSN-037', 'MSN-038', 'MSN-039', 'MSN-040', 'MSN-041', 'MSN-042', 'MSN-043'];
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

// ── Academy row component ──────────────────────────────────────────────────────

interface AcademyRowProps {
  icon:      React.ReactNode;
  label:     string;
  accentCls: string;           // text-* colour class for name + bar fill
  barCls:    string;           // bg-* colour for the filled bar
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
      aria-label={`${label}: ${completed} of ${total} ${status === 'locked' ? '— locked' : ''}`}
      className={[
        'group w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/50',
        !isLast && 'border-b border-border/20',
        status === 'done'   && 'hover:bg-emerald-400/5',
        status === 'active' && 'hover:bg-primary/[0.05] cursor-pointer',
        status === 'locked' && 'opacity-50 hover:bg-border/[0.03] cursor-default',
      ].filter(Boolean).join(' ')}
    >
      {/* Academy icon */}
      <span className="shrink-0 opacity-80">{icon}</span>

      {/* Name */}
      <span className={`font-mono text-sm font-bold uppercase tracking-wider flex-1 min-w-0 truncate ${
        status === 'done'   ? 'text-emerald-300/80' :
        status === 'active' ? accentCls :
                              'text-muted-foreground/50'
      }`}>
        {label}
      </span>

      {/* Mini progress bar — hidden on mobile */}
      <div
        className="hidden sm:block w-28 h-1.5 rounded-full bg-border/20 overflow-hidden shrink-0"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${pct}% complete`}
      >
        <motion.div
          className={`h-full rounded-full ${status === 'done' ? 'bg-emerald-400/70' : barCls}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
        />
      </div>

      {/* Count */}
      <span className="font-mono text-[11px] text-muted-foreground/50 tabular-nums shrink-0 w-12 text-right">
        {completed}<span className="text-muted-foreground/25">/{total}</span>
      </span>

      {/* Percent — hidden on small screens */}
      <span className="hidden md:block font-mono text-[10px] text-muted-foreground/35 tabular-nums shrink-0 w-9 text-right">
        {pct}%
      </span>

      {/* Status icon */}
      <span className="shrink-0 ml-1">
        {status === 'done'   && <CheckCircle  className="h-4 w-4 text-emerald-400/60 group-hover:text-emerald-400/90 transition-colors" aria-hidden />}
        {status === 'active' && <ChevronRight className="h-4 w-4 text-primary/40 group-hover:text-primary/80 group-hover:translate-x-0.5 transition-all" aria-hidden />}
        {status === 'locked' && <Lock         className="h-3.5 w-3.5 text-muted-foreground/25" aria-hidden />}
      </span>
    </button>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function MissionControl() {
  const [, navigate] = useLocation();
  const {
    xp, completedMissions, badges, currentObjective,
    getMissionStatus, resetProgress, storageError, dismissStorageError, hydrated,
  } = useProgress();

  const [confirmReset,       setConfirmReset]       = useState(false);
  const [showBadgeCollection, setShowBadgeCollection] = useState(false);

  // ── Badge helpers ────────────────────────────────────────────────────────────

  // Four most-recently-earned badges (newest first)
  const recentBadges = [...badges]
    .sort((a, b) => (b.earnedAt ?? 0) - (a.earnedAt ?? 0))
    .slice(0, 4);

  // Next badge: first mission in canonical order whose badge hasn't been earned
  const BADGE_MISSION_ORDER = [
    'MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-044', 'MSN-045', 'MSN-006',
    'MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013', 'MSN-014', 'MSN-015', 'MSN-016', 'MSN-017', 'MSN-018', 'MSN-019', 'MSN-020', 'MSN-021', 'MSN-022', 'MSN-023',
    'MSN-024', 'MSN-025', 'MSN-026', 'MSN-027', 'MSN-028', 'MSN-029', 'MSN-030', 'MSN-031', 'MSN-032', 'MSN-033',
    'MSN-034', 'MSN-035', 'MSN-036', 'MSN-037', 'MSN-038', 'MSN-039', 'MSN-040', 'MSN-041', 'MSN-042', 'MSN-043',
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
  const progLessons   = programmingMissions.filter(m => m.id !== 'MSN-006');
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

  // ── Overall progress ─────────────────────────────────────────────────────────
  const overallTotal     = missions.length;
  const overallCompleted = completedMissions.length;
  const overallPct       = overallTotal > 0 ? Math.round((overallCompleted / overallTotal) * 100) : 0;

  // Where "Continue Learning" leads — first unlocked-but-incomplete academy
  const continueHref =
    !rookieAllDone && rookieUnlocked ? '/rookie-academy'       :
    !progAllDone   && progUnlocked   ? '/programming-academy'  :
    !mechAllDone   && mechUnlocked   ? '/mechanical-academy'   :
    !elecAllDone   && elecUnlocked   ? '/electrical-academy'   :
    !cadAllDone    && cadUnlocked    ? '/cad-academy'           :
    '/rookie-academy';

  function handleReset() {
    resetProgress();
    setConfirmReset(false);
  }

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
              <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
                First Academy
              </span>
            </Link>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider" aria-hidden="true">
              <Radio className="h-3 w-3 text-primary animate-pulse" />
              <span className="text-primary">Student Dashboard</span>
            </div>
          </div>
        </nav>

        {/* ── Storage error banner ─────────────────────────────────────────── */}
        {storageError && (
          <div
            role="alert"
            className="border-b border-amber-400/20 bg-amber-400/5 px-6 py-3 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2 text-amber-400/80">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-wider">
                Progress data was corrupted and has been reset. Your previous progress could not be recovered.
              </p>
            </div>
            <button
              onClick={dismissStorageError}
              aria-label="Dismiss warning"
              className="text-amber-400/60 hover:text-amber-400 transition-colors shrink-0"
            >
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

            {/* ── Overall Progress — hero card ───────────────────────────────── */}
            <motion.div variants={fadeUp}>
              <CornerCard className="!border-primary/25 !bg-primary/[0.04]">
                {/* Top glow line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden />

                <div className="relative z-10 p-5 sm:p-6">
                  {/* Section label */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                        Overall Progress
                      </span>
                    </div>
                    {hydrated && (
                      <span className="font-mono text-[10px] text-muted-foreground/40 tabular-nums">
                        {overallCompleted} of {overallTotal} missions
                      </span>
                    )}
                  </div>

                  {/* Progress bar */}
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

                  {/* Stats row + CTA */}
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4">
                      {!hydrated ? (
                        <div className="h-4 w-24 rounded bg-primary/10 animate-pulse" aria-hidden />
                      ) : (
                        <>
                          <span className="font-mono text-sm font-bold text-primary tabular-nums">
                            {overallCompleted}
                            <span className="font-normal text-muted-foreground/40 text-xs"> / {overallTotal}</span>
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-wider">
                            {overallPct}% complete
                          </span>
                        </>
                      )}
                    </div>

                    {/* Primary CTA */}
                    <Button
                      size="default"
                      className="font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground font-bold shadow-[0_0_22px_rgba(0,255,255,0.28)] hover:brightness-110 hover:shadow-[0_0_30px_rgba(0,255,255,0.40)] transition-all"
                      onClick={() => navigate(continueHref)}
                    >
                      Continue Learning
                      <ChevronRight className="h-4 w-4 ml-1.5" aria-hidden />
                    </Button>
                  </div>
                </div>
              </CornerCard>
            </motion.div>

            {/* ── Two-column: Academies (left) + Achievements (right) ────────── */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-1 lg:grid-cols-[1fr_276px] gap-4 items-start"
            >

              {/* ── Academy list ─────────────────────────────────────────────── */}
              <CornerCard className="overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border/25 bg-muted/[0.04]">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                    Academies
                  </span>
                  <span className="h-px flex-1 bg-border/20" aria-hidden />
                  {/* Column labels — hidden on mobile */}
                  <div className="hidden md:flex items-center gap-3 font-mono text-[9px] text-muted-foreground/25 uppercase tracking-widest">
                    <span className="w-28 text-right">Progress</span>
                    <span className="w-12 text-right">Done</span>
                    <span className="w-9 text-right">%</span>
                    <span className="w-5" aria-hidden />
                  </div>
                </div>

                {/* Rows */}
                <div role="list" aria-label="Academy list">
                  <AcademyRow
                    icon={<Star   className="h-4 w-4 text-amber-400"  aria-hidden />}
                    label="Rookie"
                    accentCls="text-amber-300"
                    barCls="bg-amber-400"
                    completed={rookieCompleted}
                    total={rookieTotal}
                    allDone={rookieAllDone}
                    unlocked={rookieUnlocked}
                    href="/rookie-academy"
                    onNav={navigate}
                    isLast={false}
                  />
                  <AcademyRow
                    icon={<Code2  className="h-4 w-4 text-primary"    aria-hidden />}
                    label="Programming"
                    accentCls="text-primary"
                    barCls="bg-primary"
                    completed={progCompleted}
                    total={progTotal}
                    allDone={progAllDone}
                    unlocked={progUnlocked}
                    href="/programming-academy"
                    onNav={navigate}
                    isLast={false}
                  />
                  <AcademyRow
                    icon={<Wrench className="h-4 w-4 text-orange-400" aria-hidden />}
                    label="Mechanical"
                    accentCls="text-orange-300"
                    barCls="bg-orange-400"
                    completed={mechCompleted}
                    total={mechTotal}
                    allDone={mechAllDone}
                    unlocked={mechUnlocked}
                    href="/mechanical-academy"
                    onNav={navigate}
                    isLast={false}
                  />
                  <AcademyRow
                    icon={<Zap    className="h-4 w-4 text-yellow-400" aria-hidden />}
                    label="Electrical"
                    accentCls="text-yellow-300"
                    barCls="bg-yellow-400"
                    completed={elecCompleted}
                    total={elecTotal}
                    allDone={elecAllDone}
                    unlocked={elecUnlocked}
                    href="/electrical-academy"
                    onNav={navigate}
                    isLast={false}
                  />
                  <AcademyRow
                    icon={<Code2  className="h-4 w-4 text-sky-400"   aria-hidden />}
                    label="CAD"
                    accentCls="text-sky-300"
                    barCls="bg-sky-400"
                    completed={cadCompleted}
                    total={cadTotal}
                    allDone={cadAllDone}
                    unlocked={cadUnlocked}
                    href="/cad-academy"
                    onNav={navigate}
                    isLast={true}
                  />
                </div>
              </CornerCard>

              {/* ── Achievements panel ────────────────────────────────────────── */}
              <CornerCard className="overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/25 bg-muted/[0.04]">
                  <Award className="h-3.5 w-3.5 text-amber-400" aria-hidden />
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest flex-1">
                    Achievements
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/35 tabular-nums">
                    {badges.length}
                    <span className="text-muted-foreground/20">/{Object.keys(BADGE_CATALOG).length}</span>
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-5">

                  {/* ── Latest Badge ───────────────────────────────────────────── */}
                  <div>
                    <p className="font-mono text-[9px] text-muted-foreground/35 uppercase tracking-widest mb-2.5">
                      Latest Badge
                    </p>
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
                          <span className="text-lg leading-none" aria-hidden>{recentBadges[0].icon}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-semibold text-amber-400/90 uppercase tracking-wider truncate">
                            {recentBadges[0].label}
                          </p>
                          <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mt-0.5">
                            Latest Earned
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="font-mono text-[10px] text-muted-foreground/30 uppercase tracking-wider">
                        No badges yet
                      </p>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-border/20" aria-hidden />

                  {/* ── Next Badge ─────────────────────────────────────────────── */}
                  <div>
                    <p className="font-mono text-[9px] text-muted-foreground/35 uppercase tracking-widest mb-2.5">
                      Next Badge
                    </p>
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
                          <span className={`text-lg leading-none ${nextBadgeStatus === 'locked' ? 'opacity-25' : ''}`} aria-hidden>
                            {nextBadgeCatalog.icon}
                          </span>
                          {nextBadgeStatus === 'locked' && (
                            <Lock className="absolute h-3 w-3 text-muted-foreground/40" aria-hidden />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[11px] font-semibold text-foreground/70 uppercase tracking-wider truncate">
                            {nextBadgeCatalog.label}
                          </p>
                          <p className="font-mono text-[9px] text-muted-foreground/35 truncate mt-0.5">
                            {nextBadgeMission.title}
                          </p>
                          <span className={`inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-widest rounded-sm border px-1.5 py-0.5 mt-1.5 ${
                            nextBadgeStatus === 'in-progress' ? 'text-primary/80 border-primary/30 bg-primary/10' :
                            nextBadgeStatus === 'available'   ? 'text-emerald-400/70 border-emerald-400/25 bg-emerald-400/5' :
                                                                'text-muted-foreground/30 border-border/20'
                          }`}>
                            {nextBadgeStatus === 'in-progress' ? <PlayCircle  className="h-2 w-2" aria-hidden /> :
                             nextBadgeStatus === 'available'   ? <CheckCircle className="h-2 w-2" aria-hidden /> :
                                                                 <Lock        className="h-2 w-2" aria-hidden />}
                            {nextBadgeStatus === 'in-progress' ? 'Active' :
                             nextBadgeStatus === 'available'   ? 'Ready'  : 'Locked'}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-amber-400/40 shrink-0" aria-hidden />
                        <p className="font-mono text-[10px] text-amber-400/50 uppercase tracking-wider">
                          All badges earned!
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-border/20" aria-hidden />

                  {/* View All */}
                  <button
                    onClick={() => setShowBadgeCollection(true)}
                    className="w-full flex items-center justify-center gap-1.5 font-mono text-[10px] text-amber-400/45 uppercase tracking-widest hover:text-amber-400/80 transition-colors py-0.5"
                    aria-label="View all badges"
                  >
                    View All Badges
                    <ChevronRight className="h-3 w-3" aria-hidden />
                  </button>

                </div>
              </CornerCard>

            </motion.div>

            {/* ── System status + Reset ──────────────────────────────────────── */}
            <motion.div variants={fadeUp} className="flex flex-col items-center gap-4 pt-2">
              <div className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span>All Systems Nominal</span>
                <span>—</span>
                <span>FTC Season Active</span>
              </div>

              {!confirmReset ? (
                <Button
                  variant="ghost" size="sm"
                  onClick={() => setConfirmReset(true)}
                  className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/25 hover:text-rose-400/60 hover:bg-rose-400/5 gap-1.5"
                  aria-label="Reset all progress"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset Progress
                </Button>
              ) : (
                <div className="flex items-center gap-3" role="group" aria-label="Confirm reset">
                  <span className="font-mono text-[10px] text-rose-400/70 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    This will erase all progress.
                  </span>
                  <Button
                    variant="ghost" size="sm"
                    onClick={handleReset}
                    className="font-mono text-[10px] uppercase tracking-widest text-rose-400/70 hover:text-rose-400 hover:bg-rose-400/10 border border-rose-400/20 hover:border-rose-400/40"
                  >
                    Confirm Reset
                  </Button>
                  <Button
                    variant="ghost" size="sm"
                    onClick={() => setConfirmReset(false)}
                    className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 hover:text-muted-foreground"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </motion.div>

          </motion.div>
        </main>

        {/* ── Badge collection modal ──────────────────────────────────────────── */}
        {showBadgeCollection && (
          <BadgeCollectionModal
            badges={badges}
            catalog={BADGE_CATALOG}
            onClose={() => setShowBadgeCollection(false)}
          />
        )}

      </div>
    </PageTransition>
  );
}
