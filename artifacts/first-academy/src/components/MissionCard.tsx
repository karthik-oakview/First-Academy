import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Terminal, Zap, Clock, Lock, ChevronRight,
  CheckCircle, PlayCircle, RotateCcw,
} from 'lucide-react';
import type { Mission, MissionStatus } from '@/data/missions';

interface MissionCardProps {
  mission: Mission;
  /** Status derived from live progress — overrides the static value in mission data */
  status?: MissionStatus;
}

const difficultyColor: Record<Mission['difficulty'], string> = {
  Beginner:     'text-primary border-primary/30 bg-primary/10',
  Intermediate: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
  Advanced:     'text-rose-400 border-rose-400/30 bg-rose-400/10',
};

const statusConfig: Record<
  MissionStatus,
  { label: string; icon: React.ElementType; color: string }
> = {
  'locked':      { label: 'Locked',      icon: Lock,        color: 'text-muted-foreground/50' },
  'available':   { label: 'Available',   icon: PlayCircle,  color: 'text-primary'              },
  'in-progress': { label: 'In Progress', icon: Terminal,    color: 'text-amber-400'            },
  'completed':   { label: 'Completed',   icon: CheckCircle, color: 'text-emerald-400'          },
};

export function MissionCard({ mission, status: statusProp }: MissionCardProps) {
  const [, navigate] = useLocation();

  const currentStatus = statusProp ?? mission.status;
  const status        = statusConfig[currentStatus];
  const StatusIcon    = status.icon;
  const isLocked      = currentStatus === 'locked';
  const isCompleted   = currentStatus === 'completed';

  function goToMission() {
    navigate(`/mission-player?id=${mission.id}`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      role="listitem"
    >
      <Card
        className={`relative overflow-hidden rounded-sm border-border/40 bg-card/40 transition-colors duration-300 group ${
          isLocked      ? 'opacity-60'
          : isCompleted ? 'border-emerald-400/20 bg-emerald-400/[0.03]'
          :               'hover:border-primary/50'
        }`}
      >
        {/* Hover glow — only for unlocked, non-completed */}
        {!isLocked && !isCompleted && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" aria-hidden="true" />
        )}

        {/* Completed left accent */}
        {isCompleted && (
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden="true" />
        )}

        {/* Corner accents */}
        <div className="absolute top-0    left-0  w-3 h-3 border-t border-l border-primary/30" aria-hidden="true" />
        <div className="absolute top-0    right-0 w-3 h-3 border-t border-r border-primary/30" aria-hidden="true" />
        <div className="absolute bottom-0 left-0  w-3 h-3 border-b border-l border-primary/30" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/30" aria-hidden="true" />

        {/* Mission ID */}
        <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden="true">
          {mission.id}
        </div>

        <div className="relative z-10 p-4 sm:p-6 flex flex-col gap-4">
          {/* Difficulty + status badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${difficultyColor[mission.difficulty]}`}>
              {mission.difficulty}
            </span>
            <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${status.color}`}>
              <StatusIcon className="h-3 w-3" aria-hidden="true" />
              {status.label}
            </span>
          </div>

          {/* Title + description */}
          <div>
            <h3 className={`font-mono text-base sm:text-lg font-bold uppercase tracking-wider mb-2 transition-colors duration-300 ${
              isCompleted ? 'text-muted-foreground/60' : 'group-hover:text-primary'
            }`}>
              {mission.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {mission.description}
            </p>
          </div>

          {/* Meta: XP + time */}
          <div className="flex items-center gap-5 pt-1" aria-label={`${mission.xp} XP, ${mission.estimatedTime}`}>
            <div className="flex items-center gap-1.5">
              <Zap className={`h-3.5 w-3.5 ${isCompleted ? 'text-emerald-400' : 'text-primary'}`} aria-hidden="true" />
              <span className={`font-mono text-xs font-medium ${isCompleted ? 'text-emerald-400' : 'text-primary'}`}>
                {mission.xp} XP {isCompleted && '✓'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden="true" />
              <span className="font-mono text-xs text-muted-foreground/60">{mission.estimatedTime}</span>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-1">
            {isLocked ? (
              <Button
                size="sm" variant="outline"
                className="h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-primary/40 hover:text-primary/70 hover:bg-primary/5 transition-all duration-300 group/btn"
                onClick={goToMission}
                aria-label={`Preview locked mission: ${mission.title}`}
              >
                <Lock className="mr-1.5 h-3 w-3" aria-hidden="true" />
                Preview Mission
                <ChevronRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
              </Button>
            ) : isCompleted ? (
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400/70" aria-label="Mission completed">
                  <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Complete
                </div>
                <Button
                  size="sm" variant="outline"
                  className="h-8 px-4 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-emerald-300 transition-all duration-200 group/btn"
                  onClick={goToMission}
                  aria-label={`Replay mission: ${mission.title}`}
                >
                  <RotateCcw className="mr-1.5 h-3 w-3 transition-transform group-hover/btn:rotate-[-45deg] duration-300" aria-hidden="true" />
                  Replay
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                className="h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group/btn"
                onClick={goToMission}
                aria-label={`${currentStatus === 'in-progress' ? 'Continue' : 'Start'} mission: ${mission.title}`}
              >
                {currentStatus === 'in-progress' ? 'Continue Mission' : 'Start Mission'}
                <ChevronRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
