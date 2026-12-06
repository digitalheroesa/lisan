import { EducationLevelCategory, AppTheme } from '../types';

export interface ThemeConfig {
  id: AppTheme;
  nameAr: string;
  nameEn: string;
  badgeLabel: string;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  cardHoverBorder: string;
  accentColor: string; // Tailwind color class or hex
  accentTextColor: string;
  accentBgColor: string;
  buttonPrimary: string;
  buttonSecondary: string;
  fontHeading: string;
  badgeStyle: string;
}

export const themes: Record<EducationLevelCategory, ThemeConfig> = {
  primary: {
    id: 'primary',
    nameAr: 'المرحلة الابتدائية (Fun & Playful)',
    nameEn: 'Primary School',
    badgeLabel: '🌱 الطور الابتدائي والتأسيسي',
    bgGradient: 'from-[#0b0c0a] via-[#10130e] to-[#060805]',
    cardBg: 'bg-[#11160f]/90',
    cardBorder: 'border-amber-500/30',
    cardHoverBorder: 'hover:border-amber-400',
    accentColor: '#f59e0b', // Amber / Sunshine
    accentTextColor: 'text-amber-400',
    accentBgColor: 'bg-amber-500/10',
    buttonPrimary: 'bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-black font-extrabold shadow-lg shadow-amber-500/20',
    buttonSecondary: 'bg-[#161f14] border border-amber-500/30 text-amber-300 hover:bg-[#1f2c1b]',
    fontHeading: 'font-serif font-black tracking-normal',
    badgeStyle: 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
  },
  middle: {
    id: 'middle',
    nameAr: 'التعليم المتوسط (Interactive & Lively)',
    nameEn: 'Middle School (1AM - 4AM)',
    badgeLabel: '🏫 الطور المتوسط (BEM)',
    bgGradient: 'from-[#080d14] via-[#0b121c] to-[#04070a]',
    cardBg: 'bg-[#0e1622]/90',
    cardBorder: 'border-sky-500/30',
    cardHoverBorder: 'hover:border-orange-400',
    accentColor: '#0ea5e9', // Blue & Orange
    accentTextColor: 'text-sky-400',
    accentBgColor: 'bg-sky-500/10',
    buttonPrimary: 'bg-gradient-to-r from-sky-500 to-orange-500 hover:from-sky-400 hover:to-orange-400 text-white font-bold shadow-lg shadow-sky-500/20',
    buttonSecondary: 'bg-[#101b2b] border border-sky-500/30 text-sky-300 hover:bg-[#182840]',
    fontHeading: 'font-sans font-bold tracking-tight',
    badgeStyle: 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
  },
  secondary: {
    id: 'secondary',
    nameAr: 'التعليم الثانوي (Modern & Royal Blue)',
    nameEn: 'Secondary School (BAC)',
    badgeLabel: '🎯 الطور الثانوي والبكالوريا (BAC)',
    bgGradient: 'from-[#080b18] via-[#0d1226] to-[#050711]',
    cardBg: 'bg-[#0f142b]/90',
    cardBorder: 'border-blue-500/30',
    cardHoverBorder: 'hover:border-amber-400/80',
    accentColor: '#3b82f6', // Royal Blue with Gold highlights
    accentTextColor: 'text-blue-400',
    accentBgColor: 'bg-blue-500/10',
    buttonPrimary: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg shadow-blue-500/25 border border-amber-400/30',
    buttonSecondary: 'bg-[#121938] border border-blue-500/30 text-blue-200 hover:bg-[#1a2552]',
    fontHeading: 'font-sans font-semibold tracking-tight',
    badgeStyle: 'bg-blue-500/20 text-blue-300 border border-blue-400/40'
  },
  university: {
    id: 'university',
    nameAr: 'المستوى الجامعي والأكاديمي (Prestigious Obsidian & Gold)',
    nameEn: 'University & Academic LMD',
    badgeLabel: '🎓 المركز الجامعي بأفلو (MESRS LMD)',
    bgGradient: 'from-[#0a0a09] via-[#0e0d0a] to-[#040404]',
    cardBg: 'bg-[#0d0d0d]/90',
    cardBorder: 'border-[#c5a059]/30',
    cardHoverBorder: 'hover:border-[#c5a059]',
    accentColor: '#c5a059', // Academic Gold
    accentTextColor: 'text-[#c5a059]',
    accentBgColor: 'bg-[#c5a059]/10',
    buttonPrimary: 'bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold shadow-lg shadow-[#c5a059]/20',
    buttonSecondary: 'bg-[#141414] border border-[#2a2a2a] text-[#c5a059] hover:border-[#c5a059] hover:text-white',
    fontHeading: 'font-serif font-bold tracking-tight',
    badgeStyle: 'bg-[#c5a059]/15 text-[#c5a059] border border-[#c5a059]/40'
  }
};

export const getTheme = (levelCategory?: EducationLevelCategory | null): ThemeConfig => {
  if (!levelCategory || !themes[levelCategory]) {
    return themes.university;
  }
  return themes[levelCategory];
};
