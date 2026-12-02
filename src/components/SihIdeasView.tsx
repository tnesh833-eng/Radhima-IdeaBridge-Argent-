import { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import type { ProjectIdea, SihProblem } from '../types/agent';

interface SihIdeasViewProps {
  sihProblems: SihProblem[];
  savedIdeas: ProjectIdea[];
  onAskRadhima: (prompt: string) => void;
  onDeleteIdea: (id: string) => void;
}

export function SihIdeasView({
  sihProblems,
  savedIdeas,
  onAskRadhima,
  onDeleteIdea,
}: SihIdeasViewProps) {
  const [domainFilter, setDomainFilter] = useState<string>('All');

  const domains = ['All', ...Array.from(new Set(sihProblems.map((p) => p.domain)))];
  const visibleProblems = sihProblems.filter(
    (p) => domainFilter === 'All' || p.domain === domainFilter
  );

  return (
    <div className="h-full overflow-y-auto px-4 md:px-6 py-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Saved Project Ideas */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-blue-100">
            <div>
              <p className="text-xs font-semibold text-blue-700 mb-1 tabular-nums">
                IdeaBridge Library · {savedIdeas.length} saved projects
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                SIH Problems & Project Ideas
              </h1>
            </div>
            <button
              type="button"
              onClick={() =>
                onAskRadhima('Suggest a fresh, high-impact hackathon project idea with tech stack.')
              }
              className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              Generate New Idea
            </button>
          </div>

          {savedIdeas.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedIdeas.map((idea) => (
                <div
                  key={idea.id}
                  className="rounded-2xl border border-blue-100 bg-white p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500 tabular-nums">
                        {idea.domain} · Saved {idea.savedAt}
                      </div>
                      <h2 className="font-display text-base font-bold text-slate-900 mt-0.5">
                        {idea.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteIdea(idea.id)}
                      aria-label={`Delete ${idea.title}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {idea.summary && (
                    <p className="text-sm text-slate-600 leading-relaxed">{idea.summary}</p>
                  )}

                  <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3 text-xs space-y-1">
                    <div>
                      <span className="font-semibold text-blue-900">Tech: </span>
                      <span className="text-slate-700">{idea.tech}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-blue-900">Use Case: </span>
                      <span className="text-slate-700">{idea.useCase}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onAskRadhima(
                          `Create a full step-by-step project plan and milestones for "${idea.title}".`
                        )
                      }
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 flex items-center gap-1.5"
                    >
                      <span>Get Full Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAskRadhima(
                          `Suggest 2 similar project ideas related to "${idea.title}" in ${idea.domain}.`
                        )
                      }
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-blue-200 text-blue-700 text-xs font-semibold hover:bg-blue-50"
                    >
                      Similar Ideas
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Smart India Hackathon Problem Statements */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Smart India Hackathon (SIH) Statements
            </h2>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-blue-50/70 rounded-xl border border-blue-100">
              {domains.map((dom) => (
                <button
                  key={dom}
                  type="button"
                  onClick={() => setDomainFilter(dom)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    domainFilter === dom
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {visibleProblems.map((prob) => (
              <div
                key={prob.id}
                className="rounded-2xl border border-blue-100 bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="text-xs text-slate-500 font-medium">
                    <span className="font-mono text-blue-700">{prob.code}</span> · {prob.domain} ·{' '}
                    {prob.organization} · {prob.difficulty}
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {prob.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{prob.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAskRadhima(
                      `Design a complete winning architecture and tech stack for ${prob.code}: "${prob.title}" (${prob.domain}).`
                    )
                  }
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5"
                >
                  <span>Solve with Radhima</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
