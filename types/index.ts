export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
}

export interface Experience {
  company: string;
  role: string;
  year: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Theme {
  bg: string;
  text: string;
  accent: string;
  accentBg: string;
  border: string;
  borderHover: string;
  muted: string;
  marqueeBg: string;
  marqueeText: string;
  footerBg: string;
  selection: string;
}

export interface CursorPosition {
  x: number;
  y: number;
}
