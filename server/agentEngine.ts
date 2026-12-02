import { FunctionDeclaration, GoogleGenAI, Type, type Content, type Part } from '@google/genai';
import type {
  AgentSkill,
  DeviceSettings,
  ProjectIdea,
  QuickDetails,
  ToolTrace,
  WorkspaceState,
} from '../src/types/agent.ts';

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export class AgentWorkspaceStore {
  private state: WorkspaceState;

  constructor() {
    this.state = this.createInitialState();
  }

  private createInitialState(): WorkspaceState {
    return {
      savedIdeas: [
        {
          id: 'idea_1',
          title: 'Smart Waste Segregation System',
          domain: 'Environment',
          tech: 'Python, OpenCV, IoT, Firebase',
          useCase: 'Colleges, Hostels, Cities',
          summary:
            'A low-cost, AI & IoT based system that automatically identifies, segregates and monitors waste (wet/dry/recyclable) using computer vision.',
          savedAt: '10:24 AM',
        },
        {
          id: 'idea_2',
          title: 'Campus Energy & Peak Load Optimizer',
          domain: 'CleanTech',
          tech: 'React, Node.js, ESP32, Time-Series DB',
          useCase: 'Hostel Blocks, Academic Labs',
          summary:
            'Real-time HVAC and classroom occupancy monitor that flags idle loads and schedules smart power cutoffs.',
          savedAt: '09:40 AM',
        },
      ],
      sihProblems: [
        {
          id: 'sih_1',
          code: 'SIH-1604',
          title: 'Automated Waste Classification & Bin Fill Telemetry for Municipalities',
          domain: 'Environment',
          organization: 'Ministry of Housing & Urban Affairs',
          difficulty: 'Moderate',
          description:
            'Deploy edge-camera classification with ultrasonic bin telemetry to route collection vehicles only when bins exceed threshold capacity.',
        },
        {
          id: 'sih_2',
          code: 'SIH-1642',
          title: 'Multilingual Rural Triage & Symptom Guidance Assistant',
          domain: 'HealthTech',
          organization: 'Ministry of Health & Family Welfare',
          difficulty: 'High',
          description:
            'Voice-first regional language triage companion helping primary health workers assess urgent symptoms offline and sync referrals.',
        },
        {
          id: 'sih_3',
          code: 'SIH-1689',
          title: 'Smart Crop Disease Detection & Precision Irrigation Planner',
          domain: 'AgriTech',
          organization: 'Ministry of Agriculture & Farmers Welfare',
          difficulty: 'Moderate',
          description:
            'Mobile leaf-imaging classifier paired with local weather soil-moisture estimates to prevent blight and reduce water waste.',
        },
        {
          id: 'sih_4',
          code: 'SIH-1711',
          title: 'Accessible Sign-to-Speech Classroom Companion for Hearing-Impaired Students',
          domain: 'EdTech',
          organization: 'Ministry of Education',
          difficulty: 'High',
          description:
            'Low-latency webcam pose recognition converting Indian Sign Language gestures into live lecture captions and audio.',
        },
        {
          id: 'sih_5',
          code: 'SIH-1735',
          title: 'Dynamic Traffic Signal Priority for Emergency Ambulances',
          domain: 'Smart Cities',
          organization: 'Ministry of Road Transport',
          difficulty: 'High',
          description:
            'V2I GPS corridor preemption creating green waves along hospital routes while minimizing cross-street congestion.',
        },
      ],
      events: [
        {
          id: 'evt_1',
          title: 'IdeaBridge National Buildathon',
          dateRange: 'Dec 14 – Dec 15',
          mode: 'Hybrid',
          location: 'Bengaluru & Online',
          prizePool: '$5,000 + Cloud Credits',
          tracks: 'AI Agents, CleanTech, Campus Tools',
        },
        {
          id: 'evt_2',
          title: 'Smart India Hackathon Campus Qualifiers',
          dateRange: 'Dec 21',
          mode: 'In-Person',
          location: 'Central Innovation Auditorium',
          prizePool: 'National Finals Nomination',
          tracks: 'Hardware, Software, Social Impact',
        },
        {
          id: 'evt_3',
          title: 'Open Source Edge AI Sprint',
          dateRange: 'Jan 04 – Jan 05',
          mode: 'Online',
          location: 'Remote',
          prizePool: '$2,500 Grants',
          tracks: 'OpenCV, TinyML, Mobile Robotics',
        },
      ],
      colleges: [
        {
          id: 'col_1',
          campus: 'Central Engineering Block — Maker Lab 204',
          facility: 'IoT & Robotics Hardware Sandbox',
          focus: 'ESP32, Raspberry Pi 5, LiDAR & 3D Printers',
          accessNotes: 'Open Mon–Sat 9:00 AM – 8:00 PM with student ID checkout.',
        },
        {
          id: 'col_2',
          campus: 'IdeaBridge Innovation Hub — Wing B',
          facility: 'AI & Computer Vision Compute Cluster',
          focus: 'NVIDIA A100 nodes, dataset hosting & model benchmarking',
          accessNotes: 'Reserve 4-hour training slots via campus portal.',
        },
        {
          id: 'col_3',
          campus: 'Technology Business Incubator (TBI)',
          facility: 'SIH & Prototype Mentorship Desk',
          focus: 'Pitch reviews, patent filing & seed micro-grants',
          accessNotes: 'Drop-in mentor office hours every Wednesday & Friday 4:00 PM.',
        },
      ],
      tasks: [
        {
          id: 'task_1',
          title: 'Outline SIH-1604 architecture diagram',
          dueTime: '4:00 PM',
          priority: 'high',
          completed: false,
          createdAt: '09:15 AM',
        },
        {
          id: 'task_2',
          title: 'Reserve Maker Lab 204 IoT kit for prototype test',
          dueTime: '5:30 PM',
          priority: 'medium',
          completed: false,
          createdAt: '10:05 AM',
        },
      ],
      notes: [
        {
          id: 'note_1',
          title: 'SIH Pitch Checklist',
          body: 'Lead with hardware BOM cost under $35, live OpenCV accuracy benchmark, and municipal route savings.',
          category: 'SIH',
          updatedAt: '09:30 AM',
        },
      ],
      agenda: [
        {
          id: 'ag_1',
          title: 'SIH Team Brainstorm',
          timeSlot: '3:00 PM - 3:45 PM',
          location: 'Innovation Hub B',
        },
      ],
      drafts: [],
      device: {
        wifi: true,
        doNotDisturb: false,
        focusMode: false,
        bluetooth: true,
        brightness: 78,
      },
      activityLog: [],
    };
  }

  getSnapshot(): WorkspaceState {
    return structuredClone(this.state);
  }

  saveIdea(idea: Omit<ProjectIdea, 'id' | 'savedAt'>): ProjectIdea {
    const existing = this.state.savedIdeas.find(
      (i) => i.title.toLowerCase() === idea.title.trim().toLowerCase()
    );
    if (existing) {
      return existing;
    }
    const created: ProjectIdea = {
      id: createId('idea'),
      title: idea.title.trim(),
      domain: idea.domain.trim() || 'General',
      tech: idea.tech.trim() || 'React, TypeScript, Gemini API',
      useCase: idea.useCase.trim() || 'Students, Campuses',
      summary: idea.summary.trim(),
      savedAt: nowTimeLabel(),
    };
    this.state.savedIdeas.unshift(created);
    return created;
  }

  deleteIdea(id: string): boolean {
    const before = this.state.savedIdeas.length;
    this.state.savedIdeas = this.state.savedIdeas.filter((i) => i.id !== id);
    return this.state.savedIdeas.length < before;
  }

  addTask(title: string, dueTime?: string, priority: 'low' | 'medium' | 'high' = 'medium') {
    const item = {
      id: createId('task'),
      title: title.trim(),
      dueTime: dueTime?.trim() || undefined,
      priority,
      completed: false,
      createdAt: nowTimeLabel(),
    };
    this.state.tasks.unshift(item);
    return item;
  }

  toggleTask(id: string) {
    const found = this.state.tasks.find((t) => t.id === id);
    if (!found) return null;
    found.completed = !found.completed;
    return found;
  }

  deleteTask(id: string): boolean {
    const before = this.state.tasks.length;
    this.state.tasks = this.state.tasks.filter((t) => t.id !== id);
    return this.state.tasks.length < before;
  }

  addNote(title: string, body: string, category = 'General') {
    const note = {
      id: createId('note'),
      title: title.trim(),
      body: body.trim(),
      category: category.trim() || 'General',
      updatedAt: nowTimeLabel(),
    };
    this.state.notes.unshift(note);
    return note;
  }

  deleteNote(id: string): boolean {
    const before = this.state.notes.length;
    this.state.notes = this.state.notes.filter((n) => n.id !== id);
    return this.state.notes.length < before;
  }

  updateDevice(patch: Partial<DeviceSettings>): DeviceSettings {
    if (typeof patch.wifi === 'boolean') this.state.device.wifi = patch.wifi;
    if (typeof patch.doNotDisturb === 'boolean') this.state.device.doNotDisturb = patch.doNotDisturb;
    if (typeof patch.focusMode === 'boolean') this.state.device.focusMode = patch.focusMode;
    if (typeof patch.bluetooth === 'boolean') this.state.device.bluetooth = patch.bluetooth;
    if (typeof patch.brightness === 'number' && !Number.isNaN(patch.brightness)) {
      this.state.device.brightness = Math.max(10, Math.min(100, Math.round(patch.brightness)));
    }
    return { ...this.state.device };
  }

  logTrace(trace: ToolTrace) {
    this.state.activityLog.unshift(trace);
    if (this.state.activityLog.length > 100) {
      this.state.activityLog = this.state.activityLog.slice(0, 100);
    }
  }

  executeTool(
    toolName: string,
    args: Record<string, unknown>,
    customSkills: AgentSkill[]
  ): { skillId: string; output: Record<string, unknown>; quickDetails?: QuickDetails } {
    switch (toolName) {
      case 'present_project_idea': {
        const quickDetails: QuickDetails = {
          projectTitle: String(args.projectTitle || 'Custom Student Project'),
          domain: String(args.domain || 'AI & Software'),
          tech: String(args.tech || 'React, Node.js, Gemini API'),
          useCase: String(args.useCase || 'Colleges, Students'),
          summary: args.summary ? String(args.summary) : undefined,
        };
        return {
          skillId: 'ideas',
          quickDetails,
          output: { presented: true, quickDetails },
        };
      }

      case 'save_project_idea': {
        const saved = this.saveIdea({
          title: String(args.title || 'Untitled Project'),
          domain: String(args.domain || 'General'),
          tech: String(args.tech || 'React, TypeScript'),
          useCase: String(args.useCase || 'Students'),
          summary: String(args.summary || ''),
        });
        return {
          skillId: 'ideas',
          quickDetails: {
            projectTitle: saved.title,
            domain: saved.domain,
            tech: saved.tech,
            useCase: saved.useCase,
            summary: saved.summary,
          },
          output: { saved: true, idea: saved },
        };
      }

      case 'search_sih_problems': {
        const domain = String(args.domain || '').toLowerCase().trim();
        const keyword = String(args.keyword || '').toLowerCase().trim();
        const matches = this.state.sihProblems.filter((p) => {
          const domainOk = !domain || p.domain.toLowerCase().includes(domain);
          const kwOk =
            !keyword ||
            p.title.toLowerCase().includes(keyword) ||
            p.description.toLowerCase().includes(keyword) ||
            p.code.toLowerCase().includes(keyword);
          return domainOk && kwOk;
        });
        return { skillId: 'sih', output: { count: matches.length, problems: matches } };
      }

      case 'create_project_plan': {
        const projectTitle = String(args.projectTitle || 'Project');
        const milestones = Array.isArray(args.milestones)
          ? args.milestones.map((m) => String(m))
          : ['Define scope & architecture', 'Build core prototype', 'Test & benchmark', 'Prepare pitch deck'];
        const createdTasks = milestones
          .slice()
          .reverse()
          .map((m) => this.addTask(`[${projectTitle}] ${m}`, undefined, 'medium'));
        return {
          skillId: 'planning',
          output: { projectTitle, milestonesAdded: createdTasks.length, tasks: createdTasks.reverse() },
        };
      }

      case 'find_hackathons_events': {
        const mode = String(args.mode || '').toLowerCase().trim();
        const matches = this.state.events.filter(
          (e) => !mode || e.mode.toLowerCase().includes(mode) || e.tracks.toLowerCase().includes(mode)
        );
        return { skillId: 'events', output: { count: matches.length, events: matches } };
      }

      case 'get_college_insights': {
        const query = String(args.query || '').toLowerCase().trim();
        const matches = this.state.colleges.filter(
          (c) =>
            !query ||
            c.facility.toLowerCase().includes(query) ||
            c.focus.toLowerCase().includes(query) ||
            c.campus.toLowerCase().includes(query)
        );
        return {
          skillId: 'colleges',
          output: {
            count: matches.length > 0 ? matches.length : this.state.colleges.length,
            facilities: matches.length > 0 ? matches : this.state.colleges,
          },
        };
      }

      case 'create_task': {
        const title = String(args.title || 'Untitled task');
        const dueTime = args.dueTime ? String(args.dueTime) : undefined;
        const rawPriority = String(args.priority || 'medium').toLowerCase();
        const priority =
          rawPriority === 'high' || rawPriority === 'low' ? rawPriority : 'medium';
        const created = this.addTask(title, dueTime, priority);
        return { skillId: 'planning', output: { created, totalTasks: this.state.tasks.length } };
      }

      case 'list_tasks': {
        const status = String(args.status || 'all').toLowerCase();
        const filtered = this.state.tasks.filter((t) => {
          if (status === 'open') return !t.completed;
          if (status === 'completed') return t.completed;
          return true;
        });
        return { skillId: 'planning', output: { count: filtered.length, tasks: filtered } };
      }

      case 'save_note': {
        const note = this.addNote(
          String(args.title || 'Quick Note'),
          String(args.body || ''),
          String(args.category || 'General')
        );
        return { skillId: 'colleges', output: { saved: true, note } };
      }

      case 'schedule_event': {
        const evt = {
          id: createId('ag'),
          title: String(args.title || 'Build Session'),
          timeSlot: String(args.timeSlot || 'TBD'),
          location: args.location ? String(args.location) : undefined,
        };
        this.state.agenda.push(evt);
        return { skillId: 'events', output: { scheduled: true, event: evt } };
      }

      default: {
        const customSkill = customSkills.find(
          (s) => s.isCustom && `custom_${s.id}` === toolName
        );
        if (customSkill) {
          return {
            skillId: customSkill.id,
            output: {
              executed: true,
              skillName: customSkill.name,
              behaviorTemplate: customSkill.customBehavior || customSkill.description,
              inputReceived: args.input ?? '',
            },
          };
        }
        return {
          skillId: 'unknown',
          output: { error: `Tool "${toolName}" is not registered.` },
        };
      }
    }
  }
}

function buildFunctionDeclarations(
  enabledSkillIds: string[],
  customSkills: AgentSkill[]
): FunctionDeclaration[] {
  const declarations: FunctionDeclaration[] = [];

  if (enabledSkillIds.includes('ideas') || enabledSkillIds.includes('sih')) {
    declarations.push(
      {
        name: 'present_project_idea',
        description:
          'Format and attach a structured Quick Details project card (projectTitle, domain, tech, useCase, summary) whenever suggesting a project idea or tech solution.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            projectTitle: { type: Type.STRING, description: 'Clear project title.' },
            domain: { type: Type.STRING, description: 'Domain such as Environment, HealthTech, EdTech.' },
            tech: { type: Type.STRING, description: 'Comma-separated tech stack.' },
            useCase: { type: Type.STRING, description: 'Target environments or users.' },
            summary: { type: Type.STRING, description: '1-2 sentence overview.' },
          },
          required: ['projectTitle', 'domain', 'tech', 'useCase'],
        },
      },
      {
        name: 'save_project_idea',
        description: 'Save a project idea directly to the user Saved Ideas list.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            domain: { type: Type.STRING },
            tech: { type: Type.STRING },
            useCase: { type: Type.STRING },
            summary: { type: Type.STRING },
          },
          required: ['title', 'domain', 'tech', 'useCase', 'summary'],
        },
      }
    );
  }

  if (enabledSkillIds.includes('sih')) {
    declarations.push({
      name: 'search_sih_problems',
      description: 'Search curated Smart India Hackathon (SIH) problem statements.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          domain: { type: Type.STRING, description: 'Optional domain filter.' },
          keyword: { type: Type.STRING, description: 'Optional keyword or SIH code.' },
        },
      },
    });
  }

  if (enabledSkillIds.includes('planning')) {
    declarations.push(
      {
        name: 'create_project_plan',
        description: 'Add a multi-step milestone plan for a project into the user task workspace.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            projectTitle: { type: Type.STRING, description: 'Name of the project.' },
            milestones: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 6 concise actionable milestones.',
            },
          },
          required: ['projectTitle', 'milestones'],
        },
      },
      {
        name: 'create_task',
        description: 'Add a single task to the workspace.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            dueTime: { type: Type.STRING },
            priority: { type: Type.STRING },
          },
          required: ['title'],
        },
      },
      {
        name: 'list_tasks',
        description: 'List tasks from the workspace.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
          },
        },
      }
    );
  }

  if (enabledSkillIds.includes('events')) {
    declarations.push(
      {
        name: 'find_hackathons_events',
        description: 'Find upcoming hackathons, buildathons, and campus tech events.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            mode: { type: Type.STRING, description: 'Optional filter: Hybrid, In-Person, Online, or track.' },
          },
        },
      },
      {
        name: 'schedule_event',
        description: 'Add a hackathon or team session to the user agenda.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            timeSlot: { type: Type.STRING },
            location: { type: Type.STRING },
          },
          required: ['title', 'timeSlot'],
        },
      }
    );
  }

  if (enabledSkillIds.includes('colleges')) {
    declarations.push(
      {
        name: 'get_college_insights',
        description: 'Retrieve college labs, compute clusters, maker spaces, and incubator info.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            query: { type: Type.STRING, description: 'Optional keyword like IoT, GPU, or mentor.' },
          },
        },
      },
      {
        name: 'save_note',
        description: 'Save a study or facility note to the workspace.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            body: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ['title', 'body'],
        },
      }
    );
  }

  for (const custom of customSkills) {
    if (custom.isCustom && enabledSkillIds.includes(custom.id)) {
      declarations.push({
        name: `custom_${custom.id}`,
        description: `${custom.name}: ${custom.description}`,
        parameters: {
          type: Type.OBJECT,
          properties: {
            input: { type: Type.STRING, description: 'Input payload for custom skill.' },
          },
          required: ['input'],
        },
      });
    }
  }

  return declarations;
}

export interface AgentRunInput {
  message: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  enabledSkillIds: string[];
  customSkills: AgentSkill[];
}

function isTransientCapacityError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();
  return (
    lower.includes('503') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('timeout')
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithResilientFallback(
  ai: GoogleGenAI,
  contents: Content[],
  systemInstruction: string,
  declarations: FunctionDeclaration[]
) {
  const modelCandidates = ['gemini-4-hydrogen', 'gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
  const delays = [500, 1000, 0];
  let lastError: unknown;

  for (let attempt = 0; attempt < modelCandidates.length; attempt++) {
    const model = modelCandidates[attempt];
    try {
      return await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          ...(declarations.length > 0 ? { tools: [{ functionDeclarations: declarations }] } : {}),
        },
      });
    } catch (err) {
      lastError = err;
      if (!isTransientCapacityError(err) || attempt === modelCandidates.length - 1) {
        throw err;
      }
      if (delays[attempt] > 0) {
        await sleep(delays[attempt]);
      }
    }
  }

  throw lastError;
}

export async function runAgentTurn(
  store: AgentWorkspaceStore,
  input: AgentRunInput
): Promise<{
  reply: string;
  quickDetails?: QuickDetails;
  toolTraces: ToolTrace[];
  workspace: WorkspaceState;
}> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    throw new AgentApiError(
      'GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.',
      400
    );
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const declarations = buildFunctionDeclarations(input.enabledSkillIds, input.customSkills);

  const systemInstruction = [
    'You are Radhima, the friendly, practical AI Project Assistant for IdeaBridge.',
    'You help students and builders generate unique project ideas, solve Smart India Hackathon (SIH) problem statements, recommend practical tech stacks, create project milestone plans, discover hackathons/events, and explore college facilities.',
    'Whenever you suggest or design a concrete project idea or SIH solution, ALWAYS call present_project_idea so the user gets a clean Quick Details card (Domain, Tech, Use Case).',
    'When the user asks for a full plan or milestones, call create_project_plan to add concrete steps to their workspace.',
    'Keep answers structured, encouraging, and concise for mobile reading.',
  ].join(' ');

  const contents: Content[] = input.history.slice(-12).map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }));
  contents.push({
    role: 'user',
    parts: [{ text: input.message }],
  });

  const traces: ToolTrace[] = [];
  let finalReply = '';
  let capturedQuickDetails: QuickDetails | undefined;

  for (let step = 0; step < 5; step++) {
    const response = await generateWithResilientFallback(
      ai,
      contents,
      systemInstruction,
      declarations
    );

    const modelContent = response.candidates?.[0]?.content;
    const functionCalls = response.functionCalls;

    if (!functionCalls || functionCalls.length === 0) {
      finalReply = (response.text ?? '').trim();
      break;
    }

    if (modelContent) {
      contents.push(modelContent);
    }

    const responseParts: Part[] = [];
    for (const call of functionCalls) {
      const start = Date.now();
      const callName = call.name || 'unknown_tool';
      const callArgs = (call.args ?? {}) as Record<string, unknown>;

      let execResult: {
        skillId: string;
        output: Record<string, unknown>;
        quickDetails?: QuickDetails;
      };
      let status: 'completed' | 'error' = 'completed';

      try {
        execResult = store.executeTool(callName, callArgs, input.customSkills);
        if (execResult.quickDetails) {
          capturedQuickDetails = execResult.quickDetails;
        }
        if ('error' in execResult.output) {
          status = 'error';
        }
      } catch (err) {
        status = 'error';
        execResult = {
          skillId: 'error',
          output: { error: err instanceof Error ? err.message : 'Tool execution failed.' },
        };
      }

      const trace: ToolTrace = {
        id: createId('trace'),
        toolName: callName,
        skillId: execResult.skillId,
        args: callArgs,
        result: execResult.output,
        durationMs: Math.max(1, Date.now() - start),
        status,
        timestamp: nowTimeLabel(),
      };
      traces.push(trace);
      store.logTrace(trace);

      responseParts.push({
        functionResponse: {
          id: call.id,
          name: callName,
          response: execResult.output,
        },
      });
    }

    contents.push({
      role: 'user',
      parts: responseParts,
    });
  }

  if (!finalReply) {
    finalReply = 'Done! Let me know if you want a full build plan or similar ideas.';
  }

  return {
    reply: finalReply,
    quickDetails: capturedQuickDetails,
    toolTraces: traces,
    workspace: store.getSnapshot(),
  };
}

export class AgentApiError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}
