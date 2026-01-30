import { Theme } from '@/types';

// Acid Swiss Palette: Void Black (#050505), Off-White (#EAEAEA), Acid Green (#CCFF00)
export const getTheme = (): Theme => ({
  bg: "bg-[#050505]",
  text: "text-[#EAEAEA]",
  accent: "text-[#CCFF00]",
  accentBg: "bg-[#CCFF00]",
  border: "border-[#EAEAEA]/10",
  borderHover: "hover:border-[#CCFF00]",
  muted: "opacity-60",
  marqueeBg: "bg-[#CCFF00]",
  marqueeText: "text-[#050505]",
  footerBg: "bg-[#050505]",
  selection: "selection:bg-[#CCFF00] selection:text-[#050505]"
});
