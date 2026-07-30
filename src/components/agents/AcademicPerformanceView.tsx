import React, { useState } from 'react';
import { StudentProfile } from '../../types';
import {
  GraduationCap,
  TrendingDown,
  AlertOctagon,
  BrainCircuit,
  FileCheck2,
  Gauge,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

interface AcademicPerformanceViewProps {
  student: StudentProfile;
  onRunSubAgent: (agentType: string, promptNote?: string) => Promise<string>;
}

export const AcademicPerformanceView: React.FC<AcademicPerformanceViewProps> = ({
  student,
  onRunSubAgent,
}) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingSubjectAlert, setLoadingSubjectAlert] = useState(false);
  const [subjectAlertResult, setSubjectAlertResult] = useState<any>(null);

  const marksData = student.academicData.internalMarks.map((m) => ({
    name: m.subjectCode,
    subjectName: m.subjectName,
    Internal1: m.internal1,
    Internal2: m.internal2,
    QuizAvg: m.quizAvg,
  }));

  const handleGenerateInsight = async () => {
    setLoadingAi(true);
    const result = await onRunSubAgent(
      'Academic Insight Agent',
      'Analyze the gap between Internal 1 and Internal 2 and explain root cause topic weaknesses.'
    );
    setAiInsight(result);
    setLoadingAi(false);
  };

  const handleTriggerSubjectAlert = async (subjectCode: string, subjectName: string) => {
    setLoadingSubjectAlert(true);
    try {
      const res = await fetch('/api/agents/subject-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectCode,
          subjectName,
          classAvg: 54,
          weakCount: 22,
          totalStudents: 60,
          mentorEmail: 'vishal.mk2024aiml@sece.ac.in',
          hodEmail: 'vishal.mk2024aiml@sece.ac.in',
        }),
      });
      const json = await res.json();
      setSubjectAlertResult(json);
    } catch (err) {
      console.error('Subject alert trigger failed:', err);
    } finally {
      setLoadingSubjectAlert(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-700 font-bold shrink-0">
            <GraduationCap className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Academic Performance Agent System
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Coordinating 6 sub-agents for grade trend analysis, arrears detection, and weakness mapping
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-3.5 py-2 rounded-2xl">
          <Gauge className="w-4 h-4 text-amber-600" />
          <span className="text-xs text-slate-700 font-semibold">Academic Risk Score:</span>
          <span className="text-sm font-black text-amber-800">
            {student.riskScores.academicScore}/100
          </span>
        </div>
      </div>

      {/* Grid of 6 Sub-Agents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Marks Trend Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-amber-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">1. Marks Trend Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Internal 1 vs Internal 2 Score Trajectory</span>
              </div>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold uppercase tracking-wider">
              Active Tracking
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marksData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Internal1" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Internal2" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="QuizAvg" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {student.academicData.internalMarks.map((m) => (
              <div key={m.subjectCode} className="flex items-center justify-between text-xs p-2.5 rounded-2xl bg-slate-50 border border-slate-100 font-medium">
                <span className="font-mono text-slate-700 font-bold">{m.subjectCode} - {m.subjectName}</span>
                <div className="flex items-center gap-2">
                  <span className={`flex items-center font-bold ${m.internal2 < m.internal1 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {m.internal2 < m.internal1 ? <ArrowDownRight className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                    {m.internal2 - m.internal1} pts
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${m.status === 'Pass' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                    {m.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Arrears Detection Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">2. Arrears Detection Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Failed Subjects & Backlog Repeat Failures</span>
              </div>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200 font-bold uppercase tracking-wider">
              {student.academicData.arrears.length} Active Arrears
            </span>
          </div>

          {student.academicData.arrears.length === 0 ? (
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center font-bold">
                ✓
              </div>
              <p className="text-xs text-slate-800 font-bold">Zero Arrears Standing</p>
              <p className="text-[11px] text-slate-500 font-medium">Student has cleared all registered credit courses to date.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {student.academicData.arrears.map((a) => (
                <div key={a.subjectCode} className="p-3.5 rounded-2xl bg-red-50/60 border border-red-200 space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-red-800">{a.subjectCode} — {a.subjectName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-200 font-mono font-bold">
                      Attempt #{a.attempts}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Status: <strong className="text-red-700">{a.status}</strong> — High priority re-evaluation mandated.
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 3. Subject Weakness Agent */}
          <div className="border-t border-slate-100 pt-3 space-y-2">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-600" /> 3. Subject Weakness Agent (Topic Level)
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {student.academicData.internalMarks.flatMap((m) => m.topicWeaknesses).length === 0 ? (
                <span className="text-xs text-slate-500 font-medium">No major topic weaknesses flagged.</span>
              ) : (
                student.academicData.internalMarks.flatMap((m) => m.topicWeaknesses).map((topic, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                    ⚠️ {topic}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 4. Assessment Gap Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">4. Assessment Gap Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Missing Homework, Low Quizzes, Late Turn-Ins</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Missing Assignments</span>
              <span className="text-xl font-black text-red-600">{student.academicData.assessmentGap.missingAssignments}</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Quiz Rate</span>
              <span className="text-xl font-black text-indigo-600">{student.academicData.assessmentGap.quizCompletionRate}%</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Late Turn-Ins</span>
              <span className="text-xl font-black text-amber-600">{student.academicData.assessmentGap.lateSubmissions}</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-600 mb-1 font-semibold">
              <span>Overall LMS Task Compliance Rate</span>
              <span className="text-indigo-600 font-bold">{student.academicData.assessmentGap.quizCompletionRate}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-2 rounded-full"
                style={{ width: `${student.academicData.assessmentGap.quizCompletionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* 5 & 6. Risk Scoring & Academic Insight Agents */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">5 & 6. Risk Scoring & Insight Agents</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">AI Contextual Root Cause Explanation</span>
              </div>
            </div>
            <button
              onClick={handleGenerateInsight}
              disabled={loadingAi}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Sparkles className={`w-3.5 h-3.5 ${loadingAi ? 'animate-spin' : ''}`} />
              <span>{loadingAi ? 'Analyzing...' : 'Run Insight Agent'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <span className="text-[10px] text-indigo-700 uppercase tracking-widest font-bold block">
              Synthesized Academic Root Cause Analysis
            </span>
            <p className="text-xs text-slate-700 leading-relaxed font-medium italic">
              {aiInsight ||
                `Default Agent Heuristic: Score reduction in ${student.academicData.internalMarks[0]?.subjectName || 'core subjects'} is strongly correlated with assignment gaps (${student.academicData.assessmentGap.missingAssignments} missing) and active backlog stress.`}
            </p>
          </div>
        </div>
      </div>

      {/* SPECIAL AGENT: Class-Wide Subject Weakness & Mentor/HOD Alert Agent */}
      <div className="bg-white border-2 border-red-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 font-bold shrink-0">
              <AlertOctagon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                Class-Wide Subject Weakness Monitor Agent
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Detects weak subject scoring across entire class section & dispatches automated Subject Mentor + HOD Alerts
              </p>
            </div>
          </div>

          <button
            onClick={() => handleTriggerSubjectAlert(
              student.academicData.internalMarks[0]?.subjectCode || 'AI501',
              student.academicData.internalMarks[0]?.subjectName || 'Deep Learning Systems'
            )}
            disabled={loadingSubjectAlert}
            className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/20 transition flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Sparkles className={`w-3.5 h-3.5 ${loadingSubjectAlert ? 'animate-spin' : ''}`} />
            <span>{loadingSubjectAlert ? 'Dispatched to Mentor & HOD...' : 'Alert Mentor & HOD (Test Mail)'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-900">Subject Mentor Alert Trigger</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono font-bold">
                DEFAULT: vishal.mk2024aiml@sece.ac.in
              </span>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed font-medium">
              Triggered if class overall average falls below 60% in core subjects. Sends topic weakness analysis and remedial workshop recommendations to Subject Faculty.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-900">HOD Escalation Trigger</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-mono font-bold">
                DEFAULT: vishal.mk2024aiml@sece.ac.in
              </span>
            </div>
            <p className="text-xs text-red-900 leading-relaxed font-medium">
              Escalates to Head of Department (HOD) when class failure or weak score rate exceeds 30%. Requests departmental curriculum sync & lab support.
            </p>
          </div>
        </div>

        {/* Live Dispatched Emails Log */}
        {subjectAlertResult && subjectAlertResult.success && (
          <div className="p-4 rounded-2xl bg-slate-900 text-white font-mono text-xs space-y-3 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              <span>LIVE DISPATCH CONFIRMATION LOG</span>
              <span>{subjectAlertResult.timestamp}</span>
            </div>

            <div className="space-y-2">
              {subjectAlertResult.dispatchedEmails.map((email: any, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-emerald-400">{email.role} Alert</span>
                    <span className="text-[10px] text-slate-400 font-bold">{email.messageId}</span>
                  </div>
                  <p className="text-[11px] text-slate-200 font-semibold">
                    Recipient: <strong className="text-indigo-300 font-bold">{email.recipient}</strong>
                  </p>
                  <p className="text-[11px] text-slate-300 italic">
                    "{email.subject}"
                  </p>
                  <p className="text-[10px] text-slate-400 line-clamp-2">
                    {email.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
