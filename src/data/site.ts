export interface NavItem {
  label: string;
  href: string;
  shortcut: string;
  title: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface MediaGenerationGroup {
  label: string;
  items: string[];
}

export interface AboutCard {
  title: string;
  bullets: string[];
}

export const siteMeta = {
  title: 'Calvin Wong · Software Engineer',
  description:
    'Software Engineer in the San Francisco Bay Area with 10+ years of experience building customer-facing web applications, reusable component libraries, and extensible platforms.',
  url: 'https://calvwng.github.io',
  name: 'Calvin Wong',
  jobTitle: 'Software Engineer',
  location: 'San Francisco Bay Area, CA',
  social: {
    linkedin: 'https://www.linkedin.com/in/calvwng',
    github: 'https://github.com/calvwng',
  },
} as const;

export const navItems: NavItem[] = [
  {
    label: 'Experience',
    href: '#experience',
    shortcut: 'E',
    title: "Press 'E' to jump to Experience",
  },
  {
    label: 'Projects',
    href: '#projects',
    shortcut: 'P',
    title: "Press 'P' to jump to Projects",
  },
  {
    label: 'Skills',
    href: '#skills',
    shortcut: 'S',
    title: "Press 'S' to jump to Skills",
  },
  {
    label: 'About',
    href: '#about',
    shortcut: 'A',
    title: "Press 'A' to jump to About",
  },
  {
    label: 'Contact',
    href: '#contact',
    shortcut: 'C',
    title: "Press 'C' to jump to Contact",
  },
];

export const hero = {
  eyebrow: 'Software Engineer · San Francisco Bay Area, CA',
  name: 'Calvin Wong',
  leadIn:
    'Over 10 years of my career have been spent building customer-facing applications and extensible platforms.',
  body: 'Understanding customers and improving their experiences using data and real user feedback is what drives my work. I specialize in front-end web development where that user connection happens, supported by back-end experience building and integrating services and REST APIs.',
} as const;

export const education = {
  school: 'California Polytechnic State University, San Luis Obispo',
  degree: 'B.S. in Computer Science',
  location: 'San Luis Obispo, CA',
} as const;

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend & Web Architecture',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5 / CSS3',
      'LitJS Web Components',
      'MobX',
      'React.js',
      'Vue.js',
      'Reusable Component Libraries',
    ],
  },
  {
    title: 'Backend & Services',
    items: ['REST APIs', 'Java', 'Spring Boot', 'Node.js', 'PostgreSQL', 'SQL'],
  },
  {
    title: 'Product & Domain Experience',
    items: [
      'Video Web Workflows',
      'Payment Tokenization & Billing UIs',
      'Fraud Mitigation Systems',
      'Trial Sign-Up & Conversion Flows',
      'Cross-Platform Mobile (Cordova / Ionic)',
    ],
  },
  {
    title: 'Engineering & Collaboration',
    items: [
      'Cross-Functional Leadership',
      'Data & User-Driven Iteration',
      'System Extensibility',
      'Git & CI/CD',
      'Unix / Linux Shell',
    ],
  },
];

export const aiTooling: {
  heading: string;
  subtitle: string;
  coding: SkillGroup;
  categories: SkillGroup[];
  mediaGeneration: {
    title: string;
    groups: MediaGenerationGroup[];
  };
} = {
  heading: 'AI Tooling & Ecosystem',
  subtitle:
    'Broad, hands-on experience across agentic coding, knowledge tooling, proactive personal agents, local inference, and generative media.',
  coding: {
    title: 'AI Coding Tools',
    items: [
      'Claude Code',
      'Codex',
      'GitHub Copilot',
      'Google Antigravity',
      'Augment Code',
      'Grok Build (formerly Cursor)',
    ],
  },
  categories: [
    {
      title: 'AI Knowledge Tooling',
      items: ['Claude Cowork', 'Glean', 'M365 Copilot', 'Google NotebookLM'],
    },
    {
      title: 'Personal & Proactive AI Agents',
      items: ['ChatGPT Dot', 'Meta Muse', 'Google Gemini', 'Hermes Agent'],
    },
    {
      title: 'Local AI Experimentation',
      items: ['Ollama', 'LM Studio', 'Google Edge Gallery (Mobile)'],
    },
  ],
  mediaGeneration: {
    title: 'Media Generation AI',
    groups: [
      {
        label: 'Local',
        items: ['ComfyUI', 'InvokeAI'],
      },
      {
        label: 'Proprietary',
        items: ['ChatGPT', 'Google Gemini', 'Adobe Firefly'],
      },
    ],
  },
};

export const about: AboutCard[] = [
  {
    title: 'How I Work',
    bullets: [
      'Whether I am improving everyday experiences for individuals or building extensible platforms for international organizations, I aim to be resourceful, efficient, collaborative, and creative.',
      'I value supportive and collaborative team cultures, resourcefulness, and organization.',
      'My lifelong purpose is simply to learn and apply knowledge to fulfill unmet needs and possibilities with sensibility.',
    ],
  },
  {
    title: 'Perspective & Interests',
    bullets: [
      'What I love most about software engineering is that it is as much a craft as it is technological wizardry that we can apply to enhance quality of life and unlock human capacity.',
      'I have long been in awe of the emerging possibilities of AI, quantum computing, and mixed reality, and I grow increasingly excited to be a part of the ever-changing development of society, technology, science, and culture.',
    ],
  },
];

export const contact = {
  heading: "Let's Connect",
  body: 'Interested in discussing technology or new opportunities? Reach out directly on LinkedIn.',
} as const;
