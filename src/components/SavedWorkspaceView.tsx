import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import type { AgentSkill, WorkspaceState } from '../types/agent';

interface SavedWorkspaceViewProps {
  workspace: WorkspaceState;
  skills: AgentSkill[];
  onAddTask: (title: string, dueTime?: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onAddNote: (title: string, body: string, category: string) => void;
  onDeleteNote: (id: string) => void;
  onToggleSkill: (skillId: string) => void;
}

export function SavedWorkspaceView({
  workspace,
  skills,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onAddNote,
  onDeleteNote,
  onToggleSkill,
}: SavedWorkspaceViewProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteBody, setNewNoteBody] = useState('');

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle.trim(), newTaskTime.trim() || undefined);
    setNewTaskTitle('');
    setNewTaskTime('');
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim()) return;
    onAddNote(newNoteTitle.trim(), newNoteBody.trim(), 'Project');
    setNewNoteTitle('');
    setNewNoteBody('');
  };

  const openTaskCount = workspace.tasks.filter((t) => !t.completed).length;

  return (
    <div className="h-full overflow-y-auto px-4 md:px-6 py-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="pb-4 border-b border-blue-100">
          <p className="text-xs font-semibold text-blue-700 mb-1 tabular-nums">
            Project Workspace · {openTaskCount} open milestones · {workspace.notes.length} notes ·{' '}
            {workspace.activityLog.length} tool actions
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Plans, Notes & Agent Skills
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Milestones & Tasks */}
          <section className="rounded-2xl border border-blue-100 bg-white p-5 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Project Milestones & Tasks
            </h2>
            <form onSubmit={handleTaskSubmit} className="flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add a milestone..."
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
              <input
                type="text"
                value={newTaskTime}
                onChange={(e) => setNewTaskTime(e.target.value)}
                placeholder="4:00 PM"
                className="w-24 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-mono tabular-nums text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Add task"
                className="min-h-[44px] min-w-[44px] rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            <div className="divide-y divide-slate-100">
              {workspace.tasks.map((task) => (
                <div key={task.id} className="py-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex-1 min-w-0 flex items-center gap-3 text-left py-1"
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        task.completed
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {task.completed && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-medium truncate ${
                          task.completed ? 'line-through text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="text-xs text-slate-500 capitalize tabular-nums">
                        {task.priority} priority
                        {task.dueTime ? ` · Due ${task.dueTime}` : ''}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label={`Delete ${task.title}`}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Notes */}
          <section className="rounded-2xl border border-blue-100 bg-white p-5 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Project Notes & Research
            </h2>
            <form onSubmit={handleNoteSubmit} className="space-y-2.5">
              <input
                type="text"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                placeholder="Note title..."
                className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newNoteBody}
                  onChange={(e) => setNewNoteBody(e.target.value)}
                  placeholder="Write note details..."
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shrink-0"
                >
                  Save Note
                </button>
              </div>
            </form>

            <div className="divide-y divide-slate-100">
              {workspace.notes.map((note) => (
                <div key={note.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 tabular-nums">
                      {note.category} · {note.updatedAt}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{note.title}</div>
                    {note.body && (
                      <p className="text-sm text-slate-600 mt-0.5 leading-snug">{note.body}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteNote(note.id)}
                    aria-label={`Delete ${note.title}`}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Modular Agent Skills */}
          <section className="lg:col-span-2 rounded-2xl border border-blue-100 bg-white p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              Modular Agent Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="rounded-xl border border-blue-100 bg-slate-50/50 p-4 flex items-center justify-between gap-3"
                >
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
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {skill.enabled ? 'Enabled' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
