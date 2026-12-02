import { useEffect, useState } from 'react';
import { AgentChatView } from './components/AgentChatView';
import { EventsCollegesView } from './components/EventsCollegesView';
import { HomeHubView } from './components/HomeHubView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SavedWorkspaceView } from './components/SavedWorkspaceView';
import { SihIdeasView } from './components/SihIdeasView';
import { TopBar } from './components/TopBar';
import { VoiceModeModal } from './components/VoiceModeModal';
import { DEFAULT_SKILLS, INITIAL_DEMO_QUICK_DETAILS } from './data/ideabridgeData';
import type {
  AgentSkill,
  ChatMessage,
  NavTab,
  QuickDetails,
  WorkspaceState,
} from './types/agent';

const INITIAL_WORKSPACE: WorkspaceState = {
  savedIdeas: [],
  sihProblems: [],
  events: [],
  colleges: [],
  tasks: [],
  notes: [],
  agenda: [],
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

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'welcome_u',
    role: 'user',
    content: 'Suggest a unique project idea in Environment domain.',
    timestamp: '10:24 AM',
  },
  {
    id: 'welcome_a',
    role: 'assistant',
    content:
      "Here's a unique idea! Project: Smart Waste Segregation System — a low-cost, AI & IoT based system that automatically identifies, segregates and monitors waste (wet/dry/recyclable) using computer vision.",
    timestamp: '10:24 AM',
    quickDetails: INITIAL_DEMO_QUICK_DETAILS,
  },
];

function currentTimeLabel(): string {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [skills, setSkills] = useState<AgentSkill[]>(DEFAULT_SKILLS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [isLoading, setIsLoading] = useState(false);
  const [workspace, setWorkspace] = useState<WorkspaceState>(INITIAL_WORKSPACE);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  useEffect(() => {
    fetch('/api/workspace')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setWorkspace(data);
      })
      .catch(() => {
        // Non-fatal initial workspace load
      });
  }, []);

  const handleToggleSkill = (skillId: string) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleSendMessage = async (text: string) => {
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_u`,
      role: 'user',
      content: text,
      timestamp: currentTimeLabel(),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages
            .filter((m) => !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
          enabledSkillIds: skills.filter((s) => s.enabled).map((s) => s.id),
          customSkills: skills.filter((s) => s.isCustom),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}_a`,
        role: 'assistant',
        content: data.reply,
        timestamp: currentTimeLabel(),
        quickDetails: data.quickDetails,
        toolTraces: data.toolTraces,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      if (data.workspace) {
        setWorkspace(data.workspace);
      }
    } catch (err) {
      const errorMessage: ChatMessage = {
        id: `msg_${Date.now()}_err`,
        role: 'assistant',
        content: err instanceof Error ? err.message : 'Unable to reach Radhima agent service.',
        timestamp: currentTimeLabel(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChat = (initialPrompt?: string) => {
    setActiveTab('chat');
    if (initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt.trim());
    }
  };

  const handleSaveIdea = async (details: QuickDetails) => {
    const res = await fetch('/api/workspace/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: details.projectTitle,
        domain: details.domain,
        tech: details.tech,
        useCase: details.useCase,
        summary: details.summary || '',
      }),
    });
    if (res.ok) setWorkspace(await res.json());
  };

  const handleDeleteIdea = async (id: string) => {
    const res = await fetch(`/api/workspace/ideas/${id}`, { method: 'DELETE' });
    if (res.ok) setWorkspace(await res.json());
  };

  const handleAddTask = async (title: string, dueTime?: string) => {
    const res = await fetch('/api/workspace/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, dueTime }),
    });
    if (res.ok) setWorkspace(await res.json());
  };

  const handleToggleTask = async (id: string) => {
    const res = await fetch(`/api/workspace/tasks/${id}`, { method: 'PATCH' });
    if (res.ok) setWorkspace(await res.json());
  };

  const handleDeleteTask = async (id: string) => {
    const res = await fetch(`/api/workspace/tasks/${id}`, { method: 'DELETE' });
    if (res.ok) setWorkspace(await res.json());
  };

  const handleAddNote = async (title: string, body: string, category: string) => {
    const res = await fetch('/api/workspace/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body, category }),
    });
    if (res.ok) setWorkspace(await res.json());
  };

  const handleDeleteNote = async (id: string) => {
    const res = await fetch(`/api/workspace/notes/${id}`, { method: 'DELETE' });
    if (res.ok) setWorkspace(await res.json());
  };

  return (
    <div className="h-dvh flex flex-col bg-[#F5F9FF] text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onStartChat={() => handleOpenChat()}
      />

      <main className="flex-1 min-h-0 pb-14 md:pb-0">
        {activeTab === 'home' ? (
          <HomeHubView
            onOpenChat={handleOpenChat}
            onOpenVoiceMode={() => setVoiceModalOpen(true)}
            onOpenTab={setActiveTab}
          />
        ) : activeTab === 'chat' ? (
          <AgentChatView
            messages={messages}
            isLoading={isLoading}
            skills={skills}
            savedIdeaTitles={workspace.savedIdeas.map((i) => i.title)}
            onSendMessage={handleSendMessage}
            onSaveIdea={handleSaveIdea}
            onToggleSkill={handleToggleSkill}
            onOpenVoiceMode={() => setVoiceModalOpen(true)}
            onBackHome={() => setActiveTab('home')}
          />
        ) : activeTab === 'sih' ? (
          <SihIdeasView
            sihProblems={workspace.sihProblems}
            savedIdeas={workspace.savedIdeas}
            onAskRadhima={(prompt) => handleOpenChat(prompt)}
            onDeleteIdea={handleDeleteIdea}
          />
        ) : activeTab === 'events' ? (
          <EventsCollegesView
            events={workspace.events}
            colleges={workspace.colleges}
            onAskRadhima={(prompt) => handleOpenChat(prompt)}
          />
        ) : (
          <SavedWorkspaceView
            workspace={workspace}
            skills={skills}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onToggleSkill={handleToggleSkill}
          />
        )}
      </main>

      <MobileBottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <VoiceModeModal
        open={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        onSubmitTranscript={(text) => handleOpenChat(text)}
      />
    </div>
  );
}

export default App;
