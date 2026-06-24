export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  videoUrl?: string;
}

export interface Testimonial {
  id: string;
  stars: number;
  author: string;
  event: string;
  text: string;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: string[];
}

export interface Inquiry {
  id: string;
  timestamp: string;
  status: 'pending' | 'reviewed';
  name: string;
  phone: string;
  eventType: string;
  eventDate?: string;
  guestCount?: string;
  budget?: string;
  vision: string;
  aiPlanned?: boolean;
  aiThemeName?: string;
}

export interface SettingsData {
  title: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
  googleRating: string;
  yearsExperience: string;
  eventsCompleted: string;
  heroTitle: string;
  heroSubtitle: string;
  logo_url?: string;
  logo_dark_url?: string;
  logo_animated_url?: string;
  logo_3d_video_url?: string;
  logo_intro_disabled?: boolean;
  hero_video_url?: string;
  hero_video_mobile_url?: string;
  hero_video_autoplay?: boolean;
  hero_video_disabled?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  role: 'super_admin' | 'admin' | 'visitor';
  created_at: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  category: string;
  size: string;
  created_at: string;
}

export interface DbData {
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  services: Service[];
  inquiries: Inquiry[];
  settings: SettingsData;
  isSupabaseConfigured?: boolean;
  supabaseUrl?: string;
  user?: UserProfile | null;
  media?: MediaItem[];
  categories?: any[];
  faqs?: any[];
}
