import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Terminal, Wrench, Zap, Shield, Star, Radio,
  Target, Award, RotateCcw, AlertTriangle, X,
  Code2, ChevronRight, CheckCircle, Lock, PlayCircle,
  Trophy, Clock,
} from 'lucide-react';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import { BadgeCollectionModal } from '@/components/BadgeCollectionModal';
import { missions } from '@/data/missions';
import { useProgress, BADGE_CATALOG, MISSION_BADGES } from '@/context/ProgressContext';

// Mission IDs that belong to the Rookie Academy hub
const ROOKIE_IDS = new Set(['MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-044', 'MSN-045']);

// Mission IDs that belong to the Programming Academy hub
const PROGRAMMING_IDS = new Set(['MSN-006', 'MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013', 'MSN-014', 'MSN-015', 'MSN-016', 'MSN-017', 'MSN-018', 'MSN-019', 'MSN-020', 'MSN-021', 'MSN-022', 'MSN-023']);

// Mission IDs that belong to the Mechanical Academy hub
const MECHANICAL_IDS = new Set(['MSN-024', 'MSN-025', 'MSN-026', 'MSN-027', 'MSN-028', 'MSN-029', 'MSN-030', 'MSN-031', 'MSN-032', 'MSN-033']);

// Mission IDs that belong to the Electrical Academy hub (ordered E1→E10)
const ELECTRICAL_IDS_ORDERED = ['MSN-034', 'MSN-035', 'MSN-036', 'MSN-037', 'MSN-038', 'MSN-039', 'MSN-040', 'MSN-041', 'MSN-042', 'MSN-043'];
const ELECTRICAL_IDS = new Set(ELECTRICAL_IDS_ORDERED);

// Mission IDs that belong to the CAD Academy hub (ordered C1→…)
const CAD_IDS_ORDERED = ['MSN-046', 'MSN-047', 'MSN-048', 'MSN-049', 'MSN-050'];
const CAD_IDS = new Set(CAD_IDS_ORDERED);

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const XP_PER_LEVEL = 500;

export default function MissionControl() {
  const [, navigate] = useLocation();
  const {
    xp, completedMissions, badges, currentObjective,
    getMissionStatus, resetProgress, storageError, dismissStorageError, hydrated,
  } = useProgress();

  const [confirmReset, setConfirmReset] = useState(false);
  const [showBadgeCollection, setShowBadgeCollection] = useState(false);

  // ── Badge helpers ────────────────────────────────────────────────────────

  function formatEarnedDate(ts?: number): string {
    if (!ts) return 'Earned';
    const diff = Date.now() - ts;
    const day = 86_400_000;
    if (diff < day)      return 'Today';
    if (diff < 2 * day)  return 'Yesterday';
    return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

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
    'MSN-046', 'MSN-047', 'MSN-048', 'MSN-049', 'MSN-050',
  ];
  const earnedBadgeIds = new Set(badges.map(b => b.id));
  const nextBadgeMissionId = BADGE_MISSION_ORDER.find(mId => {
    const badgeIds = MISSION_BADGES[mId] ?? [];
    return badgeIds.some(bid => !earnedBadgeIds.has(bid));
  });
  const nextBadgeId       = nextBadgeMissionId ? (MISSION_BADGES[nextBadgeMissionId] ?? []).find(bid => !earnedBadgeIds.has(bid)) : undefined;
  const nextBadgeCatalog  = nextBadgeId ? BADGE_CATALOG[nextBadgeId] : undefined;
  const nextBadgeMission  = nextBadgeMissionId ? missions.find(m => m.id === nextBadgeMissionId) : undefined;
  const nextBadgeStatus   = nextBadgeMissionId ? getMissionStatus(nextBadgeMissionId) : 'locked';

  // ── Rookie Academy stats ────────────────────────────────────────────────────
  const rookieMissions  = missions.filter(m => ROOKIE_IDS.has(m.id));
  const rookieCompleted = rookieMissions.filter(m => completedMissions.includes(m.id)).length;
  const rookieTotal     = rookieMissions.length;
  const rookieXP        = rookieMissions.reduce((s, m) => s + m.xp, 0);
  const rookieUnlocked  = rookieMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const rookieAllDone   = rookieCompleted === rookieTotal;
  const rookieEarnedXP  = rookieMissions.filter(m => completedMissions.includes(m.id)).reduce((s, m) => s + m.xp, 0);

  // ── Programming Academy stats ────────────────────────────────────────────────
  const programmingMissions = missions.filter(m => PROGRAMMING_IDS.has(m.id));
  const progLessons   = programmingMissions.filter(m => m.id !== 'MSN-006');
  const progCompleted = progLessons.filter(m => completedMissions.includes(m.id)).length;
  const progTotal     = progLessons.length;
  const progXP        = programmingMissions.reduce((s, m) => s + m.xp, 0);
  const progUnlocked  = programmingMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const progAllDone   = progCompleted === progTotal;

  // ── Mechanical Academy stats ─────────────────────────────────────────────────
  const mechanicalMissions = missions.filter(m => MECHANICAL_IDS.has(m.id));
  const mechCompleted = mechanicalMissions.filter(m => completedMissions.includes(m.id)).length;
  const mechTotal     = mechanicalMissions.length;
  const mechXP        = mechanicalMissions.reduce((s, m) => s + m.xp, 0);
  const mechUnlocked  = mechanicalMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const mechAllDone   = mechCompleted === mechTotal;
  const mechEarnedXP  = mechanicalMissions.filter(m => completedMissions.includes(m.id)).reduce((s, m) => s + m.xp, 0);

  // ── Electrical Academy stats ─────────────────────────────────────────────────
  const electricalMissions = ELECTRICAL_IDS_ORDERED
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;
  const elecCompleted = electricalMissions.filter(m => completedMissions.includes(m.id)).length;
  const elecTotal     = electricalMissions.length;
  const elecXP        = electricalMissions.reduce((s, m) => s + m.xp, 0);
  const elecUnlocked  = electricalMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const elecAllDone   = elecCompleted === elecTotal;
  const elecEarnedXP  = electricalMissions.filter(m => completedMissions.includes(m.id)).reduce((s, m) => s + m.xp, 0);

  // ── CAD Academy stats ────────────────────────────────────────────────────────
  const cadMissions  = CAD_IDS_ORDERED
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;
  const cadCompleted = cadMissions.filter(m => completedMissions.includes(m.id)).length;
  const cadTotal     = cadMissions.length;
  const cadXP        = cadMissions.reduce((s, m) => s + m.xp, 0);
  const cadUnlocked  = cadMissions.some(m => getMissionStatus(m.id) !== 'locked');
  const cadAllDone   = cadCompleted === cadTotal;
  const cadEarnedXP  = cadMissions.filter(m => completedMissions.includes(m.id)).reduce((s, m) => s + m.xp, 0);

  const level       = 1 + Math.floor(xp / XP_PER_LEVEL);
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const xpPercent   = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);
  const totalXP     = xp;

  const student = {
    rank:     level === 1 ? 'Rookie' : level <= 3 ? 'Engineer' : 'Senior Engineer',
    level,
    xp:       xpIntoLevel,
    xpToNext: XP_PER_LEVEL,
  };

  function handleReset() {
    resetProgress();
    setConfirmReset(false);
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">

        {/* Navbar */}
        <nav
          className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
          aria-label="Mission Control navigation"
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
              <span className="text-primary">Mission Control</span>
            </div>
          </div>
        </nav>

        {/* Storage error banner */}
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

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-5xl">
          <motion.div initial="hidden" animate="show" variants={staggerContainer} className="flex flex-col gap-8">

            {/* Page header */}
            <motion.div variants={fadeUp}>
              <SectionDivider label="Mission Control" />
            </motion.div>

            {/* ── Student Progress stat cards ── */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Student Progress</span>
                <span className="h-px flex-1 bg-border/40" />
              </div>

              {/* Top row: XP · Missions · Objective */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {/* Total XP */}
                <CornerCard size="sm" className="group">
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Total XP</span>
                    </div>
                    {!hydrated ? (
                      <div className="h-8 w-16 rounded bg-primary/10 animate-pulse" aria-hidden="true" />
                    ) : (
                      <motion.span
                        className="font-mono text-2xl font-bold text-primary tabular-nums"
                        key={totalXP}
                        initial={{ scale: 1.1, opacity: 0.6 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      >
                        {totalXP}
                      </motion.span>
                    )}
                    {!hydrated ? (
                      <div className="h-3 w-24 rounded bg-muted/20 animate-pulse" aria-hidden="true" />
                    ) : (
                      <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                        Level {level} · {xpPercent}% to next
                      </span>
                    )}
                  </div>
                </CornerCard>

                {/* Missions */}
                <CornerCard size="sm">
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Missions</span>
                    </div>
                    {!hydrated ? (
                      <div className="h-8 w-14 rounded bg-primary/10 animate-pulse" aria-hidden="true" />
                    ) : (
                      <span className="font-mono text-2xl font-bold tabular-nums">
                        {completedMissions.length}
                        <span className="text-muted-foreground/40 text-base font-normal">/{missions.length}</span>
                      </span>
                    )}
                    <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">Completed</span>
                  </div>
                </CornerCard>

                {/* Current Objective */}
                <CornerCard size="sm" className="col-span-2 md:col-span-1 !border-primary/20 !bg-primary/5">
                  <div className="absolute top-0 left-0 right-0 h-px bg-primary/30" aria-hidden="true" />
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Target className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Objective</span>
                    </div>
                    {!hydrated ? (
                      <div className="flex flex-col gap-1.5">
                        <div className="h-3 w-full rounded bg-primary/15 animate-pulse" aria-hidden="true" />
                        <div className="h-3 w-2/3 rounded bg-primary/10 animate-pulse" aria-hidden="true" />
                      </div>
                    ) : (
                      <p className="font-mono text-xs font-semibold text-primary leading-snug">
                        {currentObjective}
                      </p>
                    )}
                  </div>
                </CornerCard>
              </div>

              {/* Badges — full-width card: count · recent badge · next badge · view all */}
              <CornerCard size="sm" className="mt-3">
                <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">

                  {/* Label + count */}
                  <div className="flex items-center gap-3 shrink-0">
                    <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Badges</p>
                      <p className="font-mono text-lg font-bold text-amber-400 tabular-nums leading-tight">
                        {badges.length}
                        <span className="text-muted-foreground/40 text-sm font-normal">/{Object.keys(BADGE_CATALOG).length}</span>
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:block w-px bg-border/30 self-stretch" aria-hidden="true" />
                  <div className="block sm:hidden h-px bg-border/30" aria-hidden="true" />

                  {/* Recent badge */}
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-1.5">Recent</p>
                    {recentBadges[0] ? (
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-sm border border-amber-400/25 bg-amber-400/[0.07] flex items-center justify-center shrink-0">
                          <span className="text-sm leading-none" aria-hidden="true">{recentBadges[0].icon}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-semibold text-amber-400/90 uppercase tracking-wider truncate">{recentBadges[0].label}</p>
                          <div className="flex items-center gap-1">
                            <Clock className="h-2 w-2 text-muted-foreground/30 shrink-0" aria-hidden="true" />
                            <span className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-wider">{formatEarnedDate(recentBadges[0].earnedAt)}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="font-mono text-[9px] text-muted-foreground/30 uppercase tracking-wider">None yet</p>
                    )}
                  </div>

                  <div className="hidden sm:block w-px bg-border/30 self-stretch" aria-hidden="true" />
                  <div className="block sm:hidden h-px bg-border/30" aria-hidden="true" />

                  {/* Next badge */}
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-1.5">Next Badge</p>
                    {nextBadgeCatalog && nextBadgeMission ? (
                      <div className="flex items-center gap-2">
                        <div className="relative h-7 w-7 rounded-sm border border-primary/20 bg-primary/[0.06] flex items-center justify-center shrink-0">
                          <span className={`text-sm leading-none ${nextBadgeStatus === 'locked' ? 'opacity-25' : ''}`} aria-hidden="true">{nextBadgeCatalog.icon}</span>
                          {nextBadgeStatus === 'locked' && <Lock className="absolute h-3 w-3 text-muted-foreground/40" aria-hidden="true" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10px] font-semibold text-foreground/75 uppercase tracking-wider truncate">{nextBadgeCatalog.label}</p>
                          <p className="font-mono text-[9px] text-muted-foreground/40 truncate">Complete {nextBadgeMission.title}</p>
                        </div>
                        <span className={`shrink-0 inline-flex items-center gap-0.5 font-mono text-[8px] uppercase tracking-widest rounded-sm border px-1.5 py-0.5 ${
                          nextBadgeStatus === 'in-progress' ? 'text-primary border-primary/30 bg-primary/10' :
                          nextBadgeStatus === 'available'   ? 'text-emerald-400/70 border-emerald-400/25 bg-emerald-400/5' :
                                                              'text-muted-foreground/30 border-border/20'
                        }`}>
                          {nextBadgeStatus === 'in-progress' ? <PlayCircle className="h-2 w-2" /> :
                           nextBadgeStatus === 'available'   ? <CheckCircle className="h-2 w-2" /> :
                                                               <Lock className="h-2 w-2" />}
                          {nextBadgeStatus === 'in-progress' ? 'Active' : nextBadgeStatus === 'available' ? 'Ready' : 'Locked'}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-amber-400/40 shrink-0" aria-hidden="true" />
                        <p className="font-mono text-[9px] text-amber-400/50 uppercase tracking-wider">All earned!</p>
                      </div>
                    )}
                  </div>

                  <div className="hidden sm:block w-px bg-border/30 self-stretch" aria-hidden="true" />
                  <div className="block sm:hidden h-px bg-border/30" aria-hidden="true" />

                  {/* View All */}
                  <button
                    onClick={() => setShowBadgeCollection(true)}
                    className="shrink-0 font-mono text-[10px] text-amber-400/50 uppercase tracking-widest hover:text-amber-400/90 transition-colors flex items-center gap-1"
                    aria-label="View all badges"
                  >
                    View All
                    <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
                  </button>

                </div>
              </CornerCard>
            </motion.div>

            {/* ── Student level card ── */}
            <motion.div variants={fadeUp}>
              <CornerCard size="sm">
                <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">

                  {/* Avatar + rank */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="relative">
                      <div className="h-9 w-9 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center shadow-[0_0_12px_rgba(0,255,255,0.12)]">
                        <Shield className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                      {hydrated && (
                        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-sm bg-primary flex items-center justify-center" aria-label={`Level ${student.level}`}>
                          <span className="font-mono text-[8px] font-bold text-primary-foreground leading-none" aria-hidden="true">{student.level}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      {!hydrated ? (
                        <div className="flex flex-col gap-1.5">
                          <div className="h-2.5 w-16 rounded bg-muted/20 animate-pulse" aria-hidden="true" />
                          <div className="h-3.5 w-10 rounded bg-muted/20 animate-pulse" aria-hidden="true" />
                        </div>
                      ) : (
                        <>
                          <p className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest">{student.rank}</p>
                          <p className="font-mono text-sm font-bold uppercase tracking-widest">Cadet</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="hidden sm:block w-px bg-border/30 self-stretch" aria-hidden="true" />

                  {/* Stats */}
                  <div className="flex items-center gap-4" role="list" aria-label="Progress statistics">
                    <div className="flex items-center gap-1.5" role="listitem">
                      <Star className="h-3 w-3 text-primary" aria-hidden="true" />
                      {!hydrated
                        ? <div className="h-3 w-4 rounded bg-muted/20 animate-pulse" aria-hidden="true" />
                        : <span className="font-mono text-xs font-bold">{student.level}</span>}
                      <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider">Lvl</span>
                    </div>
                    <div className="w-px h-4 bg-border/40" aria-hidden="true" />
                    <div className="flex items-center gap-1.5" role="listitem">
                      <Zap className="h-3 w-3 text-primary" aria-hidden="true" />
                      {!hydrated
                        ? <div className="h-3 w-8 rounded bg-muted/20 animate-pulse" aria-hidden="true" />
                        : <span className="font-mono text-xs font-bold tabular-nums">{totalXP}</span>}
                      <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider">XP</span>
                    </div>
                  </div>

                  <div className="hidden sm:block w-px bg-border/30 self-stretch" aria-hidden="true" />

                  {/* XP progress bar */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between font-mono text-[9px] text-muted-foreground/50 uppercase tracking-widest mb-1.5">
                      <span>XP Progress</span>
                      {hydrated && <span>{student.xp} / {student.xpToNext}</span>}
                    </div>
                    {!hydrated ? (
                      <div className="h-1.5 w-full rounded-full bg-primary/10 border border-primary/20 animate-pulse" aria-hidden="true" />
                    ) : (
                      <div
                        className="h-1.5 w-full rounded-full bg-primary/10 border border-primary/20 overflow-hidden"
                        role="progressbar"
                        aria-valuenow={xpPercent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`XP progress: ${xpPercent}%`}
                      >
                        <motion.div
                          className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(0,255,255,0.5)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${xpPercent}%` }}
                          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    )}
                    {hydrated && (
                      <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mt-1">{xpPercent}% to Level {level + 1}</p>
                    )}
                  </div>

                </div>
              </CornerCard>
            </motion.div>

            {/* ── Academy sections ── */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Academies</span>
                <span className="h-px flex-1 bg-border/40" />
                <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider tabular-nums">
                  {completedMissions.length}/{missions.length} missions complete
                </span>
              </div>

              <div className="flex flex-col gap-4" role="list" aria-label="Academy list">

                {/* ── Rookie Academy ───────────────────────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                  role="listitem"
                >
                  <CornerCard className={rookieAllDone ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-primary/50'}>
                    {rookieAllDone && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />}
                    <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>TRACK</div>
                    <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">

                      {/* Header badges */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center rounded-sm border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                          Rookie
                        </span>
                        <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                          rookieAllDone ? 'text-emerald-400' : 'text-primary'
                        }`}>
                          {rookieAllDone
                            ? <><CheckCircle className="h-3 w-3" /> Completed</>
                            : <><PlayCircle  className="h-3 w-3" /> {rookieCompleted}/{rookieTotal} missions</>}
                        </span>
                      </div>

                      {/* Title + description */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Star className="h-4 w-4 text-amber-400" aria-hidden />
                          <h3 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider">Rookie Academy</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Start here. Learn your robot's hardware, power systems, and how to drive in competition.
                          Complete all {rookieTotal} missions to unlock the full academy.
                        </p>
                      </div>

                      {/* Individual mission links */}
                      <div className="flex flex-col gap-1.5 pl-1">
                        {rookieMissions.map((rm, i) => {
                          const s = getMissionStatus(rm.id);
                          return (
                            <button
                              key={rm.id}
                              onClick={() => s !== 'locked' ? navigate(`/missions/${rm.id}`) : undefined}
                              disabled={s === 'locked'}
                              className={`flex items-center gap-2 text-left group transition-colors duration-150 ${
                                s === 'locked' ? 'cursor-default' : 'cursor-pointer'
                              }`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                s === 'completed' ? 'bg-emerald-400' :
                                s !== 'locked'    ? 'bg-primary animate-pulse' :
                                                    'bg-border/40'
                              }`} aria-hidden />
                              <span className={`font-mono text-xs ${
                                s === 'completed' ? 'text-emerald-400/70' :
                                s !== 'locked'    ? 'text-primary/80 group-hover:text-primary' :
                                                    'text-muted-foreground/35'
                              }`}>
                                R{i + 1} — {rm.title}
                              </span>
                              <span className="font-mono text-[10px] text-muted-foreground/30">· {rm.xp} XP</span>
                              {s !== 'locked' && s !== 'completed' && (
                                <ChevronRight className="h-3 w-3 text-primary/40 group-hover:text-primary transition-colors ml-auto shrink-0" aria-hidden />
                              )}
                              {s === 'completed' && (
                                <CheckCircle className="h-3 w-3 text-emerald-400/50 ml-auto shrink-0" aria-hidden />
                              )}
                              {s === 'locked' && (
                                <Lock className="h-3 w-3 text-muted-foreground/20 ml-auto shrink-0" aria-hidden />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* XP total + button */}
                      <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                        <div className="flex items-center gap-1.5">
                          <Zap className={`h-3.5 w-3.5 ${rookieAllDone ? 'text-emerald-400' : 'text-amber-400'}`} aria-hidden />
                          <span className={`font-mono text-xs font-medium ${rookieAllDone ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {rookieAllDone ? rookieXP : `${rookieEarnedXP} / ${rookieXP}`} XP{rookieAllDone && ' ✓'}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          variant={rookieAllDone ? 'outline' : 'default'}
                          className={
                            rookieAllDone
                              ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-amber-500 text-black font-bold hover:brightness-110 hover:shadow-[0_0_18px_rgba(251,191,36,0.35)]'
                          }
                          onClick={() => navigate('/rookie-academy')}
                        >
                          {rookieAllDone ? 'Review' : rookieCompleted > 0 ? 'Continue' : 'Enter Academy'}
                          <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                        </Button>
                      </div>

                    </div>
                  </CornerCard>
                </motion.div>

                {/* ── Programming Academy ──────────────────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.06 }}
                  role="listitem"
                >
                  <CornerCard className={!progUnlocked ? 'opacity-60' : progAllDone ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-primary/50'}>
                    {progAllDone && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />}
                    <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>TRACK</div>
                    <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center rounded-sm border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary uppercase tracking-widest">
                          Programming
                        </span>
                        <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                          progAllDone  ? 'text-emerald-400' :
                          progUnlocked ? 'text-primary' :
                                         'text-muted-foreground/40'
                        }`}>
                          {progAllDone  ? <><CheckCircle className="h-3 w-3" /> Completed</>  :
                           progUnlocked ? <><PlayCircle  className="h-3 w-3" /> {progCompleted}/{progTotal} lessons</> :
                                          <><Lock        className="h-3 w-3" /> Locked</>}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Code2 className="h-4 w-4 text-primary" aria-hidden />
                          <h3 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider">Programming Academy</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Learn to think like a programmer and write real FTC Java code.
                          Contains {progTotal} lessons — complete them in order.
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 pl-1">
                        {progLessons.map((pm, i) => {
                          const s = getMissionStatus(pm.id);
                          return (
                            <div key={pm.id} className="flex items-center gap-2 font-mono text-xs text-muted-foreground/50">
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                s === 'completed' ? 'bg-emerald-400' :
                                s !== 'locked'    ? 'bg-primary animate-pulse' :
                                                    'bg-border/40'
                              }`} aria-hidden />
                              <span className={s === 'completed' ? 'text-emerald-400/70' : s !== 'locked' ? 'text-primary/70' : ''}>
                                P{i + 1} — {pm.title}
                              </span>
                              <span className="text-muted-foreground/30">· {pm.xp} XP</span>
                              {s === 'completed' && <CheckCircle className="h-3 w-3 text-emerald-400/50 ml-auto shrink-0" aria-hidden />}
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                        <div className="flex items-center gap-1.5">
                          <Zap className={`h-3.5 w-3.5 ${progAllDone ? 'text-emerald-400' : 'text-primary'}`} aria-hidden />
                          <span className={`font-mono text-xs font-medium ${progAllDone ? 'text-emerald-400' : 'text-primary'}`}>
                            {progAllDone ? progXP : `${programmingMissions.filter(m => completedMissions.includes(m.id)).reduce((s, m) => s + m.xp, 0)} / ${progXP}`} XP
                            {progAllDone && ' ✓'}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          variant={progAllDone ? 'outline' : !progUnlocked ? 'outline' : 'default'}
                          className={
                            progAllDone
                              ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : !progUnlocked
                                ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-primary/40 hover:text-primary/70 hover:bg-primary/5'
                                : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)]'
                          }
                          onClick={() => navigate('/programming-academy')}
                        >
                          {progAllDone ? 'Review' : !progUnlocked ? 'Preview' : progCompleted > 0 ? 'Continue' : 'Enter Academy'}
                          <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                        </Button>
                      </div>

                    </div>
                  </CornerCard>
                </motion.div>

                {/* ── Mechanical Academy ───────────────────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.12 }}
                  role="listitem"
                >
                  <CornerCard className={!mechUnlocked ? 'opacity-60' : mechAllDone ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-orange-400/50'}>
                    {mechAllDone && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />}
                    <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>TRACK</div>
                    <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center rounded-sm border border-orange-400/30 bg-orange-400/10 px-2.5 py-1 font-mono text-[10px] text-orange-400 uppercase tracking-widest">
                          Mechanical
                        </span>
                        <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                          mechAllDone  ? 'text-emerald-400' :
                          mechUnlocked ? 'text-orange-400' :
                                         'text-muted-foreground/40'
                        }`}>
                          {mechAllDone  ? <><CheckCircle className="h-3 w-3" /> Completed</>  :
                           mechUnlocked ? <><PlayCircle  className="h-3 w-3" /> {mechCompleted}/{mechTotal} lessons</> :
                                          <><Lock        className="h-3 w-3" /> Locked</>}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Wrench className="h-4 w-4 text-orange-400" aria-hidden />
                          <h3 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider">Mechanical Academy</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Design, build, and iterate on robot mechanisms. Master chassis geometry,
                          structural rigidity, and drivetrain design.
                          Contains {mechTotal} lesson{mechTotal !== 1 ? 's' : ''} — complete them in order.
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 pl-1">
                        {mechanicalMissions.map((mm, i) => {
                          const s = getMissionStatus(mm.id);
                          return (
                            <div key={mm.id} className="flex items-center gap-2 font-mono text-xs text-muted-foreground/50">
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                s === 'completed' ? 'bg-emerald-400' :
                                s !== 'locked'    ? 'bg-orange-400 animate-pulse' :
                                                    'bg-border/40'
                              }`} aria-hidden />
                              <span className={s === 'completed' ? 'text-emerald-400/70' : s !== 'locked' ? 'text-orange-400/70' : ''}>
                                M{i + 1} — {mm.title}
                              </span>
                              <span className="text-muted-foreground/30">· {mm.xp} XP</span>
                              {s === 'completed' && <CheckCircle className="h-3 w-3 text-emerald-400/50 ml-auto shrink-0" aria-hidden />}
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                        <div className="flex items-center gap-1.5">
                          <Zap className={`h-3.5 w-3.5 ${mechAllDone ? 'text-emerald-400' : 'text-orange-400'}`} aria-hidden />
                          <span className={`font-mono text-xs font-medium ${mechAllDone ? 'text-emerald-400' : 'text-orange-400'}`}>
                            {mechAllDone ? mechXP : `${mechEarnedXP} / ${mechXP}`} XP
                            {mechAllDone && ' ✓'}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          variant={mechAllDone ? 'outline' : !mechUnlocked ? 'outline' : 'default'}
                          className={
                            mechAllDone
                              ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : !mechUnlocked
                                ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-orange-400/40 hover:text-orange-400/70 hover:bg-orange-400/5'
                                : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-orange-500 text-white hover:brightness-110 hover:shadow-[0_0_18px_rgba(251,146,60,0.35)]'
                          }
                          onClick={() => navigate('/mechanical-academy')}
                        >
                          {mechAllDone ? 'Review' : !mechUnlocked ? 'Preview' : mechCompleted > 0 ? 'Continue' : 'Enter Academy'}
                          <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                        </Button>
                      </div>

                    </div>
                  </CornerCard>
                </motion.div>

                {/* ── Electrical Academy ───────────────────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.18 }}
                  role="listitem"
                >
                  <CornerCard className={!elecUnlocked ? 'opacity-60' : elecAllDone ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-yellow-400/50'}>
                    {elecAllDone && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />}
                    <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>TRACK</div>
                    <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center rounded-sm border border-yellow-400/30 bg-yellow-400/10 px-2.5 py-1 font-mono text-[10px] text-yellow-400 uppercase tracking-widest">
                          Electrical
                        </span>
                        <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                          elecAllDone  ? 'text-emerald-400' :
                          elecUnlocked ? 'text-yellow-400' :
                                         'text-muted-foreground/40'
                        }`}>
                          {elecAllDone  ? <><CheckCircle className="h-3 w-3" /> Completed</>  :
                           elecUnlocked ? <><PlayCircle  className="h-3 w-3" /> {elecCompleted}/{elecTotal} lessons</> :
                                          <><Lock        className="h-3 w-3" /> Locked</>}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="h-4 w-4 text-yellow-400" aria-hidden />
                          <h3 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider">Electrical Academy</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Wire sensors, motors, and servos correctly. Understand power distribution,
                          REV hardware configuration, and electrical safety practices.
                          Contains {elecTotal} lesson{elecTotal !== 1 ? 's' : ''} — complete them in order.
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 pl-1">
                        {electricalMissions.map((em, i) => {
                          const s = getMissionStatus(em.id);
                          return (
                            <div key={em.id} className="flex items-center gap-2 font-mono text-xs text-muted-foreground/50">
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                s === 'completed' ? 'bg-emerald-400' :
                                s !== 'locked'    ? 'bg-yellow-400 animate-pulse' :
                                                    'bg-border/40'
                              }`} aria-hidden />
                              <span className={s === 'completed' ? 'text-emerald-400/70' : s !== 'locked' ? 'text-yellow-400/70' : ''}>
                                E{i + 1} — {em.title}
                              </span>
                              <span className="text-muted-foreground/30">· {em.xp} XP</span>
                              {s === 'completed' && <CheckCircle className="h-3 w-3 text-emerald-400/50 ml-auto shrink-0" aria-hidden />}
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                        <div className="flex items-center gap-1.5">
                          <Zap className={`h-3.5 w-3.5 ${elecAllDone ? 'text-emerald-400' : 'text-yellow-400'}`} aria-hidden />
                          <span className={`font-mono text-xs font-medium ${elecAllDone ? 'text-emerald-400' : 'text-yellow-400'}`}>
                            {elecAllDone ? elecXP : `${elecEarnedXP} / ${elecXP}`} XP
                            {elecAllDone && ' ✓'}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          variant={elecAllDone ? 'outline' : !elecUnlocked ? 'outline' : 'default'}
                          className={
                            elecAllDone
                              ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : !elecUnlocked
                                ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-yellow-400/40 hover:text-yellow-400/70 hover:bg-yellow-400/5'
                                : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-yellow-500 text-black font-bold hover:brightness-110 hover:shadow-[0_0_18px_rgba(250,204,21,0.35)]'
                          }
                          onClick={() => navigate('/electrical-academy')}
                        >
                          {elecAllDone ? 'Review' : !elecUnlocked ? 'Preview' : elecCompleted > 0 ? 'Continue' : 'Enter Academy'}
                          <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                        </Button>
                      </div>

                    </div>
                  </CornerCard>
                </motion.div>

                {/* ── CAD Academy ──────────────────────────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.24 }}
                  role="listitem"
                >
                  <CornerCard className={!cadUnlocked ? 'opacity-60' : cadAllDone ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-sky-400/50'}>
                    {cadAllDone && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />}
                    <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>TRACK</div>
                    <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center rounded-sm border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 font-mono text-[10px] text-sky-400 uppercase tracking-widest">
                          CAD
                        </span>
                        <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                          cadAllDone  ? 'text-emerald-400' :
                          cadUnlocked ? 'text-sky-400' :
                                        'text-muted-foreground/40'
                        }`}>
                          {cadAllDone  ? <><CheckCircle className="h-3 w-3" /> Completed</>  :
                           cadUnlocked ? <><PlayCircle  className="h-3 w-3" /> {cadCompleted}/{cadTotal} lessons</> :
                                         <><Lock        className="h-3 w-3" /> Locked</>}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Code2 className="h-4 w-4 text-sky-400" aria-hidden />
                          <h3 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider">CAD Academy</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Design your FTC robot in software before cutting a single piece of metal.
                          Master engineering design thinking, trade-off analysis, and the iterative
                          design process used by championship teams.
                          Contains {cadTotal} lesson{cadTotal !== 1 ? 's' : ''} — complete them in order.
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 pl-1">
                        {cadMissions.map((cm, i) => {
                          const s = getMissionStatus(cm.id);
                          return (
                            <div key={cm.id} className="flex items-center gap-2 font-mono text-xs text-muted-foreground/50">
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                s === 'completed' ? 'bg-emerald-400' :
                                s !== 'locked'    ? 'bg-sky-400 animate-pulse' :
                                                    'bg-border/40'
                              }`} aria-hidden />
                              <span className={s === 'completed' ? 'text-emerald-400/70' : s !== 'locked' ? 'text-sky-400/70' : ''}>
                                C{i + 1} — {cm.title}
                              </span>
                              <span className="text-muted-foreground/30">· {cm.xp} XP</span>
                              {s === 'completed' && <CheckCircle className="h-3 w-3 text-emerald-400/50 ml-auto shrink-0" aria-hidden />}
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                        <div className="flex items-center gap-1.5">
                          <Zap className={`h-3.5 w-3.5 ${cadAllDone ? 'text-emerald-400' : 'text-sky-400'}`} aria-hidden />
                          <span className={`font-mono text-xs font-medium ${cadAllDone ? 'text-emerald-400' : 'text-sky-400'}`}>
                            {cadAllDone ? cadXP : `${cadEarnedXP} / ${cadXP}`} XP
                            {cadAllDone && ' ✓'}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          variant={cadAllDone ? 'outline' : !cadUnlocked ? 'outline' : 'default'}
                          className={
                            cadAllDone
                              ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : !cadUnlocked
                                ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-sky-400/40 hover:text-sky-400/70 hover:bg-sky-400/5'
                                : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-sky-500 text-white hover:brightness-110 hover:shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                          }
                          onClick={() => navigate('/cad-academy')}
                        >
                          {cadAllDone ? 'Review' : !cadUnlocked ? 'Preview' : cadCompleted > 0 ? 'Continue' : 'Enter Academy'}
                          <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                        </Button>
                      </div>

                    </div>
                  </CornerCard>
                </motion.div>

              </div>
            </motion.div>

            {/* ── System status + Reset ── */}
            <motion.div variants={fadeUp} className="flex flex-col items-center gap-4 pt-4">
              <div className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span>All Systems Nominal</span>
                <span>—</span>
                <span>FTC Season Active</span>
              </div>

              {/* Reset Progress */}
              {!confirmReset ? (
                <Button
                  variant="ghost" size="sm"
                  onClick={() => setConfirmReset(true)}
                  className="font-mono text-[10px] text-muted-foreground/30 uppercase tracking-widest hover:text-red-400/70 hover:bg-transparent transition-colors duration-200 h-auto py-1 gap-1.5"
                  aria-label="Reset all progress"
                >
                  <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                  Reset Progress
                </Button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-3 rounded-sm border border-red-400/25 bg-red-400/5 px-6 py-4 max-w-sm w-full"
                  role="alertdialog"
                  aria-label="Confirm progress reset"
                >
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-wider font-semibold">Reset all progress?</span>
                  </div>
                  <p className="font-mono text-[10px] text-muted-foreground/60 text-center uppercase tracking-wider">
                    This will erase XP, badges, and mission completions.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      size="sm" variant="outline"
                      onClick={() => setConfirmReset(false)}
                      className="h-8 px-4 font-mono text-[11px] uppercase tracking-widest rounded-sm"
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleReset}
                      className="h-8 px-4 font-mono text-[11px] uppercase tracking-widest rounded-sm bg-red-500 hover:bg-red-600 text-white border-0"
                    >
                      Confirm Reset
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-12">
          <div className="container mx-auto px-6 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center border border-primary/30" aria-hidden="true">
                <Wrench className="h-3 w-3 text-primary" />
              </div>
              <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">First Academy</span>
            </div>
            <p className="text-xs text-muted-foreground/60 font-mono tracking-widest">
              &copy; {new Date().getFullYear()} ALL SYSTEMS NOMINAL.
            </p>
          </div>
        </footer>

      </div>
      <BadgeCollectionModal open={showBadgeCollection} onClose={() => setShowBadgeCollection(false)} />
    </PageTransition>
  );
}
