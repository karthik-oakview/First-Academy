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
import { MissionCard } from '@/components/MissionCard';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import { BadgeCollectionModal } from '@/components/BadgeCollectionModal';
import { missions } from '@/data/missions';
import { useProgress, BADGE_CATALOG, MISSION_BADGES } from '@/context/ProgressContext';

// Mission IDs that belong to the Programming Academy hub (hidden from main list)
const PROGRAMMING_IDS = new Set(['MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013']);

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
    getMissionStatus, resetProgress, storageError, dismissStorageError,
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
    'MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-006',
    'MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013',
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

  // Missions shown directly in the main list (excludes programming hub missions)
  const mainMissions = missions.filter(m => !PROGRAMMING_IDS.has(m.id));

  // Programming Academy group summary
  const programmingMissions = missions.filter(m => PROGRAMMING_IDS.has(m.id));
  const progCompleted = programmingMissions.filter(m => completedMissions.includes(m.id)).length;
  const progTotal     = programmingMissions.length;
  const progXP        = programmingMissions.reduce((s, m) => s + m.xp, 0);
  // Group is "unlocked" if any lesson in it is unlocked or completed
  const progUnlocked  = programmingMissions.some(m => {
    const s = getMissionStatus(m.id);
    return s !== 'locked';
  });
  const progAllDone   = progCompleted === progTotal;
  // Insert position: after MSN-004 in the display list (index 3)
  const PROG_INSERT_AFTER = 'MSN-004';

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

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {/* Total XP */}
                <CornerCard size="sm" className="group">
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Total XP</span>
                    </div>
                    <motion.span
                      className="font-mono text-2xl font-bold text-primary tabular-nums"
                      key={totalXP}
                      initial={{ scale: 1.1, opacity: 0.6 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                      {totalXP}
                    </motion.span>
                    <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                      Level {level} · {xpPercent}% to next
                    </span>
                  </div>
                </CornerCard>

                {/* Missions */}
                <CornerCard size="sm">
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Missions</span>
                    </div>
                    <span className="font-mono text-2xl font-bold tabular-nums">
                      {completedMissions.length}
                      <span className="text-muted-foreground/40 text-base font-normal">/{missions.length}</span>
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">Completed</span>
                  </div>
                </CornerCard>

                {/* Badges count */}
                <CornerCard size="sm" className="cursor-pointer hover:!border-amber-400/30 transition-colors group" onClick={() => setShowBadgeCollection(true)}>
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Badges</span>
                    </div>
                    <span className="font-mono text-2xl font-bold tabular-nums text-amber-400">
                      {badges.length}
                      <span className="text-muted-foreground/40 text-base font-normal">/{Object.keys(BADGE_CATALOG).length}</span>
                    </span>
                    <span className="font-mono text-[10px] text-amber-400/50 uppercase tracking-wider group-hover:text-amber-400/80 transition-colors flex items-center gap-1">
                      View all
                      <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  </div>
                </CornerCard>

                {/* Current Objective */}
                <CornerCard size="sm" className="!border-primary/20 !bg-primary/5">
                  <div className="absolute top-0 left-0 right-0 h-px bg-primary/30" aria-hidden="true" />
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Target className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Objective</span>
                    </div>
                    <p className="font-mono text-xs font-semibold text-primary leading-snug">
                      {currentObjective}
                    </p>
                  </div>
                </CornerCard>
              </div>
            </motion.div>

            {/* ── Student level card ── */}
            <motion.div variants={fadeUp}>
              <CornerCard>
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
                  {/* Avatar + name */}
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="h-16 w-16 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.15)]">
                        <Shield className="h-8 w-8 text-primary" aria-hidden="true" />
                      </div>
                      <div
                        className="absolute -bottom-1 -right-1 h-5 w-5 rounded-sm bg-primary flex items-center justify-center"
                        aria-label={`Level ${student.level}`}
                      >
                        <span className="font-mono text-[10px] font-bold text-primary-foreground leading-none" aria-hidden="true">
                          {student.level}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">{student.rank}</p>
                      <h1 className="font-mono text-2xl font-bold uppercase tracking-widest">Cadet</h1>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 md:gap-10" role="list" aria-label="Progress statistics">
                    <div className="flex flex-col items-center gap-1" role="listitem">
                      <Star className="h-4 w-4 text-primary mb-1" aria-hidden="true" />
                      <span className="font-mono text-xl font-bold">{student.level}</span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Level</span>
                    </div>
                    <div className="w-px bg-border/40" aria-hidden="true" />
                    <div className="flex flex-col items-center gap-1" role="listitem">
                      <Zap className="h-4 w-4 text-primary mb-1" aria-hidden="true" />
                      <span className="font-mono text-xl font-bold">{totalXP}</span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Total XP</span>
                    </div>
                    <div className="w-px bg-border/40" aria-hidden="true" />
                    <div className="flex flex-col items-center gap-1 min-w-[80px]" role="listitem">
                      <Terminal className="h-4 w-4 text-primary mb-1" aria-hidden="true" />
                      <span className="font-mono text-xl font-bold">{xpPercent}%</span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">To Next</span>
                    </div>
                  </div>
                </div>

                {/* XP progress bar */}
                <div className="px-6 md:px-8 pb-6">
                  <div className="flex justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                    <span>XP Progress</span>
                    <span>{student.xp} / {student.xpToNext}</span>
                  </div>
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
                </div>
              </CornerCard>
            </motion.div>

            {/* ── Recent Badges + Next Badge ── */}
            <motion.div variants={fadeUp}>
              <div className="grid md:grid-cols-2 gap-4">

                {/* Recent Badges */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Recent Badges</span>
                    <span className="h-px flex-1 bg-border/40" />
                    <button
                      onClick={() => setShowBadgeCollection(true)}
                      className="font-mono text-[10px] text-amber-400/50 uppercase tracking-widest hover:text-amber-400/90 transition-colors flex items-center gap-1"
                      aria-label="View all badges"
                    >
                      View All
                      <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </button>
                  </div>

                  <CornerCard>
                    <div className="p-5">
                      {recentBadges.length > 0 ? (
                        <div className="flex flex-col gap-3" role="list" aria-label="Recent badges">
                          {recentBadges.map((badge, i) => (
                            <motion.div
                              key={badge.id}
                              role="listitem"
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.06, type: 'spring', stiffness: 180, damping: 22 }}
                              className="flex items-center gap-3"
                            >
                              {/* Icon */}
                              <div className="h-9 w-9 rounded-sm border border-amber-400/25 bg-amber-400/8 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(251,191,36,0.08)]">
                                <span className="text-lg leading-none" aria-hidden="true">{badge.icon}</span>
                              </div>
                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                <p className="font-mono text-xs font-semibold text-amber-400/90 uppercase tracking-wider truncate">
                                  {badge.label}
                                </p>
                                <div className="flex items-center gap-1 mt-0.5">
                                  <Clock className="h-2.5 w-2.5 text-muted-foreground/30" aria-hidden="true" />
                                  <span className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-wider">
                                    {formatEarnedDate(badge.earnedAt)}
                                  </span>
                                </div>
                              </div>
                              {/* Badge chip */}
                              {i === 0 && (
                                <span className="font-mono text-[8px] text-amber-400/60 bg-amber-400/10 border border-amber-400/20 rounded-sm px-1.5 py-0.5 uppercase tracking-widest shrink-0">
                                  Latest
                                </span>
                              )}
                            </motion.div>
                          ))}
                          {badges.length > 4 && (
                            <button
                              onClick={() => setShowBadgeCollection(true)}
                              className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest hover:text-amber-400/70 transition-colors text-center pt-1 border-t border-border/20"
                            >
                              +{badges.length - 4} more badges
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3 py-4 text-center">
                          <Award className="h-8 w-8 text-muted-foreground/15" aria-hidden="true" />
                          <div>
                            <p className="font-mono text-xs text-muted-foreground/40 uppercase tracking-wider">No badges yet</p>
                            <p className="font-mono text-[9px] text-muted-foreground/25 uppercase tracking-wider mt-1">
                              Complete missions to earn badges
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CornerCard>
                </div>

                {/* Next Badge */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Next Badge</span>
                    <span className="h-px flex-1 bg-border/40" />
                  </div>

                  <CornerCard className={nextBadgeCatalog ? '!border-primary/20 !bg-primary/[0.02]' : ''}>
                    {nextBadgeCatalog && (
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden />
                    )}
                    <div className="p-5">
                      {nextBadgeCatalog && nextBadgeMission ? (
                        <div className="flex flex-col gap-4">
                          {/* Badge preview */}
                          <div className="flex items-center gap-4">
                            <div className="relative shrink-0">
                              <div className="h-14 w-14 rounded-sm border border-primary/25 bg-primary/8 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.06)]">
                                <span className="text-3xl leading-none" aria-hidden="true">{nextBadgeCatalog.icon}</span>
                              </div>
                              {/* Lock overlay if locked */}
                              {nextBadgeStatus === 'locked' && (
                                <div className="absolute inset-0 rounded-sm bg-background/60 flex items-center justify-center backdrop-blur-[1px]">
                                  <Lock className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-mono text-sm font-bold text-foreground uppercase tracking-wider leading-tight">
                                {nextBadgeCatalog.label}
                              </p>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span className={`inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest ${
                                  nextBadgeStatus === 'in-progress' ? 'text-primary' :
                                  nextBadgeStatus === 'available'   ? 'text-emerald-400/70' :
                                                                       'text-muted-foreground/40'
                                }`}>
                                  {nextBadgeStatus === 'in-progress' ? <PlayCircle className="h-2.5 w-2.5" /> :
                                   nextBadgeStatus === 'available'   ? <CheckCircle className="h-2.5 w-2.5" /> :
                                                                        <Lock        className="h-2.5 w-2.5" />}
                                  {nextBadgeStatus === 'in-progress' ? 'In Progress' :
                                   nextBadgeStatus === 'available'   ? 'Available' :
                                                                        'Locked'}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Requirement */}
                          <div className="rounded-sm border border-border/30 bg-background/40 px-3.5 py-2.5">
                            <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-widest mb-1">Requirement</p>
                            <p className="font-mono text-xs text-foreground/70 leading-snug">
                              Complete <span className="text-primary/80 font-semibold">{nextBadgeMission.title}</span>
                            </p>
                            <p className="font-mono text-[9px] text-muted-foreground/40 mt-1 uppercase tracking-wider">
                              {nextBadgeMission.xp} XP reward
                            </p>
                          </div>

                          {/* Trophy footer */}
                          <div className="flex items-center gap-2 pt-1">
                            <Trophy className="h-3 w-3 text-primary/40" aria-hidden="true" />
                            <span className="font-mono text-[9px] text-muted-foreground/30 uppercase tracking-widest">
                              {Object.keys(BADGE_CATALOG).length - badges.length} badge{Object.keys(BADGE_CATALOG).length - badges.length !== 1 ? 's' : ''} remaining
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3 py-4 text-center">
                          <Trophy className="h-8 w-8 text-amber-400/30" aria-hidden="true" />
                          <div>
                            <p className="font-mono text-xs text-amber-400/60 uppercase tracking-wider font-semibold">All Badges Earned!</p>
                            <p className="font-mono text-[9px] text-muted-foreground/30 uppercase tracking-wider mt-1">
                              Collection complete 🏆
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CornerCard>
                </div>

              </div>
            </motion.div>

            {/* ── Mission list ── */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Missions</span>
                <span className="h-px flex-1 bg-border/40" />
                <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider tabular-nums">
                  {completedMissions.length}/{missions.length} complete
                </span>
              </div>
              <div className="flex flex-col gap-4" role="list" aria-label="Mission list">
                {mainMissions.map((mission) => (
                  <div key={mission.id}>
                    <MissionCard
                      mission={mission}
                      status={getMissionStatus(mission.id)}
                    />
                    {/* Programming Academy group card — inserted after MSN-004 */}
                    {mission.id === PROG_INSERT_AFTER && (
                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                        className="mt-4"
                        role="listitem"
                      >
                        <CornerCard className={!progUnlocked ? 'opacity-60' : progAllDone ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-primary/50'}>
                          {progAllDone && (
                            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />
                          )}
                          <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>
                            TRACK
                          </div>
                          <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">
                            {/* Badges */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="inline-flex items-center rounded-sm border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary uppercase tracking-widest">
                                Programming
                              </span>
                              <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                                progAllDone   ? 'text-emerald-400' :
                                progUnlocked  ? 'text-primary' :
                                               'text-muted-foreground/40'
                              }`}>
                                {progAllDone  ? <CheckCircle className="h-3 w-3" /> :
                                 progUnlocked ? <PlayCircle  className="h-3 w-3" /> :
                                                <Lock        className="h-3 w-3" />}
                                {progAllDone ? 'Completed' : progUnlocked ? `${progCompleted}/${progTotal} lessons` : 'Locked'}
                              </span>
                            </div>

                            {/* Title + description */}
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <Code2 className="h-4 w-4 text-primary" aria-hidden />
                                <h3 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider">
                                  Programming Academy
                                </h3>
                              </div>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                Learn to think like a programmer and write real FTC Java code.
                                Contains {progTotal} lessons — complete them in order.
                              </p>
                            </div>

                            {/* Sub-lesson previews */}
                            <div className="flex flex-col gap-1.5 pl-1">
                              {programmingMissions.map((pm, i) => {
                                const s = getMissionStatus(pm.id);
                                return (
                                  <div key={pm.id} className="flex items-center gap-2 font-mono text-xs text-muted-foreground/50">
                                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                      s === 'completed'   ? 'bg-emerald-400' :
                                      s !== 'locked'      ? 'bg-primary animate-pulse' :
                                                            'bg-border/40'
                                    }`} aria-hidden />
                                    <span className={s === 'completed' ? 'text-emerald-400/70 line-through' : s !== 'locked' ? 'text-primary/70' : ''}>
                                      P{i + 1} — {pm.title}
                                    </span>
                                    <span className="text-muted-foreground/30">· {pm.xp} XP</span>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Meta + action */}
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
                    )}
                  </div>
                ))}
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
