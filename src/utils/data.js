import {
  FiCode,
  FiGlobe,
  FiSmartphone,
  FiCpu,
  FiCloud,
  FiPenTool,
  FiShare2,
  FiLayers,
} from 'react-icons/fi'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const CORE_VALUES = [
  {
    title: 'Precision',
    description: 'Every line of code is deliberate. We engineer for correctness first, elegance second.',
  },
  {
    title: 'Transparency',
    description: 'Clear timelines, honest estimates, and open communication from kickoff to launch.',
  },
  {
    title: 'Partnership',
    description: 'We build alongside you, not just for you — your goals become our engineering roadmap.',
  },
  {
    title: 'Craft',
    description: 'We sweat the details others skip: performance, accessibility, and long-term maintainability.',
  },
]

export const SERVICES = [
  {
    icon: FiCode,
    title: 'Custom Software Development',
    description:
      'Bespoke platforms engineered around your exact workflows — from internal tools to enterprise-grade systems.',
    tags: ['.NET', 'Node.js', 'Microservices'],
  },
  {
    icon: FiGlobe,
    title: 'Web Development',
    description:
      'Fast, accessible, SEO-ready web applications built on modern frameworks and clean architecture.',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: FiSmartphone,
    title: 'Mobile App Development',
    description:
      'Native-feeling iOS and Android apps from a single codebase, tuned for performance and offline resilience.',
    tags: ['React Native', 'Flutter', 'Swift'],
  },
  {
    icon: FiCpu,
    title: 'AI Solutions',
    description:
      'From predictive models to LLM-powered copilots — we turn your data into a measurable advantage.',
    tags: ['LLMs', 'ML Ops', 'Computer Vision'],
  },
  {
    icon: FiCloud,
    title: 'Cloud Solutions',
    description:
      'Scalable, secure infrastructure on AWS, Azure, or GCP with CI/CD pipelines built for zero-downtime releases.',
    tags: ['AWS', 'Azure', 'Kubernetes'],
  },
  {
    icon: FiPenTool,
    title: 'UI/UX Design',
    description:
      'Interfaces designed around real user behavior — wireframes, prototypes, and design systems that scale.',
    tags: ['Figma', 'Design Systems', 'Prototyping'],
  },
  {
    icon: FiShare2,
    title: 'API Development',
    description:
      'Robust, documented, versioned APIs that connect your products, partners, and platforms securely.',
    tags: ['REST', 'GraphQL', 'gRPC'],
  },
  {
    icon: FiLayers,
    title: 'ERP & CRM Systems',
    description:
      'Purpose-built ERP and CRM platforms that unify operations, sales, and customer data in one place.',
    tags: ['Workflow Automation', 'Reporting', 'Integrations'],
  },
]

export const STATS = [
  { label: 'Projects Completed', value: 240, suffix: '+' },
  { label: 'Happy Clients', value: 180, suffix: '+' },
  { label: 'Years of Experience', value: 9, suffix: '+' },
  { label: 'Client Satisfaction', value: 98, suffix: '%' },
  { label: 'Fast Delivery Rate', value: 95, suffix: '%' },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We study your business, users, and goals to define what success actually looks like.',
  },
  {
    number: '02',
    title: 'Planning',
    description: 'Scope, architecture, and milestones are mapped into a clear, realistic roadmap.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Wireframes and high-fidelity UI are crafted and validated before a single line of code is written.',
  },
  {
    number: '04',
    title: 'Development',
    description: 'Engineers build in focused sprints with continuous integration and regular demos.',
  },
  {
    number: '05',
    title: 'Testing',
    description: 'Manual and automated QA across devices, browsers, and edge cases — nothing ships untested.',
  },
  {
    number: '06',
    title: 'Deployment',
    description: 'Zero-downtime releases with monitoring, rollback plans, and production-grade infrastructure.',
  },
  {
    number: '07',
    title: 'Support',
    description: 'Ongoing maintenance, monitoring, and iteration long after launch day.',
  },
]

export const PORTFOLIO = [
  {
    title: 'FinFlow — Digital Banking Platform',
    category: 'FinTech · Web & Mobile',
    description:
      'A unified banking experience with real-time transaction insights, budgeting tools, and biometric security.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'MedGrid — Hospital Management System',
    category: 'Healthcare · Enterprise',
    description:
      'End-to-end patient records, scheduling, and billing system deployed across a 12-hospital network.',
    stack: ['.NET Core', 'React', 'SQL Server', 'Azure'],
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'CartNova — Headless E-Commerce Suite',
    category: 'Retail · Web Platform',
    description:
      'A headless commerce backend powering 40+ storefronts with sub-second checkout performance.',
    stack: ['Next.js', 'GraphQL', 'Stripe', 'Kubernetes'],
    image:
      'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'RouteIQ — AI Logistics Optimizer',
    category: 'Logistics · AI Solution',
    description:
      'Machine-learning route optimization that cut fuel costs by 23% across a 500-vehicle fleet.',
    stack: ['Python', 'TensorFlow', 'FastAPI', 'GCP'],
    image:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Vantage CRM — Sales Intelligence Suite',
    category: 'SaaS · CRM',
    description:
      'A custom CRM with predictive lead scoring, pipeline automation, and real-time team dashboards.',
    stack: ['React', 'NestJS', 'MongoDB', 'Redis'],
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Skyline ERP — Manufacturing Resource Planner',
    category: 'Manufacturing · ERP',
    description:
      'An ERP system unifying inventory, procurement, and production scheduling for a regional manufacturer.',
    stack: ['.NET Core', 'Angular', 'SQL Server', 'Azure'],
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Sarah Whitfield',
    role: 'COO, Meridian Retail Group',
    quote:
      'Nexacy rebuilt our entire e-commerce backend in three months. Checkout speed improved dramatically and our dev team finally has a codebase they trust.',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'David Kern',
    role: 'CEO, Northfield Logistics',
    quote:
      'The AI routing engine they built paid for itself within the first quarter. Their engineers actually understood our operational constraints, not just the algorithm.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Amara Okafor',
    role: 'Head of Product, Lumen Health',
    quote:
      'From discovery to deployment, communication was outstanding. They caught edge cases in our patient workflow we hadn\u2019t even considered.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'James Torres',
    role: 'Founder, Vantage Analytics',
    quote:
      'We\u2019ve worked with three agencies before Nexacy. None matched their engineering rigor or their eye for design.',
    avatar: 'https://randomuser.me/api/portraits/men/54.jpg',
  },
  {
    name: 'Priya Nathan',
    role: 'VP Engineering, Cascade Financial',
    quote:
      'Our legacy banking platform was a liability. Nexacy modernized it without a single day of downtime for our customers.',
    avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
  },
  {
    name: 'Michael Ansah',
    role: 'Operations Director, Skyline Manufacturing',
    quote:
      'The ERP system they delivered replaced four disconnected tools with one. Our floor managers actually enjoy using it now.',
    avatar: 'https://randomuser.me/api/portraits/men/76.jpg',
  },
]

export const FAQS = [
  {
    question: 'What industries does Nexacy Technologies work with?',
    answer:
      'We work across fintech, healthcare, logistics, retail, manufacturing, and SaaS — building software tailored to the regulatory and operational needs of each sector.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines vary by scope. A focused MVP can launch in 6–8 weeks, while enterprise platforms typically run 4–9 months. We define a clear milestone plan during the Planning phase.',
  },
  {
    question: 'Do you work with startups or only enterprise clients?',
    answer:
      'Both. We have dedicated engagement models for early-stage startups needing a fast MVP and for enterprises needing long-term platform partners.',
  },
  {
    question: 'What is your pricing model?',
    answer:
      'We offer fixed-price quotes for well-defined projects and time-and-materials engagements for ongoing or evolving work. You will always get a transparent estimate before we begin.',
  },
  {
    question: 'Will I own the source code and intellectual property?',
    answer:
      'Yes. Upon final payment, you receive full ownership of all source code, designs, and documentation produced for your project.',
  },
  {
    question: 'Do you provide post-launch support and maintenance?',
    answer:
      'Yes, every project includes a support window after launch, and we offer ongoing maintenance retainers for ongoing monitoring, updates, and feature iteration.',
  },
  {
    question: 'Can you work with our existing in-house development team?',
    answer:
      'Absolutely. We regularly integrate with in-house teams, acting as an extension of your engineering organization rather than a separate silo.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer:
      'Our core stack includes React, Next.js, Node.js, .NET Core, Python, and cloud platforms like AWS, Azure, and GCP, alongside modern AI/ML tooling.',
  },
  {
    question: 'How do you ensure the security of our data and systems?',
    answer:
      'We follow secure-by-design principles: encrypted data at rest and in transit, role-based access control, regular audits, and compliance alignment with standards like SOC 2 and GDPR where applicable.',
  },
  {
    question: 'How do we get started with a project?',
    answer:
      'Simply fill out the contact form below or book a discovery call. We will respond within one business day to schedule an initial consultation.',
  },
  {
    question: 'Do you sign NDAs before discussing project details?',
    answer:
      'Yes, we are happy to sign a mutual NDA before any detailed discussion to protect your confidential business information.',
  },
]

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'FiLinkedin' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'FiTwitter' },
  { label: 'GitHub', href: 'https://github.com', icon: 'FiGithub' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'FiInstagram' },
]

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title)

export const BUDGET_OPTIONS = [
  'Under $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
]

export const COUNTRY_OPTIONS = [
  'United States',
  'United Kingdom',
  'Canada',
  'Pakistan',
  'United Arab Emirates',
  'Australia',
  'Germany',
  'Saudi Arabia',
  'Singapore',
  'Other',
]
