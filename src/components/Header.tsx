import React from 'react';
import { StudentProfile } from '../types';
import { Bot, Sparkles, Play, Plus, AlertTriangle, ShieldCheck, Cpu } from 'lucide-react';

interface HeaderProps {
  students: StudentProfile[];
  selectedStudent: StudentProfile;
  onSelectStudent: (student: StudentProfile) => void;
  onRunPipeline: () => void;
  onOpenNewStudentModal: () => void;
  onOpenErpAuthModal: () => void;
  isRunningPipeline: boolean;
  geminiAvailable: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  students,
  selectedStudent,
  onSelectStudent,
  onRunPipeline,
  onOpenNewStudentModal,
  onOpenErpAuthModal,
  isRunningPipeline,
  geminiAvailable,
}) => {
  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'Critical':
        return 'bg-red-50 text-red-600 border-red-200';
      case 'High':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 text-slate-900 px-4 sm:px-8 py-3.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Subtitle */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-xl tracking-tight text-slate-900">
                Sentinel.AI <span className="text-xs font-semibold text-slate-400 font-mono">(AURA Engine)</span>
              </h1>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 flex items-center gap-1">
                <Cpu className="w-3 h-3" /> 28 Sub-Agents Active
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              Multi-Agent Student Risk Management & Automated Intervention Platform
            </p>
          </div>
        </div>

        {/* Status Badges & Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-end">
          {/* AI Status Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-medium">
            <Sparkles className={`w-3.5 h-3.5 ${geminiAvailable ? 'text-indigo-600 animate-pulse' : 'text-slate-400'}`} />
            <span className="text-slate-400">System Status:</span>
            <span className={`font-semibold ${geminiAvailable ? 'text-indigo-700' : 'text-slate-500'}`}>
              {geminiAvailable ? 'AURA AI Active' : 'Offline Analysis'}
            </span>
          </div>

          {/* Active Student Selector */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1">
            <span className="text-xs text-slate-500 pl-2 font-bold uppercase tracking-wider text-[10px] hidden sm:inline">Student:</span>
            <select
              value={selectedStudent.id}
              onChange={(e) => {
                const found = students.find((s) => s.id === e.target.value);
                if (found) onSelectStudent(found);
              }}
              className="bg-white text-slate-800 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 border border-slate-200 cursor-pointer shadow-xs"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.rollNumber}) — {s.riskScores.overallRiskLevel} Risk
                </option>
              ))}
            </select>
            <span className={`text-xs px-2.5 py-1 rounded-lg border font-bold ${getRiskBadge(selectedStudent.riskScores.overallRiskLevel)}`}>
              {selectedStudent.riskScores.overallRiskLevel}
            </span>
          </div>

          {/* Action: Run Pipeline Button */}
          <button
            onClick={onRunPipeline}
            disabled={isRunningPipeline}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md transition-all cursor-pointer ${
              isRunningPipeline
                ? 'bg-indigo-400 cursor-not-allowed opacity-80'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20 hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isRunningPipeline ? 'animate-spin' : ''}`} />
            <span>{isRunningPipeline ? 'Agents Executing...' : 'Run 6-Agent Pipeline'}</span>
          </button>

          {/* Action: ERP Verification Agent Login */}
          <button
            onClick={onOpenErpAuthModal}
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition flex items-center gap-1.5 cursor-pointer"
            title="Authenticate via Roll No & Password"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>ERP Auth Agent</span>
          </button>

          {/* Action: Add Custom Student */}
          <button
            onClick={onOpenNewStudentModal}
            className="p-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold shadow-xs transition flex items-center gap-1.5 cursor-pointer"
            title="Add Student Profile"
          >
            <Plus className="w-4 h-4 text-indigo-600" />
            <span className="hidden xl:inline">Add Student</span>
          </button>
        </div>
      </div>
    </header>
  );
};
