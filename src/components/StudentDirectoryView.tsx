import React, { useState } from 'react';
import { StudentProfile, RiskLevel } from '../types';
import {
  Search,
  Filter,
  UserCheck,
  Play,
  Eye,
  Plus,
  GraduationCap,
  CalendarCheck,
  AlertTriangle,
} from 'lucide-react';

interface StudentDirectoryViewProps {
  students: StudentProfile[];
  onSelectStudent: (student: StudentProfile) => void;
  onInspectStudent: (student: StudentProfile) => void;
  onRunPipelineForStudent: (student: StudentProfile) => void;
  onOpenNewStudentModal: () => void;
}

export const StudentDirectoryView: React.FC<StudentDirectoryViewProps> = ({
  students,
  onSelectStudent,
  onInspectStudent,
  onRunPipelineForStudent,
  onOpenNewStudentModal,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState<'All' | RiskLevel>('All');

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = riskFilter === 'All' || s.riskScores.overallRiskLevel === riskFilter;
    return matchesSearch && matchesRisk;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter Top Bar */}
      <div className="bg-white border border-slate-200 p-5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3 w-full md:w-auto flex-1">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, roll number, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 font-medium pl-9 pr-3.5 py-2.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-xs text-slate-500 font-bold">Risk:</span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value as any)}
              className="bg-transparent text-xs text-slate-800 font-bold focus:outline-none cursor-pointer"
            >
              <option value="All">All Levels</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <button
          onClick={onOpenNewStudentModal}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Student Profile</span>
        </button>
      </div>

      {/* Grid of Student Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map((s) => (
          <div
            key={s.id}
            className="bg-white border border-slate-200 hover:border-slate-300 rounded-3xl p-6 space-y-4 shadow-sm transition-all relative flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-slate-900">{s.name}</h3>
                  <span className="text-xs text-slate-400 font-mono font-medium">
                    {s.rollNumber} • {s.department}
                  </span>
                </div>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full border font-bold uppercase tracking-wider ${
                    s.riskScores.overallRiskLevel === 'Critical'
                      ? 'bg-red-50 text-red-600 border-red-200'
                      : s.riskScores.overallRiskLevel === 'High'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {s.riskScores.overallRiskLevel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Attendance</span>
                  <span className={`font-black text-sm ${s.attendanceData.overallPercentage < 75 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {s.attendanceData.overallPercentage}%
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Arrears</span>
                  <span className="font-black text-sm text-amber-700">
                    {s.academicData.arrears.length} Backlogs
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-500 font-medium space-y-1 border-t border-slate-100 pt-2">
                <p>Mentor: <strong className="text-slate-800">{s.mentorName}</strong></p>
                <p>Lang Preference: <strong className="text-indigo-600 font-bold">{s.preferredLanguage}</strong></p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 pt-3 mt-2">
              <button
                onClick={() => {
                  onSelectStudent(s);
                  onRunPipelineForStudent(s);
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run 6 Agents</span>
              </button>

              <button
                onClick={() => onInspectStudent(s)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs transition cursor-pointer"
                title="Inspect Full Profile"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
