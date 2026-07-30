import React, { useState } from 'react';
import { StudentProfile } from '../../types';
import {
  CalendarCheck,
  TrendingDown,
  AlertTriangle,
  Clock,
  MapPin,
  Sparkles,
  ShieldAlert,
  CalendarDays,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';

interface AttendanceRiskViewProps {
  student: StudentProfile;
  onRunSubAgent: (agentType: string, promptNote?: string) => Promise<string>;
}

export const AttendanceRiskView: React.FC<AttendanceRiskViewProps> = ({
  student,
  onRunSubAgent,
}) => {
  const [reasonAnalysis, setReasonAnalysis] = useState<string | null>(null);
  const [loadingReason, setLoadingReason] = useState(false);

  const isShortageRisk = student.attendanceData.overallPercentage < 75;

  const handleRunReasonAgent = async () => {
    setLoadingReason(true);
    const res = await onRunSubAgent(
      'Attendance Reason Agent',
      `Explain why ${student.name} is missing morning lab sessions considering factor: ${student.attendanceData.commuteScheduleFactors}`
    );
    setReasonAnalysis(res);
    setLoadingReason(false);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-700 font-bold shrink-0">
            <CalendarCheck className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Attendance Risk Agent System
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Coordinating 5 sub-agents for movement monitoring, 75% shortage prediction & gap pattern detection
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-2xl">
          <span className="text-xs text-slate-600 font-semibold">Overall Attendance:</span>
          <span className={`text-sm font-black ${isShortageRisk ? 'text-red-600' : 'text-emerald-600'}`}>
            {student.attendanceData.overallPercentage}%
          </span>
          <span className="text-[10px] text-slate-400 font-bold">(Cutoff: 75%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Attendance Trend Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">1. Attendance Trend Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Weekly Percentage Trajectory</span>
              </div>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold uppercase tracking-wider">
              Sliding Window
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={student.attendanceData.weeklyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[40, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }} />
                <ReferenceLine y={75} stroke="#ef4444" strokeDasharray="3 3" label={{ value: '75% Cutoff', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
                <Line type="monotone" dataKey="percentage" stroke="#4f46e5" strokeWidth={3} dot={{ fill: '#4f46e5', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Shortage Predictor & 4. Risk Threshold Agents */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">2 & 4. Shortage Predictor & Threshold Agents</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Predicting Hall-Ticket Debarment Eligibility</span>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-2xl border ${isShortageRisk ? 'bg-red-50 border-red-200 text-red-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'} space-y-2`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider">Projected Attendance Score</span>
              <span className="text-lg font-black">{student.attendanceData.projectedPercentage}%</span>
            </div>
            <p className="text-xs leading-relaxed font-medium">
              {isShortageRisk
                ? `CRITICAL SHORTAGE PREDICTION: Student is projected to drop to ${student.attendanceData.projectedPercentage}%, breaching the mandatory 75% hall ticket eligibility rule.`
                : `SAFE ZONE: Projected attendance stands at ${student.attendanceData.projectedPercentage}%, remaining comfortably above the 75% limit.`}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Current Deficit</span>
              <span className="text-lg font-black text-red-600">
                {Math.max(0, Math.round(75 - student.attendanceData.overallPercentage))}% Below Cutoff
              </span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Required Attendance</span>
              <span className="text-lg font-black text-emerald-600">
                {isShortageRisk ? '6 Classes' : '0 Classes'}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Absence Pattern Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">3. Absence Pattern Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Monday/Friday Clusters & Lab Lateness</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-black text-xs">
                M/F
              </div>
              <div>
                <span className="text-sm font-black text-slate-900">{student.attendanceData.absencePatterns.mondayFridayGaps}</span>
                <span className="text-[10px] text-slate-500 font-medium block">Mon/Fri Gap Days</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0 font-black">
                <Clock className="w-4 h-4 text-indigo-700" />
              </div>
              <div>
                <span className="text-sm font-black text-slate-900">{student.attendanceData.absencePatterns.repeatedLateness}</span>
                <span className="text-[10px] text-slate-500 font-medium block">Morning Lateness</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold text-slate-800 block mb-2">Subject-Wise Absence Breakdown:</span>
            <div className="space-y-2">
              {Object.entries(student.attendanceData.absencePatterns.subjectWiseAbsences).map(([subject, count]) => (
                <div key={subject} className="flex justify-between items-center text-xs p-2.5 rounded-2xl bg-slate-50 border border-slate-100 font-medium">
                  <span className="text-slate-700 font-bold">{subject}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 font-bold border border-red-200">
                    {count} Missed Sessions
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5. Attendance Reason Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">5. Attendance Reason Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Commute, Schedule & Timetable Context</span>
              </div>
            </div>
            <button
              onClick={handleRunReasonAgent}
              disabled={loadingReason}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Sparkles className={`w-3.5 h-3.5 ${loadingReason ? 'animate-spin' : ''}`} />
              <span>{loadingReason ? 'Reasoning...' : 'Run Reason Agent'}</span>
            </button>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Detected Commute & Schedule Factor:</span>
            <p className="font-bold text-indigo-900">{student.attendanceData.commuteScheduleFactors}</p>
          </div>

          {reasonAnalysis && (
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200/80 text-xs text-indigo-950 font-medium leading-relaxed italic animate-fadeIn">
              {reasonAnalysis}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
