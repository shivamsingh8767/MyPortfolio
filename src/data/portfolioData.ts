import { PortfolioData, NavItem } from '../types/portfolio';

export const navigationItems: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const portfolioData: PortfolioData = {
  name: 'Shivam Singh',
  tagline: 'Software Developer & Web Developer',
  subtitle: 'Building modern web experiences, intelligent software solutions, and innovative digital products.',
  status: 'Open for opportunities & collaborations',
  location: 'India',
  aboutText:
    'I am a developer focused on building modern web applications, AI-powered solutions and practical software projects. I enjoy turning real-world problems into useful digital products and experimenting with emerging technologies.',
  primaryFocus: [
    'Software Development',
    'Web Development',
    'Full-Stack Development',
    'AI-powered Applications',
    'Problem Solving',
    'Modern UI/UX Implementation',
  ],
  journey: [
    {
      title: 'Sanrakshak',
      type: 'AI-powered Infrastructure Accountability Platform',
      description:
        'An AI-powered infrastructure lifecycle and accountability platform designed to help identify, track and manage public infrastructure problems while improving transparency and accountability.',
      tags: ['AI / Computer Vision', 'Full-Stack Web', 'Lifecycle Tracking'],
    },
    {
      title: 'SAHAYAK AI',
      type: 'Smart Doctor Queue Management System',
      description:
        'Smart doctor queue management system inspired by IRCTC, using AI to make hospital/doctor queue management more organized and accessible.',
      tags: ['AI & Smart Queues', 'Healthcare Tech', 'Web Application'],
    },
    {
      title: 'FloodLens',
      type: 'Flood Analysis & Situational Technology Project',
      description:
        'A technology-driven project focused on helping analyze and understand flood-related situations using software and data-driven approaches.',
      tags: ['Data Analytics', 'Python', 'Situational Intelligence'],
    },
    {
      title: 'Exoplanet Discovery & Tracking',
      type: 'Astronomy & Data-driven Computational Project',
      description:
        'A project focused on discovering, analyzing and tracking exoplanets using astronomical data and computational techniques.',
      tags: ['Astronomical Data', 'Computational Techniques', 'Interactive WebGL'],
    },
    {
      title: 'Habitable Zone Tracking for Planets',
      type: 'Planetary Habitable Zone & Astrobiology Analysis',
      description:
        'An astronomy-focused project for analyzing planetary systems and tracking whether planets fall within the habitable zone, helping explore potential conditions for life.',
      tags: ['Astronomy & Science', 'Planetary Habitability', 'Data Visualization'],
    },
  ],
  skills: [
    { name: 'React', tag: 'React', category: 'frontend' },
    { name: 'JavaScript', tag: 'JS', category: 'languages' },
    { name: 'Python', tag: 'Py', category: 'languages' },
    { name: 'Node.js', tag: 'Node', category: 'backend' },
    { name: 'Freelancing', tag: 'Free', category: 'tools' },
    { name: 'Git & GitHub', tag: 'Git', category: 'tools' },
    { name: 'MongoDB', tag: 'Mongo', category: 'backend' },
    { name: 'MySQL', tag: 'SQL', category: 'backend' },
    { name: 'C / C++', tag: 'C++', category: 'languages' },
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'Email', url: 'mailto:dynamoshiv@gmail.com', icon: 'mail' },
  ],
};
