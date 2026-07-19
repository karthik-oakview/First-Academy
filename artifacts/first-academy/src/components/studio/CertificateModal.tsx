// ─── CertificateModal ─────────────────────────────────────────────────────────
// Programming Academy completion certificate.
// Prompts for a student name, displays the certificate, and allows printing.

import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, Printer, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CertificateModalProps {
  finalScore:          number;
  totalQuestions:      number;
  totalXP:             number;
  onClose:             () => void;
  /** Override the academy name on the certificate (default: 'Programming Academy') */
  academyTitle?:       string;
  /** Override the certificate body text (default: Programming Academy description) */
  academyDescription?: string;
}

export function CertificateModal({
  finalScore,
  totalQuestions,
  totalXP,
  onClose,
  academyTitle,
  academyDescription,
}: CertificateModalProps) {
  const [name, setName]       = useState('');
  const [submitted, setSubmitted] = useState(false);
  const certRef = useRef<HTMLDivElement>(null);

  const displayName = submitted && name.trim() ? name.trim() : 'FTC Student';
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
  const percent = Math.round((finalScore / totalQuestions) * 100);

  function handlePrint() {
    window.print();
  }

  // Render into a portal on document.body so the print CSS selector
  // `body > *:not(.fa-certificate-portal)` hides everything else correctly.
  return createPortal(
    <>
      {/* Print-specific styles: only show the certificate during print */}
      <style>{`
        @media print {
          body > *:not(.fa-certificate-portal) { display: none !important; }
          .fa-certificate-portal { display: block !important; position: static !important; }
          .fa-cert-backdrop { display: none !important; }
          .fa-cert-actions  { display: none !important; }
          .fa-cert-name-form { display: none !important; }
          .fa-cert-modal {
            position: static !important;
            box-shadow: none !important;
            border: 2px solid #0ff !important;
            width: 100% !important;
            max-width: 100% !important;
          }
        }
      `}</style>

      <div className="fa-certificate-portal fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div
          className="fa-cert-backdrop absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fa-cert-modal relative z-10 w-full max-w-2xl flex flex-col gap-4"
        >

          {/* Name entry (hidden after submit) */}
          {!submitted && (
            <div className="fa-cert-name-form bg-background/95 border border-border/50 rounded-sm p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-primary">
                  Personalise Your Certificate
                </h3>
                <button onClick={onClose} className="text-muted-foreground/50 hover:text-foreground transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && setSubmitted(true)}
                  className={cn(
                    'flex-1 bg-black/30 border border-border/40 rounded-sm px-3 py-2',
                    'font-mono text-sm text-foreground placeholder:text-muted-foreground/30',
                    'focus:outline-none focus:border-primary/50',
                  )}
                  autoFocus
                />
                <button
                  onClick={() => setSubmitted(true)}
                  className="font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-sm bg-primary text-primary-foreground hover:brightness-110 transition-all"
                >
                  Generate
                </button>
              </div>
            </div>
          )}

          {/* Certificate */}
          {submitted && (
            <div ref={certRef} className="bg-[#070b14] border-2 border-primary/60 rounded-sm overflow-hidden shadow-[0_0_60px_rgba(0,220,255,0.15)]">

              {/* Top accent */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />

              <div className="p-8 flex flex-col items-center gap-6 text-center">

                {/* Branding */}
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                    <Wrench className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-mono font-bold text-xl tracking-widest uppercase text-primary">
                    First Academy
                  </span>
                </div>

                {/* Badge */}
                <div className="h-20 w-20 rounded-full border-2 border-primary/60 bg-primary/10 flex items-center justify-center text-5xl shadow-[0_0_40px_rgba(0,220,255,0.2)]">
                  🏆
                </div>

                {/* Certificate copy */}
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-[10px] text-primary/50 uppercase tracking-[0.3em]">
                    Certificate of Completion
                  </p>
                  <h2 className="font-mono text-2xl font-bold uppercase tracking-wider text-primary">
                    {academyTitle ?? 'Programming Academy'}
                  </h2>
                  <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mt-1">
                    This certifies that
                  </p>
                  <p className="font-mono text-2xl font-bold text-foreground/90 tracking-wide mt-1">
                    {displayName}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-2 max-w-sm mx-auto">
                    {academyDescription ?? 'has successfully completed the First Academy Programming track, demonstrating proficiency in FTC Java programming, robot control, and autonomous program design.'}
                  </p>
                </div>

                {/* Stats row */}
                <div className="flex gap-6 flex-wrap justify-center">
                  <div className="flex flex-col items-center gap-1 px-5 py-3 rounded-sm border border-emerald-400/25 bg-emerald-400/5">
                    <span className="font-mono text-xl font-bold text-emerald-400">
                      {percent}%
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                      Final Exam
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground/30">
                      {finalScore}/{totalQuestions} correct
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1 px-5 py-3 rounded-sm border border-primary/25 bg-primary/5">
                    <span className="font-mono text-xl font-bold text-primary">
                      {totalXP}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                      Total XP
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground/30">
                      earned
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col items-center gap-1 pt-2 border-t border-border/20 w-full">
                  <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
                    Issued {today}
                  </p>
                  <p className="font-mono text-[9px] text-muted-foreground/25 uppercase tracking-widest">
                    firstacademy.ftc · Competition Ready
                  </p>
                </div>

              </div>

              {/* Bottom accent */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
            </div>
          )}

          {/* Action bar */}
          {submitted && (
            <div className="fa-cert-actions flex gap-3 justify-end">
              <button
                onClick={() => setSubmitted(false)}
                className="font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-sm border border-border/40 text-muted-foreground hover:text-foreground hover:border-border/70 transition-all"
              >
                Edit Name
              </button>
              <button
                onClick={handlePrint}
                className="font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-sm bg-primary text-primary-foreground hover:brightness-110 transition-all flex items-center gap-2"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
              <button
                onClick={onClose}
                className="font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-sm border border-border/40 text-muted-foreground hover:text-foreground hover:border-border/70 transition-all"
              >
                Close
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </>,
    document.body,
  );
}
