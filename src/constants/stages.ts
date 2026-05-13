import type { LeadStage } from "../types/lead";

export const LEAD_STAGES: readonly LeadStage[] = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal",
  "Won",
  "Lost",
] as const;

export const STAGE_COLORS: Record<LeadStage, { bg: string; text: string; border: string; dot: string }> = {
  New: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
    dot: "bg-blue-400",
  },
  Contacted: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
    dot: "bg-amber-400",
  },
  Qualified: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
    dot: "bg-purple-400",
  },
  Proposal: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
    dot: "bg-cyan-400",
  },
  Won: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
    dot: "bg-emerald-400",
  },
  Lost: {
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/20",
    dot: "bg-red-400",
  },
};

export const STAGE_ICONS: Record<LeadStage, string> = {
  New: "✦",
  Contacted: "📨",
  Qualified: "✓",
  Proposal: "📄",
  Won: "🏆",
  Lost: "✗",
};
