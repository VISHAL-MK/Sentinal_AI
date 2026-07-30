import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { FlaskConical, Bot, Sparkles, Send, Cpu, CheckCircle2 } from 'lucide-react';

interface AgentPlaygroundViewProps {
  student: StudentProfile;
  onRunSubAgent: (agentType: string, promptNote?: string) => Promise<string>;
}

export const AgentPlaygroundView: React.FC<AgentPlaygroundViewProps> = ({
  student,
  onRunSubAgent,
}) => {
  const [customAgentName, setCustomAgentName] = useState('AURA AI Sub-Agent');
  const [promptInstruction, setPromptInstruction] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    const agentName = customAgentName.trim() || 'AURA AI Sub-Agent';
    const userPrompt = promptInstruction.trim() || 'Analyze performance and highlight key focus areas.';
    const res = await onRunSubAgent(agentName, userPrompt);
    setOutput(res);
    setLoading(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-700 font-bold shrink-0">
            <FlaskConical className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              AI Sub-Agent Execution Lab
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Give any prompt or custom task — the AI Sub-Agent will evaluate the student record and perform your requested analysis directly.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Bot className="w-4 h-4 text-indigo-600" /> Custom Sub-Agent Task
          </h3>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">Sub-Agent Role / Title (Optional):</label>
            <input
              type="text"
              value={customAgentName}
              onChange={(e) => setCustomAgentName(e.target.value)}
              placeholder="e.g. AURA AI Sub-Agent, Marks Predictor, Remedial Guide..."
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-2xl p-3 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">Student Context Evaluated:</label>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-mono space-y-1 font-medium">
              <p>Name: <strong className="text-slate-900 font-bold">{student.name}</strong></p>
              <p>Roll: <strong className="text-slate-900 font-bold">{student.rollNumber}</strong></p>
              <p>Attendance: <strong className="text-slate-900 font-bold">{student.attendanceData.overallPercentage}%</strong></p>
              <p>Risk: <strong className="text-indigo-600 font-bold">{student.riskScores.overallRiskLevel}</strong></p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">Your Custom AI Prompt / Question:</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <button
                type="button"
                onClick={() => setPromptInstruction('How many hours do I need to study daily to improve my grades and attendance?')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold border border-indigo-200/80 transition cursor-pointer"
              >
                ⏱️ How many hours to study?
              </button>
              <button
                type="button"
                onClick={() => setPromptInstruction('What is my current attendance percentage and attendance risk forecast?')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold border border-amber-200/80 transition cursor-pointer"
              >
                📅 Attendance Percentage & Risk Forecast
              </button>
              <button
                type="button"
                onClick={() => setPromptInstruction('Which subject should I focus on and what are the specific weak topics?')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200/80 transition cursor-pointer"
              >
                🎯 Which subject & topic to focus on?
              </button>
              <button
                type="button"
                onClick={() => setPromptInstruction('Provide full breakdown: attendance forecast, focus subject, weak topics, and recommended daily study hours.')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold border border-slate-300 transition cursor-pointer"
              >
                📊 Comprehensive Report
              </button>
            </div>
            <textarea
              value={promptInstruction}
              onChange={(e) => setPromptInstruction(e.target.value)}
              placeholder="Type any instruction, e.g. How many hours do I need to study? What is my attendance percentage? Which subject and topics should I focus on?"
              rows={4}
              className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-2xl p-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
            />
          </div>

          <button
            onClick={handleRun}
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Executing AI Prompt...' : `Execute Custom Prompt`}</span>
          </button>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-600" /> AI Execution Output Log
            </span>
            {output && (
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold uppercase tracking-wider">
                Output Ready
              </span>
            )}
          </h3>

          {!output && !loading && (
            <div className="py-20 text-center text-slate-400 space-y-2">
              <FlaskConical className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-xs font-medium">Type any prompt above and click "Execute Custom Prompt" to generate AI analysis.</p>
            </div>
          )}

          {loading && (
            <div className="py-20 text-center space-y-3">
              <Sparkles className="w-8 h-8 mx-auto text-indigo-600 animate-spin" />
              <p className="text-xs font-bold text-slate-700">AI Sub-Agent processing student record and user prompt...</p>
            </div>
          )}

          {output && !loading && (
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs whitespace-pre-line leading-relaxed border border-slate-800 shadow-inner">
              {output}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
