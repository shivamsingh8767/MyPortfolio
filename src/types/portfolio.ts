export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'linkedin' | 'instagram' | 'github' | 'mail' | 'dribbble' | 'globe';
}

export interface DevelopmentJourneyItem {
  title: string;
  type: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  tag: string;
  category: 'frontend' | 'backend' | 'languages' | 'tools' | 'development';
}

export interface PortfolioData {
  name: string;
  tagline: string;
  subtitle: string;
  status: string;
  aboutText: string;
  location: string;
  primaryFocus: string[];
  journey: DevelopmentJourneyItem[];
  skills: SkillItem[];
  socials: SocialLink[];
}
