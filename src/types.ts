export interface AppColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface HeroContent {
  subtitle: string;
  title: string;
  description: string;
  imageUrl: string;
  primaryCtaText: string;
  secondaryCtaText: string;
}

export interface ClinicStat {
  label: string;
  value: string;
}

export interface BrandPartner {
  name: string;
  logo: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: "facial" | "laser" | "injectables" | "wellness";
  price: string;
  duration: string;
  image: string;
  features: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  publishDate: string;
  readTime: string;
  summary: string;
  content: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "treatments" | "pricing" | "recovery" | "booking";
}

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  dateOfBirth: string;
  gender: string;
  city: string;
  address: string;
  selectedService: string;
  selectedDate: string;
  selectedTime: string;
  notes?: string;
  status: "pending" | "confirmed" | "completed";
  createdAt: string;
}

export interface CMSData {
  colors: AppColors;
  logoText: string;
  hero: HeroContent;
  stats: ClinicStat[];
  services: ServiceItem[];
  pricing: PricingPlan[];
  testimonials: TestimonialItem[];
  blogPosts: BlogPost[];
  team: TeamMember[];
  faqs: FAQItem[];
  contact: {
    address: string;
    phone: string;
    email: string;
    hours: string[];
    mapsEmbedUrl: string;
  };
}
