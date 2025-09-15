import { LucideIcon } from "lucide-react";

// Types and Interfaces
export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface Official {
  name: string;
  role: string;
  category: 'maire' | 'adjoint' | 'conseiller';
  photo: string;
  bio: string;
  achievements: string[];
  contact?: string;
  phone?: string;
  mandatStart?: string;
}

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
}

export interface Event {
  date: { day: string; month: string };
  title: string;
  location: string;
  time: string;
  type: string;
  description: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: 'infrastructure' | 'sante' | 'education' | 'economie';
  readTime: string;
  image: string;
  tags: string[];
  views: number;
}

export interface Communication {
  type: 'urgent' | 'info';
  title: string;
  message: string;
  date: string;
  icon: LucideIcon;
}

export interface Partner {
  name: string;
  logo: string;
  type: string;
}

export interface ContactInfo {
  icon: LucideIcon;
  title: string;
  details: string[];
  color: string;
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export interface Statistic {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface Value {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface CategoryFilter {
  id: string;
  label: string;
  count: number;
}

export interface Project {
  title: string;
  budget: string;
  progress: string;
  status: string;
}

export interface EconomicSector {
  icon: string;
  title: string;
  desc: string;
  percentage: string;
}

export interface TourismAttraction {
  icon: string;
  title: string;
  desc: string;
}

export interface CouncilSession {
  date: string;
  type: string;
  agenda: string;
}

export interface CouncilFunction {
  title: string;
  desc: string;
  icon: LucideIcon;
}
