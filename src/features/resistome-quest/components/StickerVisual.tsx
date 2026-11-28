import React, { useState } from 'react';
import {
  Briefcase,
  DoorOpen,
  Eye,
  HelpCircle,
  KeyRound,
  Lightbulb,
  Lock,
  Microscope,
  Package,
  Scissors,
  Shield,
  Sparkles,
  Thermometer,
  XCircle,
} from 'lucide-react';
import { ClueItem } from '../game-engine/types';

export const StickerIcon: React.FC<{ icon: ClueItem['stickerIcon']; className?: string }> = ({
  icon,
  className = 'h-5 w-5',
}) => {
  switch (icon) {
    case 'parcel':
      return <Package className={className} />;
    case 'petri':
      return <Sparkles className={className} />;
    case 'microscope':
      return <Microscope className={className} />;
    case 'thermo':
      return <Thermometer className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'lock':
      return <Lock className={className} />;
    case 'key':
      return <KeyRound className={className} />;
    case 'scissors':
      return <Scissors className={className} />;
    case 'door':
      return <DoorOpen className={className} />;
    case 'satchel':
      return <Briefcase className={className} />;
  }
};

export type EpistemicVisualType = 'seen' | 'likely' | 'unsure' | 'doesnt_fit';

export const EpistemicBadge: React.FC<{
  type: EpistemicVisualType;
  label: string;
}> = ({ type, label }) => {
  const styles: Record<EpistemicVisualType, { bg: string; icon: React.ReactNode }> = {
    seen: {
      bg: 'bg-[#D8EFE6] text-[#2C6165]',
      icon: <Eye className="h-3.5 w-3.5 shrink-0" />,
    },
    likely: {
      bg: 'bg-[#FBE192]/75 text-[#6D4D14]',
      icon: <Lightbulb className="h-3.5 w-3.5 shrink-0" />,
    },
    unsure: {
      bg: 'bg-[#DCD6EC] text-[#393752]',
      icon: <HelpCircle className="h-3.5 w-3.5 shrink-0" />,
    },
    doesnt_fit: {
      bg: 'bg-[#FFE3CC] text-[#A24332]',
      icon: <XCircle className="h-3.5 w-3.5 shrink-0" />,
    },
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold ${styles[type].bg}`}>
      {styles[type].icon}
      <span>{label}</span>
    </span>
  );
};

export const ScienceTermChip: React.FC<{
  term: string;
  plainHint: string;
  badgeLabel: string;
}> = ({ term, plainHint, badgeLabel }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        setRevealed((r) => !r);
      }}
      className="rq-pressable inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#3F8286]/35 bg-[#D8EFE6]/65 px-3 py-1 text-xs font-bold text-[#2C6165] hover:bg-[#D8EFE6]"
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D16552]" />
      <span>{revealed ? `${term} - ${plainHint}` : `${badgeLabel}: ${term}`}</span>
    </button>
  );
};
