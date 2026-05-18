import { Project, Skill, Experience, NavLink } from '@/types';

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI Content Studio',
    description: 'A full-stack platform for generating, editing, and publishing AI-powered content at scale. Built with real-time collaboration features and advanced text processing.',
    tags: ['React', 'Node.js', 'OpenAI', 'PostgreSQL', 'WebSocket'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #7c5cfc, #5c9cfc)',
  },
  {
    id: '2',
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive analytics dashboard for e-commerce businesses. Real-time data visualization, inventory management, and customer insights.',
    tags: ['Vue.js', 'D3.js', 'FastAPI', 'Redis'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #4ecca3, #2e9f7a)',
  },
  {
    id: '3',
    title: 'DevCollab',
    description: 'A developer collaboration tool with code review, live coding sessions, and integrated project management. Supports 20+ languages.',
    tags: ['Next.js', 'TypeScript', 'Socket.io', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #f7c948, #e07c24)',
  },
  {
    id: '4',
    title: 'CloudSync CLI',
    description: 'A powerful CLI tool for syncing files across multiple cloud providers with version control and conflict resolution.',
    tags: ['Go', 'AWS S3', 'GCP', 'Azure'],
    githubUrl: '#',
    featured: false,
    gradient: 'linear-gradient(135deg, #fc5c7d, #6a3093)',
  },
  {
    id: '5',
    title: 'HealthTrack Mobile',
    description: 'A cross-platform health tracking app with wearable integration, custom workout plans, and nutrition logging.',
    tags: ['React Native', 'Expo', 'GraphQL', 'Firebase'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    gradient: 'linear-gradient(135deg, #56ccf2, #2f80ed)',
  },
  {
    id: '6',
    title: 'FinBot Advisor',
    description: 'An AI-powered financial advisor chatbot offering personalized investment insights and portfolio analysis.',
    tags: ['Python', 'LangChain', 'React', 'PostgreSQL'],
    githubUrl: '#',
    featured: false,
    gradient: 'linear-gradient(135deg, #a8edea, #fed6e3)',
  },
];

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 85, category: 'frontend' },
  { name: 'CSS / Sass', level: 88, category: 'frontend' },
  { name: 'Vue.js', level: 75, category: 'frontend' },
  { name: 'Node.js', level: 88, category: 'backend' },
  { name: 'Python', level: 80, category: 'backend' },
  { name: 'PostgreSQL', level: 78, category: 'backend' },
  { name: 'GraphQL', level: 82, category: 'backend' },
  { name: 'Go', level: 65, category: 'backend' },
  { name: 'Docker', level: 85, category: 'tools' },
  { name: 'Git / CI/CD', level: 90, category: 'tools' },
  { name: 'AWS', level: 72, category: 'tools' },
  { name: 'Figma', level: 80, category: 'tools' },
];

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Senior Frontend Engineer',
    company: 'Nexus Labs',
    period: '2022 – Present',
    description: [
      'Led redesign of core product UI, improving user engagement by 40%.',
      'Architected a micro-frontend system serving 500K+ monthly active users.',
      'Mentored a team of 5 junior engineers and established code review standards.',
    ],
    current: true,
  },
  {
    id: '2',
    role: 'Full-Stack Developer',
    company: 'Orion Digital',
    period: '2020 – 2022',
    description: [
      'Built and shipped 8 client projects from MVP to production.',
      'Reduced API response time by 60% through caching and query optimization.',
      'Integrated third-party APIs including Stripe, Twilio, and various auth providers.',
    ],
    current: false,
  },
  {
    id: '3',
    role: 'Junior Web Developer',
    company: 'Pixel & Code Studio',
    period: '2018 – 2020',
    description: [
      'Developed responsive marketing websites for 20+ clients.',
      'Maintained and extended legacy PHP/WordPress codebases.',
      'Collaborated with designers to implement pixel-perfect UI from Figma mockups.',
    ],
    current: false,
  },
];
