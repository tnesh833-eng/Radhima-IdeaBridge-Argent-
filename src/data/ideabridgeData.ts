import type { AgentSkill, QuickDetails } from '../types/agent';

export const DEFAULT_SKILLS: AgentSkill[] = [
  {
    id: 'ideas',
    name: 'Project Idea Generator',
    description: 'Brainstorm unique student & hackathon projects with structured Domain, Tech, and Use Case details.',
    tools: ['present_project_idea', 'save_project_idea'],
    examplePrompt: 'Suggest a unique project idea in the Environment domain.',
    enabled: true,
  },
  {
    id: 'sih',
    name: 'SIH Problem Solver',
    description: 'Search Smart India Hackathon problem statements and design practical architectures.',
    tools: ['search_sih_problems', 'present_project_idea'],
    examplePrompt: 'Find an SIH problem in AgriTech or Healthcare and propose a solution.',
    enabled: true,
  },
  {
    id: 'planning',
    name: 'Project Planner & Tasks',
    description: 'Convert project concepts into step-by-step milestone roadmaps and workspace tasks.',
    tools: ['create_project_plan', 'create_task', 'list_tasks'],
    examplePrompt: 'Create a 4-milestone project plan for a Smart Waste Segregation System.',
    enabled: true,
  },
  {
    id: 'events',
    name: 'Hackathons & Events Finder',
    description: 'Discover upcoming hackathons, demo days, and campus tech fests.',
    tools: ['find_hackathons_events', 'schedule_event'],
    examplePrompt: 'Find upcoming hybrid or online hackathons this month.',
    enabled: true,
  },
  {
    id: 'colleges',
    name: 'College & Facility Insights',
    description: 'Look up campus innovation labs, hardware kits, GPU access, and student mentorship programs.',
    tools: ['get_college_insights', 'save_note'],
    examplePrompt: 'Which college facilities offer IoT hardware kits and robotics labs?',
    enabled: true,
  },
];

export const QUICK_ACTION_ROWS = [
  {
    id: 'idea',
    title: 'Generate Project Idea',
    subtitle: 'Domain, tech stack & real-world use cases',
    prompt: 'Suggest a unique project idea in the Environment domain.',
    accent: 'amber',
  },
  {
    id: 'sih',
    title: 'Solve SIH Problem',
    subtitle: 'Analyze official SIH problem statements',
    prompt: 'Pick an impactful SIH problem statement and outline a winning solution.',
    accent: 'gold',
  },
  {
    id: 'stack',
    title: 'Suggest Tech Stack',
    subtitle: 'Frontend, backend, AI & deployment choices',
    prompt: 'Suggest an optimal, student-friendly tech stack for a real-time campus safety app.',
    accent: 'blue',
  },
  {
    id: 'events',
    title: 'Find Hackathons & Events',
    subtitle: 'Upcoming hackathons, tracks & prizes',
    prompt: 'Find upcoming hackathons and tech events I can join soon.',
    accent: 'indigo',
  },
  {
    id: 'colleges',
    title: 'College & Facility Insights',
    subtitle: 'Labs, incubators, hardware & campus support',
    prompt: 'Show college innovation facilities, GPU labs, and maker spaces available.',
    accent: 'teal',
  },
] as const;

export const INITIAL_DEMO_QUICK_DETAILS: QuickDetails = {
  projectTitle: 'Smart Waste Segregation System',
  domain: 'Environment',
  tech: 'Python, OpenCV, IoT, Firebase',
  useCase: 'Colleges, Hostels, Cities',
  summary:
    'A low-cost, AI & IoT based system that automatically identifies, segregates and monitors waste (wet/dry/recyclable) using computer vision.',
};
