import React from 'react';
import {
  Cpu,
  GraduationCap,
  CalendarCheck,
  Users,
  MessageSquare,
  TrendingUp,
  UserCheck,
  FlaskConical,
  Briefcase,
  ShieldAlert,
} from 'lucide-react';

export type TabType =
  | 'orchestrator'
  | 'academic'
  | 'attendance'
  | 'mentor'
  | 'communication'
  | 'outcome'
  | 'roster'
  | 'playground'
  | 'placement'
  | 'hod_settings';

interface AgentClusterTabsProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  criticalCount: number;
}

export const AgentClusterTabs: React.FC<AgentClusterTabsProps> = ({
  activeTab,
  onChangeTab,
  criticalCount,
}) => {
  const tabs = [
    {
      id: 'orchestrator' as TabType,
      label: 'System Overview',
      icon: Cpu,
      highlight: true,
    },
    {
      id: 'hod_settings' as TabType,
      label: 'HOD Alert Settings',
      icon: ShieldAlert,
    },
    {
      id: 'placement' as TabType,
      label: 'Placement & Drive Agent',
      icon: Briefcase,
    },
    {
      id: 'academic' as TabType,
      label: '1. Academic Performance',
      icon: GraduationCap,
    },
    {
      id: 'attendance' as TabType,
      label: '2. Attendance Risk',
      icon: CalendarCheck,
    },
    {
      id: 'mentor' as TabType,
      label: '3. Mentor Coordination',
      icon: Users,
    },
    {
      id: 'communication' as TabType,
      label: '4. Student Communication',
      icon: MessageSquare,
    },
    {
      id: 'outcome' as TabType,
      label: '5. Outcome Tracking',
      icon: TrendingUp,
    },
    {
      id: 'roster' as TabType,
      label: 'Student Directory',
      icon: UserCheck,
      badge: criticalCount > 0 ? `${criticalCount} At Risk` : undefined,
    },
    {
      id: 'playground' as TabType,
      label: 'AI Sub-Agent Lab',
      icon: FlaskConical,
    },
  ];


  return (
    <nav aria-label="Agent System Clusters" className="bg-white/90 backdrop-blur border-b border-slate-200 px-4 sm:px-8 py-2.5 sticky top-[65px] z-20 overflow-x-auto no-scrollbar shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 min-w-max">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? tab.highlight
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? (tab.highlight ? 'text-white' : 'text-indigo-600') : 'text-slate-400'}`} />
              <span>{tab.label}</span>

              {tab.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    tab.badge.includes('At Risk')
                      ? 'bg-red-50 text-red-600 border border-red-200'
                      : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
