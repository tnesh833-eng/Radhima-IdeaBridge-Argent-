import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUp,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  Mic,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { QUICK_ACTION_ROWS } from '../data/ideabridgeData';
import type { AgentSkill, ChatMessage, QuickDetails, ToolTrace } from '../types/agent';
import { RadhimaOwlSvg } from './RadhimaMascot';

interface AgentChatViewProps {
  messages: ChatMessage[];
  isLoading: boolean;
  skills: AgentSkill[];
  savedIdeaTitles: string[];
  onSendMessage: (text: string) => void;
  onSaveIdea: (details: QuickDetails) => void;
  onToggleSkill: (skillId: string) => void;
  onOpenVoiceMode: () => void;
  onBackHome: () => void;
}

function ToolTraceAccordion({ traces }: { traces: ToolTrace[] }) {
  const [expanded, setExpanded] = useState(false);
  const totalMs = traces.reduce((acc, t) => acc + t.durationMs, 0);

  return (
    <div className="mt-3 pt-2.5 border-t border-slate-100">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full min-h-[36px] flex items-center justify-between gap-2 text-left text-xs text-slate-500 hover:text-slate-900 transition-colors"
      >
        <span className="flex items-center gap-1.5 font-medium">
          {expanded ? (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          )}
          <span>Tool Execution</span>
        </span>
        <span className="font-mono tabular-nums">
          {traces.length} {traces.length === 1 ? 'step' : 'steps'} · {totalMs} ms
        </span>
      </button>

      {expanded && (
        <div className="mt-2 space-y-2">
          {traces.map((trace) => (
            <div
              key={trace.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono font-semibold text-slate-800">{trace.toolName}</span>
                <span className="font-mono tabular-nums text-slate-500">
                  {trace.status === 'error' ? 'Error' : 'Done'} · {trace.durationMs} ms
                </span>
              </div>
              <div className="font-mono text-[11px] text-slate-600 break-all">
                Input: {JSON.stringify(trace.args)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AgentChatView({
  messages,
  isLoading,
  skills,
  savedIdeaTitles,
  onSendMessage,
  onSaveIdea,
  onToggleSkill,
  onOpenVoiceMode,
  onBackHome,
}: AgentChatViewProps) {
  const [draft, setDraft] = useState('');
  const [skillSheetOpen, setSkillSheetOpen] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const enabledCount = skills.filter((s) => s.enabled).length;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || isLoading) return;
    setDraft('');
    onSendMessage(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const trimmed = draft.trim();
      if (!trimmed || isLoading) return;
      setDraft('');
      onSendMessage(trimmed);
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0 bg-gradient-to-b from-[#F4F8FF] to-white">
      {/* Chat Sub-Header matching Mobile Mockup */}
      <div className="px-4 md:px-6 py-2.5 border-b border-blue-100 bg-white flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            className="min-h-[44px] min-w-[44px] -ml-2 rounded-xl flex items-center justify-center text-slate-700 hover:bg-blue-50"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <RadhimaOwlSvg className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <div className="font-display text-sm font-bold text-slate-900">Radhima</div>
            <div className="text-xs text-emerald-700 font-medium">
              Online · {enabledCount} skills active
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSkillSheetOpen(true)}
          className="min-h-[40px] px-3 rounded-xl border border-blue-100 bg-blue-50/50 text-xs font-medium text-blue-700 hover:bg-blue-100/60 flex items-center gap-1.5 shrink-0"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Skills</span>
        </button>
      </div>

      {/* Conversation Stream */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-5 space-y-4">
        <div className="max-w-2xl mx-auto space-y-4">
          {messages.length === 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <RadhimaOwlSvg className="w-10 h-10 shrink-0" />
                <div className="rounded-2xl rounded-tl-sm bg-white border border-blue-100 px-4 py-3.5 text-sm text-slate-800 shadow-xs space-y-1.5">
                  <div className="font-display font-bold text-slate-900">
                    Hi! I’m Radhima — your AI project assistant.
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Ask me for project ideas, SIH problem solutions, tech stack recommendations,
                    milestone plans, or upcoming hackathons.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-13">
                {QUICK_ACTION_ROWS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSendMessage(item.prompt)}
                    className="min-h-[54px] p-3.5 rounded-xl border border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-left transition-all"
                  >
                    <div className="text-xs font-semibold text-blue-700">{item.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                      {item.subtitle}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex flex-col items-end gap-1">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-blue-600 text-white px-4 py-3 text-sm leading-relaxed shadow-xs">
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 tabular-nums pr-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            }

            const isSaved =
              msg.quickDetails &&
              savedIdeaTitles.some(
                (t) => t.toLowerCase() === msg.quickDetails?.projectTitle.toLowerCase()
              );

            const prevUserMsg = [...messages.slice(0, idx)]
              .reverse()
              .find((m) => m.role === 'user');

            return (
              <div key={msg.id} className="flex items-start gap-2.5">
                <RadhimaOwlSvg className="w-8 h-8 shrink-0 mt-1" />
                <div
                  className={`flex-1 min-w-0 rounded-2xl rounded-tl-sm px-4 py-3.5 text-sm leading-relaxed ${
                    msg.isError
                      ? 'bg-rose-50 border border-rose-200 text-rose-900'
                      : 'bg-white border border-blue-100 text-slate-800 shadow-xs'
                  }`}
                >
                  {msg.isError ? (
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2 min-w-0">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      </div>
                      {prevUserMsg && (
                        <button
                          type="button"
                          onClick={() => onSendMessage(prevUserMsg.content)}
                          disabled={isLoading}
                          className="min-h-[34px] px-3 py-1 rounded-lg border border-rose-300 bg-white text-xs font-semibold text-rose-800 hover:bg-rose-100/60 shrink-0"
                        >
                          Retry
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  )}

                  {/* Quick Details Blue Card from Mockup */}
                  {msg.quickDetails && (
                    <div className="mt-3 space-y-3">
                      <div className="rounded-xl bg-blue-50/80 border border-blue-100 p-3.5 space-y-1.5">
                        <div className="text-xs font-bold text-blue-900">
                          Quick Details · {msg.quickDetails.projectTitle}
                        </div>
                        <div className="text-xs text-slate-700">
                          <span className="font-semibold text-blue-800">Domain: </span>
                          {msg.quickDetails.domain}
                        </div>
                        <div className="text-xs text-slate-700">
                          <span className="font-semibold text-blue-800">Tech: </span>
                          {msg.quickDetails.tech}
                        </div>
                        <div className="text-xs text-slate-700">
                          <span className="font-semibold text-blue-800">Use Case: </span>
                          {msg.quickDetails.useCase}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSendMessage(
                              `Create a full step-by-step project plan and milestones for "${msg.quickDetails?.projectTitle}".`
                            )
                          }
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-blue-200 bg-white text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                        >
                          Get Full Plan
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onSendMessage(
                              `Suggest 2 similar project ideas related to "${msg.quickDetails?.projectTitle}" in the ${msg.quickDetails?.domain} domain.`
                            )
                          }
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-blue-200 bg-white text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                        >
                          Similar Ideas
                        </button>
                        <button
                          type="button"
                          onClick={() => msg.quickDetails && onSaveIdea(msg.quickDetails)}
                          disabled={Boolean(isSaved)}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                            isSaved
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-blue-200 bg-white text-blue-700 hover:bg-blue-50'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Saved</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" />
                              <span>Save Idea</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {msg.toolTraces && msg.toolTraces.length > 0 && (
                    <ToolTraceAccordion traces={msg.toolTraces} />
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start gap-2.5">
              <RadhimaOwlSvg className="w-8 h-8 shrink-0" />
              <div className="rounded-2xl rounded-tl-sm bg-white border border-blue-100 px-4 py-3 text-sm text-slate-500">
                Radhima is thinking...
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>
      </div>

      {/* Bottom Thumb-Zone Composer with Mic + Send */}
      <div className="border-t border-blue-100 bg-white px-3 md:px-6 py-3 shrink-0">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex items-end gap-2">
          <textarea
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything to Radhima..."
            className="flex-1 min-h-[44px] max-h-32 resize-none rounded-2xl border border-blue-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
          />

          <button
            type="button"
            onClick={onOpenVoiceMode}
            aria-label="Open Voice Mode"
            className="min-h-[44px] min-w-[44px] rounded-full border border-blue-100 bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors shrink-0"
          >
            <Mic className="w-5 h-5" />
          </button>

          <button
            type="submit"
            disabled={!draft.trim() || isLoading}
            aria-label="Send message"
            className="min-h-[44px] min-w-[44px] rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 active:scale-[0.97] transition-all shrink-0"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Skill Configuration Sheet */}
      {skillSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-end md:items-center justify-center"
          onClick={() => setSkillSheetOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-t-3xl md:rounded-2xl border border-blue-100 p-5 max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-4 md:hidden" />
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Radhima Active Skills
                </h2>
                <p className="text-xs text-slate-500">
                  Control which tools Radhima uses during chat.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSkillSheetOpen(false)}
                aria-label="Close skill sheet"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto divide-y divide-slate-100 py-2">
              {skills.map((skill) => (
                <div key={skill.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900">{skill.name}</div>
                    <div className="text-xs text-slate-500 truncate">{skill.description}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={skill.enabled}
                    onClick={() => onToggleSkill(skill.id)}
                    className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                      skill.enabled
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {skill.enabled ? 'Enabled' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
