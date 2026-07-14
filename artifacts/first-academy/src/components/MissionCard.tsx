import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Terminal, Zap, Clock, Lock, ChevronRight, CheckCircle, PlayCircle } from 'lucide-react';
import type { Mission } from '@/data/missions';

interface MissionCardProps {
  mission: Mission;
}

const difficultyColor: Record<Mission['difficulty'], string> = {
  Beginner: 'text-primary border-primary/30 bg-primary/10',
  Intermediate: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
  Advanced: 'text-rose-400 border-rose-400/30 bg-rose-400/10',
};

const statusConfig: Record<
  Mission['status'],
  { label: string; icon: React.ElementType; color: string }
> = {
  'locked':      { label: 'Locked',      icon: Lock,        color: 'text-muted-foreground/50' },
  'available':   { label: 'Available',   icon: PlayCircle,  color: 'text-primary' },
  'in-progress': { label: 'In Progress', icon: Terminal,    color: 'text-amber-400' },
  'completed':   { label: 'Completed',   icon: CheckCircle, color: 'text-emerald-400' },
};

export function MissionCard({ mission }: MissionCardProps) {
  const [, navigate] = useLocation();
  const status = statusConfig[mission.status];
  const StatusIcon = status.icon;
  const isLocked = mission.status === 'locked';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <Card
        className={`relative overflow-hidden rounded-sm border-border/40 bg-card/40 transition-colors duration-300 group ${
          isLocked ? 'opacity-60' : 'hover:border-primary/50'
        }`}
      >
        {/* Hover glow — only for unlocked */}
        {!isLocked && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        )}

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/30" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/30" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/30" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/30" />

        {/* Mission ID */}
        <div className="absolute top-3 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider">
          {mission.id}
        </div>

        <div className="relative z-10 p-6 flex flex-col gap-4">
          {/* Top row: difficulty + status */}
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                difficultyColor[mission.difficulty]
              }`}
            >
              {mission.difficulty}
            </span>
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${status.color}`}
            >
              <StatusIcon className="h-3 w-3" />
              {status.label}
            </span>
          </div>

          {/* Title + description */}
          <div>
            <h3 className="font-mono text-lg font-bold uppercase tracking-wider mb-2 group-hover:text-primary transition-colors duration-300">
              {mission.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {mission.description}
            </p>
          </div>

          {/* Meta: XP + time */}
          <div className="flex items-center gap-5 pt-1">
            <div className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono text-xs text-primary font-medium">
                {mission.xp} XP
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-mono text-xs text-muted-foreground/60">
                {mission.estimatedTime}
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-1">
            {isLocked ? (
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground/40">
                <Lock className="h-3.5 w-3.5" />
                Complete previous missions to unlock
              </div>
            ) : (
              <Button
                size="sm"
                className="h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group/btn"
                onClick={() => navigate('/mission-player')}
              >
                {mission.status === 'in-progress' ? 'Continue Mission' : 'Start Mission'}
                <ChevronRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
