import React, { useState } from 'react';
import { StudentProfile, PipelineExecutionResult } from '../../types';
import {
  Cpu,
  GraduationCap,
  CalendarCheck,
  Users,
  MessageSquare,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Send,
  Languages,
  Calendar,
  Clock,
  ShieldAlert,
  Download,
  Share2,
} from 'lucide-react';

interface OrchestratorViewProps {
  student: StudentProfile;
  pipelineResult: PipelineExecutionResult | null;
  isRunning: boolean;
  onRunPipeline: (language: string) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
}

export const OrchestratorView: React.FC<OrchestratorViewProps> = ({
  student,
  pipelineResult,
  isRunning,
  onRunPipeline,
  selectedLanguage,
  setSelectedLanguage,
}) => {
  const [copied, setCopied] = useState(false);
  const [isAutoDispatching, setIsAutoDispatching] = useState(false);
  const [autoDispatchResult, setAutoDispatchResult] = useState<any>(null);
  const [targetEmail, setTargetEmail] = useState<string>('vishal.mk2024aiml@sece.ac.in');

  const LANGUAGES = ['English', 'Tamil', 'Hindi', 'Spanish', 'French', 'Telugu', 'Malayalam', 'Kannada', 'Marathi', 'German'];

  const handleAutonomousAutoDispatch = async () => {
    setIsAutoDispatching(true);
    try {
      const res = await fetch('/api/agents/auto-dispatch-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student,
          targetEmail: targetEmail || 'vishal.mk2024aiml@sece.ac.in',
        }),
      });
      const json = await res.json();
      setAutoDispatchResult(json);
    } catch (err) {
      console.error('Autonomous auto dispatch error:', err);
    } finally {
      setIsAutoDispatching(false);
    }
  };


  const agentNodes = [
    {
      id: 'academic',
      title: '1. Academic Performance Module',
      subAgents: 'Academic Analytics',
      icon: GraduationCap,
      color: 'from-amber-500 to-orange-500',
      activeStatus: pipelineResult?.academicAgent ? 'Completed' : isRunning ? 'Processing...' : 'Ready',
      metrics: pipelineResult?.academicAgent
        ? `Risk Score: ${pipelineResult.academicAgent.riskScore}/100 (${pipelineResult.academicAgent.riskLevel})`
        : 'Internal Marks, Quizzes, Arrears, Weak Topics',
    },
    {
      id: 'attendance',
      title: '2. Attendance Risk Module',
      subAgents: 'Attendance Analytics',
      icon: CalendarCheck,
      color: 'from-blue-500 to-cyan-500',
      activeStatus: pipelineResult?.attendanceAgent ? 'Completed' : isRunning ? 'Processing...' : 'Ready',
      metrics: pipelineResult?.attendanceAgent
        ? `Projected: ${pipelineResult.attendanceAgent.projectedPercentage}%`
        : 'Trend, Shortage Predictor, Absence Patterns',
    },
    {
      id: 'mentor',
      title: '3. Mentor Coordination Module',
      subAgents: 'Faculty Coordination',
      icon: Users,
      color: 'from-emerald-500 to-teal-500',
      activeStatus: pipelineResult?.mentorAgent ? 'Completed' : isRunning ? 'Processing...' : 'Ready',
      metrics: pipelineResult?.mentorAgent
        ? `${pipelineResult.mentorAgent.alertStatus} — ${pipelineResult.mentorAgent.suggestedSlots.length} Slots Queued`
        : 'Alerts, Slot Finder, Briefing Summary',
    },
    {
      id: 'communication',
      title: '4. Student Communication Module',
      subAgents: 'Communication Analytics',
      icon: MessageSquare,
      color: 'from-purple-500 to-indigo-500',
      activeStatus: pipelineResult?.communicationAgent ? 'Completed' : isRunning ? 'Processing...' : 'Ready',
      metrics: pipelineResult?.communicationAgent
        ? `Channel: ${pipelineResult.communicationAgent.selectedChannel} (${pipelineResult.communicationAgent.targetLanguage})`
        : 'Supportive Draft, Multilingual, Channel Dispatch',
    },
    {
      id: 'outcome',
      title: '5. Outcome Tracking Module',
      subAgents: 'Recovery Analytics',
      icon: TrendingUp,
      color: 'from-rose-500 to-pink-500',
      activeStatus: pipelineResult?.outcomeAgent ? 'Completed' : isRunning ? 'Processing...' : 'Ready',
      metrics: pipelineResult?.outcomeAgent
        ? `Success Prob: ${pipelineResult.outcomeAgent.successProbability}% (Target +${pipelineResult.outcomeAgent.targetMarksGain} marks)`
        : 'Milestones, Recovery Delta, ROI Report',
    },
    {
      id: 'orchestrator',
      title: '6. System Integrator Module',
      subAgents: 'Cross-Domain Synergy',
      icon: Cpu,
      color: 'from-indigo-600 to-purple-600',
      activeStatus: pipelineResult?.orchestratorSummary ? 'Completed' : isRunning ? 'Synthesizing...' : 'Ready',
      metrics: pipelineResult?.orchestratorSummary
        ? `Priority: ${pipelineResult.orchestratorSummary.priorityLevel}`
        : 'Consolidated Action Strategy & Execution Engine',
    },
  ];

  const handleCopyReport = () => {
    if (!pipelineResult) return;
    const text = `AURA Multi-Agent Student Success Report for ${student.name} (${student.rollNumber})
Department: ${student.department} | Risk Level: ${student.riskScores.overallRiskLevel}

--- EXECUTIVE SUMMARY ---
${pipelineResult.orchestratorSummary?.executiveSummary || 'N/A'}

--- KEY TAKEAWAYS ---
${(pipelineResult.orchestratorSummary?.keyTakeaways || []).map((t) => `- ${t}`).join('\n')}

--- MENTOR BRIEFING ---
${pipelineResult.mentorAgent?.briefingSummary || 'N/A'}
Suggested Meeting Slots: ${(pipelineResult.mentorAgent?.suggestedSlots || []).join(', ')}

--- STUDENT MESSAGE (${selectedLanguage}) ---
${pipelineResult.communicationAgent?.translatedMessage || 'N/A'}
Channel: ${pipelineResult.communicationAgent?.selectedChannel || 'N/A'}
`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Pipeline Control & Student Meta */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" /> System Analysis & Notification Hub
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Reg: <span className="text-slate-700 font-mono font-bold">{student.rollNumber}</span> • {student.department}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              {student.name}
              <span
                className={`text-xs px-3 py-1 rounded-full border font-bold ${
                  student.riskScores.overallRiskLevel === 'Critical'
                    ? 'bg-red-50 text-red-600 border-red-200'
                    : student.riskScores.overallRiskLevel === 'High'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {student.riskScores.overallRiskLevel} Risk Status
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Overall Attendance:{' '}
              <span className="text-slate-800 font-bold">{student.attendanceData.overallPercentage}%</span> • Active Arrears:{' '}
              <span className="text-slate-800 font-bold">{student.academicData.arrears.length} Modules</span>
            </p>
          </div>

          {/* Controls: Target Language & Execute Button */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-indigo-600" />
              <label htmlFor="student-comm-lang" className="text-xs text-slate-600 font-semibold">Message Language:</label>
              <select
                id="student-comm-lang"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-white border border-slate-200 text-slate-800 text-xs font-semibold rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-xs"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            {/* Autonomous Auto-Dispatch Button */}
            <button
              onClick={handleAutonomousAutoDispatch}
              disabled={isAutoDispatching}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-emerald-400 shadow-md transition-all cursor-pointer"
              title="Automatically sends emails to Student, Mentor and HOD"
            >
              <Send className={`w-3.5 h-3.5 ${isAutoDispatching ? 'animate-spin text-emerald-400' : ''}`} />
              <span>{isAutoDispatching ? 'Auto-Dispatching Mails...' : 'Auto-Notify Student, Mentor & HOD'}</span>
            </button>
          </div>
        </div>

        {/* Live Autonomous Mail Dispatch Log */}
        {autoDispatchResult && autoDispatchResult.success && (
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900">
              <span className="flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Autonomous Multi-Stakeholder Mail Dispatched
              </span>
              <span className="text-[10px] font-mono text-slate-500">{autoDispatchResult.timestamp}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
              {autoDispatchResult.dispatches.map((d: any, idx: number) => (
                <div key={idx} className="p-3 rounded-2xl bg-slate-900 text-white space-y-1.5 shadow-sm">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-emerald-400 uppercase tracking-wider">{d.role}</span>
                    <span className="text-slate-400">{d.messageId}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-bold truncate">
                    To: <span className="text-indigo-300">{d.recipient}</span>
                  </p>
                  <p className="text-[10px] text-slate-400 italic line-clamp-1">
                    "{d.subject}"
                  </p>
                  <p className="text-[10px] text-slate-300 line-clamp-2 bg-slate-800 p-2 rounded-xl">
                    {d.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>


      {/* Interactive 6-Agent Flow Diagram / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {agentNodes.map((node) => {
          const Icon = node.icon;
          const isDone = node.activeStatus === 'Completed';

          return (
            <div
              key={node.id}
              className={`p-5 rounded-3xl border transition-all relative flex flex-col justify-between ${
                isDone
                  ? 'bg-white border-indigo-200 shadow-sm'
                  : isRunning
                  ? 'bg-indigo-50/50 border-indigo-200 animate-pulse'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold shrink-0">
                      <Icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 tracking-tight">{node.title}</h3>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{node.subAgents}</span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border ${
                      isDone
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : isRunning
                        ? 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}
                  >
                    {node.activeStatus}
                  </span>
                </div>

                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100 font-mono leading-relaxed mt-2">
                  {node.metrics}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pipeline Result Panel */}
      {pipelineResult && (
        <div className="space-y-6 animate-fadeIn">
          {/* Executive Summary Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">Multi-Agent Executive Synthesis & Strategy</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyReport}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 border border-slate-200 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Executive Insight */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1.5">
                    Integrated Consensus Summary
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {pipelineResult.orchestratorSummary?.executiveSummary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-800 mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Key Multi-Agent Takeaways:
                  </h4>
                  <ul className="space-y-2">
                    {pipelineResult.orchestratorSummary?.keyTakeaways?.map((takeaway, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-medium">
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Side Outcome & Targets */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2">
                  Target Recovery Metrics
                </h4>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1 font-semibold">
                      <span className="text-slate-500">Target Attendance:</span>
                      <span className="text-emerald-600 font-bold">
                        {pipelineResult.outcomeAgent?.targetAttendance}% (Current: {student.attendanceData.overallPercentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, pipelineResult.outcomeAgent?.targetAttendance || 80)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1 font-semibold">
                      <span className="text-slate-500">Target Marks Gain:</span>
                      <span className="text-indigo-600 font-bold">+{pipelineResult.outcomeAgent?.targetMarksGain} Points</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200/80">
                    <span className="text-[10px] text-indigo-700 uppercase tracking-wider font-bold block mb-0.5">
                      Intervention Success Probability
                    </span>
                    <span className="text-2xl font-black text-indigo-900">
                      {pipelineResult.outcomeAgent?.successProbability}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grid of Specialized Output Cards from Domain Agents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Academic Performance Agent Output */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <GraduationCap className="w-5 h-5 text-amber-600" />
                <h4 className="font-bold text-sm text-slate-900">1. Academic Performance Analysis</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">{pipelineResult.academicAgent?.marksTrend}</p>
              <p className="text-xs text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200/80 font-medium">
                <span className="font-bold uppercase tracking-wider text-[10px] text-amber-700 block mb-0.5">Insight:</span> {pipelineResult.academicAgent?.insight}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {pipelineResult.academicAgent?.weakTopics?.map((topic, i) => (
                  <span key={i} className="text-[10px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Attendance Risk Agent Output */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <CalendarCheck className="w-5 h-5 text-indigo-600" />
                <h4 className="font-bold text-sm text-slate-900">2. Attendance Risk Forecast</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">{pipelineResult.attendanceAgent?.trend}</p>
              <p className="text-xs text-red-700 bg-red-50 p-2.5 rounded-xl border border-red-200/80 font-bold">
                {pipelineResult.attendanceAgent?.shortagePrediction}
              </p>
              <p className="text-xs text-slate-600">
                <span className="text-slate-900 font-bold">Schedule Context:</span> {pipelineResult.attendanceAgent?.reasonHypothesis}
              </p>
            </div>

            {/* 3. Mentor Coordination Agent Output (Dark Spotlight Card) */}
            <div className="bg-indigo-900 text-white border border-indigo-800 rounded-3xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-indigo-800 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-300" />
                  <h4 className="font-bold text-sm text-white">3. Mentor Action & Briefing</h4>
                </div>
                <span className="bg-indigo-500/30 text-indigo-100 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  ACTIVE CASE
                </span>
              </div>
              <p className="text-xs text-indigo-100 leading-relaxed font-medium italic bg-white/5 p-3 rounded-2xl border border-white/10">
                "{pipelineResult.mentorAgent?.briefingSummary}"
              </p>
              <div>
                <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block mb-1.5">Suggested Meeting Slots:</span>
                <div className="flex flex-wrap gap-1.5">
                  {pipelineResult.mentorAgent?.suggestedSlots?.map((slot, i) => (
                    <span key={i} className="text-[10px] px-2.5 py-1 rounded-xl bg-white/10 text-white font-medium border border-white/10 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-indigo-300" /> {slot}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Student Communication Agent Output */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-bold text-sm text-slate-900">4. Student Communication Draft</h4>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  TONE: SUPPORTIVE
                </span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-xs text-slate-700 italic font-medium leading-relaxed">
                "{pipelineResult.communicationAgent?.translatedMessage}"
              </div>
              <div className="text-[11px] text-slate-500 flex items-center justify-between font-medium">
                <span>Channel: <strong className="text-slate-900">{pipelineResult.communicationAgent?.selectedChannel}</strong> ({pipelineResult.communicationAgent?.targetLanguage || selectedLanguage})</span>
                <span>Tone Score: <strong className="text-emerald-600 font-bold">{pipelineResult.communicationAgent?.toneScore}</strong></span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
