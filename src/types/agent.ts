export type BuiltInSkillId =
  | 'ideas'
  | 'sih'
  | 'planning'
  | 'events'
  | 'colleges'
  | 'tasks'
  | 'notes';

export type NavTab = 'home' | 'chat' | 'sih' | 'events' | 'saved';

export interface AgentSkill {
  id: string;
  name: string;
  description: string;
  tools: string[];
  examplePrompt: string;
  enabled: boolean;
  isCustom?: boolean;
  customBehavior?: string;
}

export interface QuickDetails {
  projectTitle: string;
  domain: string;
  tech: string;
  useCase: string;
  summary?: string;
}

export interface ToolTrace {
  id: string;
  toolName: string;
  skillId: string;
  args: Record<string, unknown>;
  result: Record<string, unknown>;
  durationMs: number;
  status: 'completed' | 'error';
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  quickDetails?: QuickDetails;
  toolTraces?: ToolTrace[];
  isError?: boolean;
}

export interface ProjectIdea {
  id: string;
  title: string;
  domain: string;
  tech: string;
  useCase: string;
  summary: string;
  savedAt: string;
}

export interface SihProblem {
  id: string;
  code: string;
  title: string;
  domain: string;
  organization: string;
  difficulty: 'Moderate' | 'High';
  description: string;
}

export interface HackathonEvent {
  id: string;
  title: string;
  dateRange: string;
  mode: 'In-Person' | 'Hybrid' | 'Online';
  location: string;
  prizePool: string;
  tracks: string;
}

export interface CollegeInsight {
  id: string;
  campus: string;
  facility: string;
  focus: string;
  accessNotes: string;
}

export interface TaskItem {
  id: string;
  title: string;
  dueTime?: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  createdAt: string;
}

export interface NoteItem {
  id: string;
  title: string;
  body: string;
  category: string;
  updatedAt: string;
}

export interface AgendaEvent {
  id: string;
  title: string;
  timeSlot: string;
  location?: string;
  notes?: string;
}

export interface MessageDraft {
  id: string;
  recipient: string;
  channel: 'SMS' | 'Email' | 'WhatsApp';
  subject?: string;
  body: string;
  createdAt: string;
}

export interface DeviceSettings {
  wifi: boolean;
  doNotDisturb: boolean;
  focusMode: boolean;
  bluetooth: boolean;
  brightness: number;
}

export interface WorkspaceState {
  savedIdeas: ProjectIdea[];
  sihProblems: SihProblem[];
  events: HackathonEvent[];
  colleges: CollegeInsight[];
  tasks: TaskItem[];
  notes: NoteItem[];
  agenda: AgendaEvent[];
  drafts: MessageDraft[];
  device: DeviceSettings;
  activityLog: ToolTrace[];
}
