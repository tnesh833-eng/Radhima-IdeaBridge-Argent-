import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Code2,
  GraduationCap,
  Layers,
  Lightbulb,
  Mic,
  Send,
  Trophy,
} from 'lucide-react';
import { QUICK_ACTION_ROWS } from '../data/ideabridgeData';
import { RadhimaOwlSvg } from './RadhimaMascot';

interface HomeHubViewProps {
  onOpenChat: (initialPrompt?: string) => void;
  onOpenVoiceMode: () => void;
  onOpenTab: (tab: 'sih' | 'events' | 'saved') => void;
}

const ROW_ICONS = {
  idea: { Icon: Lightbulb, color: 'text-amber-500 bg-amber-50' },
  sih: { Icon: Trophy, color: 'text-amber-600 bg-amber-50' },
  stack: { Icon: Code2, color: 'text-blue-600 bg-blue-50' },
  events: { Icon: Calendar, color: 'text-indigo-600 bg-indigo-50' },
  colleges: { Icon: GraduationCap, color: 'text-teal-600 bg-teal-50' },
} as const;

const HELP_TILES = [
  {
    id: 'idea',
    title: 'Generate Project Idea',
    Icon: Lightbulb,
    iconColor: 'text-amber-500',
    prompt: 'Suggest a unique project idea in the Environment domain.',
  },
  {
    id: 'sih',
    title: 'Solve SIH Problem',
    Icon: Trophy,
    iconColor: 'text-amber-600',
    prompt: 'Search SIH problem statements and propose a complete solution.',
  },
  {
    id: 'stack',
    title: 'Suggest Tech Stack',
    Icon: Code2,
    iconColor: 'text-blue-600',
    prompt: 'Suggest a modern, low-cost tech stack for an AI & IoT campus project.',
  },
  {
    id: 'plan',
    title: 'Create Project Plan',
    Icon: Layers,
    iconColor: 'text-violet-600',
    prompt: 'Create a 4-week project milestone plan for a Smart Waste Segregation System.',
  },
  {
    id: 'events',
    title: 'Find Hackathons',
    Icon: Calendar,
    iconColor: 'text-indigo-600',
    prompt: 'Find upcoming hackathons and student build events.',
  },
  {
    id: 'colleges',
    title: 'College Insights',
    Icon: GraduationCap,
    iconColor: 'text-blue-700',
    prompt: 'Show available college labs, GPU compute clusters, and hardware maker spaces.',
  },
];

const CAPABILITY_BADGES = [
  { label: 'Idea Generation', Icon: Lightbulb, color: 'text-amber-500 bg-amber-50' },
  { label: 'Tech Stack Suggestion', Icon: Code2, color: 'text-blue-600 bg-blue-50' },
  { label: 'Project Planning', Icon: Layers, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'SIH Support', Icon: Trophy, color: 'text-amber-600 bg-amber-50' },
];

export function HomeHubView({ onOpenChat, onOpenVoiceMode, onOpenTab }: HomeHubViewProps) {
  const [miniQuestion, setMiniQuestion] = useState('');

  const handleMiniSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = miniQuestion.trim();
    if (!q) return;
    setMiniQuestion('');
    onOpenChat(q);
  };

  return (
    <div className="h-full overflow-y-auto px-4 md:px-6 py-5 md:py-7">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Hero Banner (Desktop & Mobile) */}
        <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EDF4FF] via-[#F7FAFF] to-[#DCEBFF] p-5 md:p-8 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <p className="text-xs font-semibold text-blue-700">
                IdeaBridge · AI Project Assistant
              </p>
              <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Meet <span className="text-blue-600">Radhima</span> — Your AI Project Assistant
              </h1>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Get project ideas, solve SIH problems, plan projects, find events and explore
                colleges — all in one place.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenChat()}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all shadow-sm shadow-blue-600/25 flex items-center gap-2"
                >
                  <span>Chat with Radhima</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTab('sih')}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-700 text-sm font-semibold hover:bg-blue-50 transition-colors"
                >
                  Explore SIH & Ideas
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <RadhimaOwlSvg className="w-40 h-40 md:w-48 md:h-48" withLaptop />
            </div>
          </div>
        </section>

        {/* Main Hub Split: Action Hub (Left) + Interactive Mini-Chat & Capabilities (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Cols: Quick Action List + 6-Tile Action Menu + Voice Banner */}
          <div className="lg:col-span-7 space-y-6">
            {/* 5 Quick-Action List Rows */}
            <section className="rounded-2xl border border-blue-100 bg-white p-4 md:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Quick Actions
                </h2>
                <span className="text-xs text-slate-500">Tap to start with Radhima</span>
              </div>

              <div className="space-y-2">
                {QUICK_ACTION_ROWS.map((row) => {
                  const cfg = ROW_ICONS[row.id];
                  const Icon = cfg.Icon;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => onOpenChat(row.prompt)}
                      className="w-full min-h-[54px] px-3.5 py-2.5 rounded-xl border border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/40 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${cfg.color}`}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {row.title}
                          </div>
                          <div className="text-xs text-slate-500 truncate">{row.subtitle}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 6-Tile "Choose what you need help with" Grid */}
            <section className="space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900 px-1">
                Choose what you need help with
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {HELP_TILES.map((tile) => {
                  const Icon = tile.Icon;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => onOpenChat(tile.prompt)}
                      className="min-h-[104px] p-4 rounded-2xl border border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/40 flex flex-col items-center justify-center text-center gap-2.5 transition-all active:scale-[0.98]"
                    >
                      <span className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${tile.iconColor}`} />
                      </span>
                      <span className="text-xs font-semibold text-slate-800 leading-tight">
                        {tile.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Try Voice Mode Banner */}
            <section className="rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#3B82F6] text-white p-5 flex items-center justify-between gap-4 shadow-sm shadow-blue-700/20">
              <div className="flex items-center gap-4 min-w-0">
                <RadhimaOwlSvg className="w-16 h-16 shrink-0 hidden sm:block" winking />
                <div className="min-w-0 space-y-1">
                  <h2 className="font-display text-base md:text-lg font-bold">
                    Try Voice Mode
                  </h2>
                  <p className="text-xs md:text-sm text-blue-100 leading-snug">
                    Talk to Radhima hands-free about project ideas, SIH, and campus events.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenVoiceMode}
                aria-label="Start Voice Mode"
                className="w-13 h-13 rounded-full bg-white text-blue-600 flex items-center justify-center hover:bg-blue-50 active:scale-95 transition-transform shrink-0 shadow-md"
              >
                <Mic className="w-6 h-6" />
              </button>
            </section>
          </div>

          {/* Right 5 Cols: Desktop Live Mini-Chat + Radhima Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            {/* Interactive Mini-Chat Panel */}
            <section className="rounded-2xl border border-blue-200 bg-white overflow-hidden shadow-xs">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <RadhimaOwlSvg className="w-8 h-8" />
                  <div>
                    <div className="font-display text-sm font-bold leading-tight">Radhima</div>
                    <div className="text-[11px] text-blue-100">AI Project Assistant</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChat()}
                  className="text-xs font-medium text-white/90 hover:text-white underline underline-offset-2"
                >
                  Expand
                </button>
              </div>

              <div className="p-4 space-y-3 bg-slate-50/50">
                <div className="flex items-start gap-2.5">
                  <RadhimaOwlSvg className="w-8 h-8 shrink-0" />
                  <div className="rounded-2xl rounded-tl-sm bg-white border border-blue-100 px-3.5 py-2.5 text-sm text-slate-800">
                    <div className="font-semibold">Hi! I’m Radhima</div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      How can I help you today?
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  {QUICK_ACTION_ROWS.map((row) => {
                    const cfg = ROW_ICONS[row.id];
                    const Icon = cfg.Icon;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => onOpenChat(row.prompt)}
                        className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/40 flex items-center gap-2.5 text-left text-xs font-medium text-slate-800 transition-colors"
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${cfg.color.split(' ')[0]}`} />
                        <span className="truncate">{row.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <form
                onSubmit={handleMiniSubmit}
                className="p-3 border-t border-blue-100 bg-white flex items-center gap-2"
              >
                <input
                  type="text"
                  value={miniQuestion}
                  onChange={(e) => setMiniQuestion(e.target.value)}
                  placeholder="Type your question..."
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!miniQuestion.trim()}
                  aria-label="Send question to Radhima"
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </section>

            {/* Radhima – Capabilities Card */}
            <section className="rounded-2xl border border-blue-100 bg-white p-5 space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Radhima – Capabilities
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                {CAPABILITY_BADGES.map(({ label, Icon, color }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-blue-100 bg-slate-50/70 p-3 flex items-center gap-2.5"
                  >
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-semibold text-slate-800 leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                <ul className="space-y-2 text-xs font-medium text-slate-700">
                  {[
                    '24x7 AI Assistance',
                    'Student-Focused Guidance',
                    'Smart & Practical Suggestions',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <RadhimaOwlSvg className="w-20 h-20 shrink-0" />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
