import React, { useEffect } from 'react';
import { DutyRosterToolView } from './DutyRosterToolView';

interface DutyRosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onRosterUpdated?: () => void;
}

export const DutyRosterModal: React.FC<DutyRosterModalProps> = ({
  isOpen,
  onClose,
  isDark,
  onRosterUpdated
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Only close the outer roster modal when no nested dialog is open on top
        const dialogs = document.querySelectorAll('[role="dialog"]');
        if (dialogs.length <= 1) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Aylık Asistan Nöbet Çizelgesi"
    >
      <div
        className="w-full max-w-6xl max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <DutyRosterToolView
          isDark={isDark}
          isModal
          onClose={onClose}
          onRosterUpdated={onRosterUpdated}
        />
      </div>
    </div>
  );
};
