// Al-Tajer Digital Color Palette
export const COLORS = {
  electricBlue: '#2563EB',
  softPurple: '#8B5CF6',
  charcoalBlack: '#0F172A',
  darkGray: '#4B5563',
  white: '#FFFFFF',
  lightGray: '#F8FAFC',
  mintGreen: '#10B981',
  alertOrange: '#F97316',
};

export const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop";

export const ICON_OPTIONS = [
  'FileText', 'UserCheck', 'AlertCircle', 'Zap', 'Database', 'ShieldCheck', 'Globe', 'HelpCircle'
];

export const INITIAL_SLIDE: any = {
  id: '1',
  header: 'قدمت على دعم برنامج',
  highlightedHeader: 'ريف السعودية',
  subHeader: 'دليلك الشامل لأسباب رفض الطلب وكيفية تجنبها',
  points: [
    { id: 'p1', icon: 'FileText', title: 'عدم وجود وثيقة العمل الحر' },
    { id: 'p2', icon: 'Zap', title: 'نقص في بيانات دراسة الجدوى' },
    { id: 'p3', icon: 'Database', title: 'المنتج غير وطني' },
    { id: 'p4', icon: 'UserCheck', title: 'عدم تطابق البيانات' },
  ],
  footerImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1000&auto=format&fit=crop',
  primaryColor: COLORS.electricBlue,
  secondaryColor: COLORS.softPurple,
  backgroundColor: COLORS.white,
  textColor: COLORS.charcoalBlack,
};
