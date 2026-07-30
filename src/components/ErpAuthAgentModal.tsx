import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { ShieldCheck, Key, UserCheck, Bot, Sparkles, X, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';

interface ErpAuthAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: StudentProfile[];
  onAuthenticated: (student: StudentProfile) => void;
}

export const ErpAuthAgentModal: React.FC<ErpAuthAgentModalProps> = ({
  isOpen,
  onClose,
  students,
  onAuthenticated,
}) => {
  const [rollNumber, setRollNumber] = useState<string>('21AI042');
  const [password, setPassword] = useState<string>('sece@2026');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [agentLogs, setAgentLogs] = useState<string[]>([]);
  const [authSuccess, setAuthSuccess] = useState<boolean>(false);
  const [loadedStudent, setLoadedStudent] = useState<StudentProfile | null>(null);

  if (!isOpen) return null;

  const handleQuickSelect = (roll: string) => {
    setRollNumber(roll);
    setPassword('sece@2026');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rollNumber.trim()) return;

    setIsAuthenticating(true);
    setAgentLogs([
      `[ERP AGENT 01] Connecting to SECE ERP Student Database Gateway...`,
      `[ERP AGENT 02] Verifying Roll No '${rollNumber.trim().toUpperCase()}' credentials...`,
    ]);

    try {
      const res = await fetch('/api/erp/login-fetch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rollNumber: rollNumber.trim(),
          password,
          students,
        }),
      });

      const json = await res.json();

      setTimeout(() => {
        if (json.success && json.student) {
          setAgentLogs((prev) => [
            ...prev,
            `[ERP AGENT 03] Identity Confirmed: ${json.student.name} (${json.student.department})`,
            `[ERP AGENT 04] Attendance Log: ${json.student.attendanceData.overallPercentage}% • Arrears: ${json.student.academicData.arrears.length}`,
            `[ERP AGENT 05] Authentication successful! Loading profile into 6-Agent Engine...`,
          ]);
          setAuthSuccess(true);
          setLoadedStudent(json.student);
        } else {
          setAgentLogs((prev) => [
            ...prev,
            `[ERP AGENT ERROR] Credentials invalid or record not found for Roll No ${rollNumber}.`,
          ]);
        }
        setIsAuthenticating(false);
      }, 600);
    } catch (err) {
      setAgentLogs((prev) => [...prev, `[ERP AGENT ERROR] Network timeout while contacting ERP portal.`]);
      setIsAuthenticating(false);
    }
  };

  const handleConfirmAndLoad = () => {
    if (loadedStudent) {
      onAuthenticated(loadedStudent);
      onClose();
      // Reset state for next time
      setAuthSuccess(false);
      setAgentLogs([]);
      setLoadedStudent(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 shadow-xl space-y-5 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-700 shrink-0">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">ERP Verification Agent</h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wider">
                Auth Agent
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Authenticate student via Roll Number & Password to fetch live ERP records
            </p>
          </div>
        </div>

        {/* Quick Test Credential Chips */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Quick Fill Test Roll Numbers:
          </span>
          <div className="flex flex-wrap gap-2">
            {students.slice(0, 4).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleQuickSelect(s.rollNumber)}
                className={`text-xs px-3 py-1.5 rounded-xl border font-bold transition cursor-pointer ${
                  rollNumber === s.rollNumber
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {s.rollNumber} ({s.name.split(' ')[0]})
              </button>
            ))}
          </div>
        </div>

        {/* Authentication Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-indigo-600" /> Student Roll Number:
            </label>
            <input
              type="text"
              required
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="e.g. 21AI042, 22CS118, 22EC095"
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-3 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-indigo-600" /> ERP Portal Password:
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter student password..."
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {!authSuccess && (
            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Key className={`w-4 h-4 ${isAuthenticating ? 'animate-spin' : ''}`} />
              <span>{isAuthenticating ? 'ERP Agent Authenticating...' : 'Authenticate & Fetch ERP Record'}</span>
            </button>
          )}
        </form>

        {/* Agent Console Stream */}
        {agentLogs.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1.5 shadow-inner">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <Bot className="w-3.5 h-3.5 text-indigo-400" /> ERP Verification Agent Console
              </span>
              <span>LIVE</span>
            </div>
            <div className="space-y-1 text-[11px] leading-relaxed max-h-36 overflow-y-auto">
              {agentLogs.map((log, i) => (
                <p key={i} className={log.includes('ERROR') ? 'text-red-400 font-bold' : log.includes('Confirmed') || log.includes('successful') ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                  {log}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Loaded Student Result Preview & Confirm Button */}
        {authSuccess && loadedStudent && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{loadedStudent.name}</h4>
                  <p className="text-xs text-slate-600 font-medium">{loadedStudent.rollNumber} • {loadedStudent.department}</p>
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-white text-emerald-700 border border-emerald-200">
                {loadedStudent.riskScores.overallRiskLevel} Risk
              </span>
            </div>

            <button
              onClick={handleConfirmAndLoad}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Load Into 6-Agent Engine</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
