import domainWebImg from '../assets/domain-web.jpg';
import domainAiImg from '../assets/domain-ai.jpg';
import domainUiuxImg from '../assets/domain-uiux.jpg';
import domainCpImg from '../assets/domain-cp.jpg';
import clubSeminarMentor from '../assets/club-seminar-mentor.jpg';
import clubRecruitmentPanel from '../assets/club-recruitment-panel.jpg';
import clubAudienceSession from '../assets/club-audience-session.jpg';
import clubAiQuiz from '../assets/club-ai-quiz.jpg';
import clubInterview1 from '../assets/club-interview-1.jpg';
import clubInterview2 from '../assets/club-interview-2.jpg';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'domains', label: 'Domains' },
  { id: 'about', label: 'About' },
  { id: 'events', label: 'Events' },
  { id: 'recruitment', label: 'Moments' },
  { id: 'contact', label: 'Contact' },
];

export const TECHNICAL_DOMAINS = [
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Build for the Web.',
    icon: 'code',
    image: domainWebImg,
    description:
      'From responsive interfaces to scalable full-stack platforms, members architect fast, accessible web products for campus and industry challenges.',
    stack: ['React', 'Vite', 'Next.js', 'Node.js', 'Tailwind / CSS', 'REST & GraphQL'],
    schedule: 'Every Wednesday • 5:00 PM • CSE Lab',
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    subtitle: 'Build Intelligent Solutions.',
    icon: 'brain',
    image: domainAiImg,
    description:
      'Hands-on exploration of machine learning pipelines, regression & classification models, computer vision, and modern generative AI workflows.',
    stack: ['Python', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'LLM Workflows'],
    schedule: 'Every Thursday • 5:00 PM • Seminar Hall',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    subtitle: 'Design Better.',
    icon: 'palette',
    image: domainUiuxImg,
    description:
      'Craft bold visual systems, interactive prototypes, and human-centered interfaces—powering flagship sprints like UI Pirates under AVYAKT 5.0.',
    stack: ['Figma', 'Penpot', 'Framer', 'Design Systems', 'Prototyping'],
    schedule: 'Every Friday • 4:30 PM • Innovation Studio',
  },
  {
    id: 'cp',
    title: 'Competitive Programming',
    subtitle: 'Code Stronger.',
    icon: 'trophy',
    image: domainCpImg,
    description:
      'Sharpen algorithmic thinking, data structures, and problem-solving speed through weekly coding ladders and peer-mentored contest drills.',
    stack: ['C++', 'Java', 'Python', 'DSA', 'Graph & DP Drills'],
    schedule: 'Every Saturday • 10:30 AM • Lab 204',
  },
];

export const CLUB_STATS = [
  {
    id: 'members',
    value: '200+',
    label: 'Active Members',
    icon: 'users',
  },
  {
    id: 'workshops',
    value: '15+',
    label: 'Workshops',
    icon: 'calendar',
  },
  {
    id: 'projects',
    value: '10+',
    label: 'Projects',
    icon: 'trophy',
  },
];

export const UPCOMING_EVENTS = [
  {
    id: 'future-of-ai',
    day: '24',
    month: 'APR',
    title: 'Tech Talk: The Future of AI',
    venue: 'Seminar Hall, CSE Dept.',
    time: '5:00 PM',
    tag: 'KEYNOTE',
    summary:
      'Exploring intelligent systems, applied machine learning, and how CSE students can build impactful AI projects from campus.',
    featured: true,
  },
  {
    id: 'ui-pirates',
    day: '02',
    month: 'MAY',
    title: 'UI Pirates — AVYAKT 5.0 Design Sprint',
    venue: 'Administrative Block, GIET University',
    time: '4:00 PM',
    tag: 'DESIGN SPRINT',
    summary:
      '60-minute individual UI/UX & AI-augmented prototyping sprint crafting pirate-tech interfaces for Innotech Nexus.',
    featured: false,
  },
  {
    id: 'recruitment-drive',
    day: '14',
    month: 'MAY',
    title: 'Innotech Orientation & Build Lab',
    venue: 'Seminar Hall, Administrative Block',
    time: '4:30 PM',
    tag: 'WORKSHOP',
    summary:
      'Live interactive technical quizzes, domain onboarding, and mentor-guided project team formation for new inductees.',
    featured: false,
  },
];

export const REPO_CLUB_PHOTOS = [
  {
    id: 'mentor-address',
    image: clubSeminarMentor,
    title: 'Faculty Address & Induction',
    tag: 'SEMINAR HALL',
    meta: 'Administrative Block • GIET University, Gunupur',
    caption: 'Opening mentorship briefing introducing Innotech Club vision, domains, and upcoming AVYAKT 5.0 technical tracks.',
  },
  {
    id: 'recruitment-panel',
    image: clubRecruitmentPanel,
    title: 'Innotech Recruitment 2026 Panel',
    tag: 'INTERVIEWS',
    meta: 'Administrative Block • 5:33 PM',
    caption: 'Peer evaluation panel reviewing student portfolios, curiosity, and problem-solving approach during 2026 recruitment.',
  },
  {
    id: 'ai-quiz',
    image: clubAiQuiz,
    title: 'Live AI & ML Interactive Quiz',
    tag: 'AI / ML TRACK',
    meta: 'Seminar Hall • 4:25 PM',
    caption: 'Interactive session testing foundational ML concepts like linear regression alongside faculty and senior coordinators.',
  },
  {
    id: 'student-qa',
    image: clubAudienceSession,
    title: 'Interactive Q&A With Aspirants',
    tag: 'COMMUNITY',
    meta: 'Seminar Hall • 4:19 PM',
    caption: 'Students engaging directly with club coordinators on project tracks, workshops, and collaborative learning.',
  },
  {
    id: 'panel-round-1',
    image: clubInterview1,
    title: 'Technical & Domain Screening',
    tag: 'RECRUITMENT',
    meta: 'Administrative Block • 5:34 PM',
    caption: 'One-on-one discussions matching applicants to Web Development, AI/ML, UI/UX Design, and CP wings.',
  },
  {
    id: 'panel-round-2',
    image: clubInterview2,
    title: 'Core Wing Assessment',
    tag: 'INDUCTION',
    meta: 'Administrative Block • 5:34 PM',
    caption: 'Evaluating teamwork, initiative, and creative drive for the 2026 cohort at GIET University, Rayagada.',
  },
];

export const CLUB_INFO = {
  name: 'Innotech Nexus',
  officialClub: 'Innotech Club',
  tagline: "Pioneering Tomorrow's Tech Today",
  eventSeries: 'AVYAKT 5.0',
  department: 'CSE Department',
  institution: 'GIET University, Gunupur',
  address: 'Administrative Block, GIET Rd, Rayagada, Odisha 765022, India',
};
