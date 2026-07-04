export interface Service {
  id: string;
  title: string;
  category: 'hair' | 'skin' | 'bridal' | 'spa' | 'nails';
  description: string;
  keyBenefits: string[];
  duration: string;
  suitableFor: string;
  afterCare: string;
  price: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: 'Manager' | 'Senior Hair Stylist' | 'Hair Color Specialist' | 'Makeup Artist' | 'Skincare Expert' | 'Spa Therapist' | 'Nail Technician';
  experienceYears: number;
  specializations: string[];
  achievements: string[];
  bio: string;
  personalIntro: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  serviceReceived: string;
  date: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  metaDescription: string;
  featuredImage: string;
  imageSuggestion: string;
  summary: string;
  content: string[]; // multi-paragraph summary
  category: string;
  readingTime: string;
  cta: string;
  publishedDate: string;
  author: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'appointments' | 'bridal' | 'treatments' | 'spa' | 'policies-payments';
}

export interface MembershipTier {
  id: string;
  name: string;
  price: string;
  billing: string;
  benefits: string[];
  icon: string;
}

export interface LuxuryPackage {
  id: string;
  name: string;
  price: string;
  servicesIncluded: string[];
  description: string;
  idealFor: string;
}

export interface GiftVoucherTemplate {
  id: string;
  theme: 'gold' | 'rose-gold' | 'emerald' | 'platinum';
  bgColor: string;
  textColor: string;
  borderColor: string;
}

export interface SEOConfig {
  title: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  canonicalUrl: string;
  imageAltText: string;
  schemaMarkup: Record<string, any>;
}
