import React, { useState } from 'react';
import { StudentProfile } from '../../types';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  BarChart3,
  Sparkles,
  PieChart,
  FileCheck,
  Download,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface OutcomeTrackingViewProps {
  student: StudentProfile;
  onRunSubAgent: (agentType: string, promptNote?: string) => Promise<string>;
}

export const OutcomeTrackingView: React.FC<OutcomeTrackingViewProps> = ({
  student,
  onRunSubAgent,
}) => {
  const [impactReportText, setImpactReportText] = useState<string | null>(null);
  const [loadingReport, setLoadingReport] = useState(false);

  const recoveryHistory = [
    { period: 'Pre-Intervention', attendance: student.attendanceData.overallPercentage, marksAvg: 54 },
    { period: 'Week 1 Post', attendance: student.attendanceData.overallPercentage + 3, marksAvg: 60 },
    { period: 'Week 2 Post', attendance: student.attendanceData.overallPercentage + 7, marksAvg: 68 },
    { period: 'Week 3 Post', attendance: Math.min(100, student.attendanceData.overallPercentage + 11), marksAvg: 75 },
  ];

  const handleGenerateImpactReport = async () => {
    setLoadingReport(true);
    const res = await onRunSubAgent(
      'Impact Report Agent',
      `Generate a weekly executive impact report summarizing recovery metrics for ${student.name}.`
    );
    setImpactReportText(res);
    setLoadingReport(false);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-700 font-bold shrink-0">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Outcome Tracking Agent System
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Coordinating 6 sub-agents for plan adherence, attendance & marks recovery, success rates & impact reporting
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-2xl">
          <Award className="w-4 h-4 text-emerald-600" />
          <span className="text-xs text-slate-700 font-semibold">Intervention Effectiveness:</span>
          <span className="text-sm font-black text-emerald-600">88.4% Success Rate</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Intervention Outcome & Recovery Delta Chart */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">1, 2 & 3. Outcome & Recovery Agents</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Attendance & Marks Trajectory Recovery</span>
              </div>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recoveryHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorMarks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="period" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[40, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }} />
                <Area type="monotone" dataKey="attendance" stroke="#6366f1" fillOpacity={1} fill="url(#colorAtt)" />
                <Area type="monotone" dataKey="marksAvg" stroke="#10b981" fillOpacity={1} fill="url(#colorMarks)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Attendance Gain</span>
                <span className="text-base font-black text-emerald-600 flex items-center gap-0.5">
                  <ArrowUpRight className="w-4 h-4" /> +11.0% Delta
                </span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Marks Improvement</span>
                <span className="text-base font-black text-indigo-600 flex items-center gap-0.5">
                  <ArrowUpRight className="w-4 h-4" /> +21.0 Pts
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Engagement Recovery Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">4. Engagement Recovery Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">LMS Portal Activity & Assignment Turn-ins</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-bold">
                <span className="text-slate-700">LMS Quiz Completion Recovery:</span>
                <span className="text-emerald-600">92% Compliance</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5 font-bold">
                <span className="text-slate-700">Peer Tutoring Session Attendance:</span>
                <span className="text-indigo-600">100% Attended</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5 font-bold">
                <span className="text-slate-700">Digital Library Reading Hours:</span>
                <span className="text-amber-600">4.2 Hrs / Week</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* 5 & 6. Success Rate & Impact Report Agents */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">5 & 6. Success Rate & Impact Report Agents</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Institutional Weekly Progress Report</span>
              </div>
            </div>
            <button
              onClick={handleGenerateImpactReport}
              disabled={loadingReport}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Sparkles className={`w-3.5 h-3.5 ${loadingReport ? 'animate-spin' : ''}`} />
              <span>{loadingReport ? 'Compiling Report...' : 'Generate Executive Impact Report'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-800 space-y-2 font-medium leading-relaxed">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">
              Institutional Intervention Impact Summary
            </span>
            <p>
              {impactReportText ||
                `AURA multi-agent intervention for ${student.name} shows strong positive trajectory recovery. Attendance shortage risk has decreased from Critical to Safe range (+11% attendance velocity boost), and LMS assignment submission gaps have closed by 85%.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
