export type PageRoute =
  | 'coaches'
  | 'blogs'
  | 'products'
  | 'courses'
  | 'events'
  | 'communities'
  | 'booking';

export type CoachingDiscipline =
  | 'Life'
  | 'Personal Development'
  | 'Business'
  | 'Leadership';

export type SessionType = 'discovery' | 'mind-reset';

export interface Coach {
  id: string;
  name: string;
  role: string;
  discipline: CoachingDiscipline;
  secondaryDisciplines: CoachingDiscipline[];
  yearsExperience: number;
  priceMin: number;
  priceMax: number;
  country: string;
  city: string;
  timezone: string;
  languages: string[];
  portraitUrl?: string;
  monogram: string;
  accentVariant: 'rose' | 'crimson' | 'blush';
  thesis: string;
  bio: string;
  credentials: string[];
  outcomes: string[];
  mindResetFocus: string;
  availableDays: number[];
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: CoachingDiscipline;
  authorId: string;
  authorName: string;
  publishedDate: string;
  readTime: string;
  featured?: boolean;
  excerpt: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export interface DigitalProduct {
  id: string;
  title: string;
  format: 'Workbook' | 'Templates' | 'Audio' | 'Deck';
  category: CoachingDiscipline;
  price: number;
  pagesOrDuration: string;
  description: string;
  includedItems: string[];
  imageUrl?: string;
  coverMotif: 'arch' | 'horizon' | 'grid' | 'circle' | 'lines' | 'botanical';
}

export interface CourseModule {
  number: string;
  title: string;
  duration: string;
  summary: string;
}

export interface OnlineCourse {
  id: string;
  title: string;
  discipline: CoachingDiscipline;
  instructorId: string;
  instructorName: string;
  format: 'Self-Paced' | 'Live Cohort';
  duration: string;
  lessonsCount: number;
  price: number;
  level: string;
  description: string;
  outcomes: string[];
  modules: CourseModule[];
}

export interface CoachingEvent {
  id: string;
  title: string;
  type: 'Workshop' | 'Leadership Salon' | 'Retreat';
  date: string;
  time: string;
  location: string;
  isVirtual: boolean;
  hostId: string;
  hostName: string;
  price: number;
  seatsLeft: number;
  description: string;
}

export interface CommunityCircle {
  id: string;
  name: string;
  focus: CoachingDiscipline;
  launchWindow: string;
  cadence: string;
  hostId: string;
  hostName: string;
  memberLimit: number;
  waitlistCount: number;
  monthlyDues: number;
  description: string;
  pillars: string[];
}

export interface CartItem {
  id: string;
  kind: 'product' | 'course';
  title: string;
  subtitle: string;
  price: number;
  quantity: number;
}

export interface BookingRecord {
  id: string;
  sessionType: SessionType;
  coachId: string;
  coachName: string;
  dateLabel: string;
  timeSlot: string;
  timezone: string;
  clientName: string;
  clientEmail: string;
  focusNotes: string;
  recurringWeekly: boolean;
  createdAt: string;
}
