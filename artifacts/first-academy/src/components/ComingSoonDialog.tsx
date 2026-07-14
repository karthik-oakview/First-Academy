import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Radio } from 'lucide-react';

interface ComingSoonDialogProps {
  open: boolean;
  onClose: () => void;
  feature?: string;
}

export function ComingSoonDialog({ open, onClose, feature }: ComingSoonDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-sm rounded-sm border-border/50 bg-card font-mono">
        <DialogHeader className="items-center text-center gap-3">
          <div className="h-12 w-12 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center shadow-[0_0_18px_rgba(0,255,255,0.2)]">
            <Radio className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="font-mono uppercase tracking-widest text-base">
            Coming Soon
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
            {feature
              ? <><span className="text-foreground font-medium">{feature}</span> is currently under development.</>
              : 'This feature is currently under development.'}
            {' '}Check back soon.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
