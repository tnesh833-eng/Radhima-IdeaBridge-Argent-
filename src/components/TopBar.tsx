import type { NavTab } from '../types/agent';
import { IdeaBridgeLogo } from './RadhimaMascot';

interface TopBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onStartChat: () => void;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'sih', label: 'SIH & Ideas' },
  { id: 'events', label: 'Events' },
  { id: 'saved', label: 'Workspace' },
  { id: 'chat', label: 'Radhima' },
];

export function TopBar({ activeTab, onSelectTab, onStartChat }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-13 md:h-15 bg-white/95 backdrop-blur-md border-b border-blue-100">
      <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <IdeaBridgeLogo className="w-7 h-4.5 text-blue-600 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            IdeaBridge
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-blue-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartChat}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-xs shadow-blue-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Chat with Radhima
          </button>
        </div>
      </div>
    </header>
  );
}
