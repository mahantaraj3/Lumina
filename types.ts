import { LucideIcon } from 'lucide-react';

export interface ExpertiseItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectItem {
  title: string;
  category: string;
  tools: string[];
  description: string;
  image?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}
