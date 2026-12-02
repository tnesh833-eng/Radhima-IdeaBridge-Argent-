import { ArrowRight, Calendar, GraduationCap, MapPin } from 'lucide-react';
import type { CollegeInsight, HackathonEvent } from '../types/agent';

interface EventsCollegesViewProps {
  events: HackathonEvent[];
  colleges: CollegeInsight[];
  onAskRadhima: (prompt: string) => void;
}

export function EventsCollegesView({
  events,
  colleges,
  onAskRadhima,
}: EventsCollegesViewProps) {
  return (
    <div className="h-full overflow-y-auto px-4 md:px-6 py-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Hackathons & Events */}
        <section className="space-y-4">
          <div className="pb-3 border-b border-blue-100">
            <p className="text-xs font-semibold text-blue-700 mb-1 tabular-nums">
              Campus & National · {events.length} upcoming events
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Hackathons, Events & College Insights
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="rounded-2xl border border-blue-100 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-blue-700 tabular-nums">
                    {evt.dateRange} · {evt.mode}
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {evt.title}
                  </h2>
                  <div className="text-xs text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{evt.location}</span>
                  </div>
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Tracks: </span>
                    {evt.tracks}
                  </div>
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Awards: </span>
                    {evt.prizePool}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAskRadhima(
                      `Help me choose a winning project idea and prep schedule for "${evt.title}" (${evt.tracks}).`
                    )
                  }
                  className="min-h-[42px] w-full px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50/50 text-blue-700 text-xs font-semibold hover:bg-blue-100/70 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Plan Entry with Radhima</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* College & Facility Insights */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              College & Facility Insights
            </h2>
            <span className="text-xs text-slate-500">Hardware, compute & mentorship</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {colleges.map((col) => (
              <div
                key={col.id}
                className="rounded-2xl border border-blue-100 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-blue-700">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold">{col.campus}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {col.facility}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold">Resources: </span>
                    {col.focus}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">{col.accessNotes}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAskRadhima(
                      `How can I best use "${col.facility}" (${col.focus}) for an SIH or capstone project?`
                    )
                  }
                  className="min-h-[42px] w-full px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Ask Radhima</span>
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
