export type ExperienceMode = "official" | "after-hours";

export type BPSDivision =
  | "Pengolahan & TI"
  | "Statistik Sosial"
  | "Statistik Sosial & Analisis"
  | "Statistik Produksi"
  | "Statistik Produksi & Distribusi"
  | "Neraca & Analisis"
  | "Humas & Diseminasi Statistik"
  | "Subbagian Umum (Keuangan)"
  | "Subbagian Umum (Pengelolaan BMN)"
  | "Umum";

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  instagram?: string;
  portfolio?: string;
  email?: string;
}

export interface Member {
  id: string;
  slug: string;
  name: string;
  nickname: string;
  idBadgeNumber: string;
  division: BPSDivision;
  officialRole: string;
  afterHoursTitle: string;
  university: string;
  major: string;
  hometown: string;
  formalAvatar: string;
  candidAvatar: string;
  officialBio: string;
  afterHoursStory: string;
  highlights: string[];
  skills: string[];
  funFacts: string[];
  quoteOfficial: string;
  quoteAfterHours: string;
  isLeadDeveloper?: boolean;
  socials: SocialLinks;
}

export type ProjectCategory =
  | "Sistem & Web"
  | "Pengolahan Data"
  | "Infografis"
  | "Survei Lapangan";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  division: BPSDivision;
  period: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  techStack: string[];
  metrics: ProjectMetric[];
  contributorSlugs: string[];
  coverAccent: "blue" | "teal" | "amber" | "indigo";
  featured?: boolean;
  deliverableUrl?: string;
}

export interface TimelineEvent {
  id: string;
  phase: string;
  date: string;
  title: string;
  location: string;
  officialSummary: string;
  afterHoursNote: string;
  tags: string[];
}

export interface MemoryPhoto {
  id: string;
  title: string;
  captionOfficial: string;
  captionAfterHours: string;
  date: string;
  location: string;
  category: "Kantor BPS" | "Survei Lapangan" | "Kebersamaan" | "Eksplorasi Karo";
  span: "wide" | "tall" | "square";
  palette: "bps-blue" | "sinabung-mist" | "berastagi-amber" | "night-kabanjahe";
  imageUrl?: string;
}

export interface KaroSpot {
  id: string;
  name: string;
  district: string;
  category: "Kantor" | "Survei" | "Kuliner" | "Landmark";
  coordinates: {
    x: number; // Percentage 0..100 on custom Karo topographic map
    y: number; // Percentage 0..100 on custom Karo topographic map
  };
  latLng: string;
  officialNote: string;
  afterHoursNote: string;
  visitsCount: number;
}

export interface WishEntry {
  id: string;
  sender_name: string;
  role_or_division: string;
  message: string;
  is_approved: boolean;
  created_at: string;
}
