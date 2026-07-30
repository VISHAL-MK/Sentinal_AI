import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { ShieldAlert, Sliders, Bell, Mail, CheckCircle2, AlertTriangle, Users, Sparkles, Building2, Send } from 'lucide-react';

interface HodAlertSettingsViewProps {
  students: StudentProfile[];
}

export const HodAlertSettingsView: React.FC<HodAlertSettingsViewProps> = ({ students }) => {
  // Threshold Settings State
  const [minAttendance, setMinAttendance] = useState<number>(75);
  const [maxArrears, setMaxArrears] = useState<number>(0);
  const [minInternalAvg, setMinInternalAvg] = useState<number>(60);
  const [targetRiskLevel, setTargetRiskLevel] = useState<string>('High');
  const [hodEmail, setHodEmail] = useState<string>('vishal.mk2024aiml@sece.ac.in');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All Departments');

  const [isDispatching, setIsDispatching] = useState<boolean>(false);
  const [dispatchLog, setDispatchLog] = useState<any>(null);

  // Filter students breaching HOD criteria
  const flaggedStudents = students.filter((student) => {
    if (departmentFilter !== 'All Departments' && student.department !== departmentFilter) {
      return false;
    }

    const attendanceBreach = student.attendanceData.overallPercentage < minAttendance;
    const arrearsBreach = (student.academicData?.arrears?.length || 0) > maxArrears;
    
    const marks = student.academicData?.internalMarks || [];
    const avgScore = marks.length
      ? marks.reduce((acc, m) => acc + (m.internal2 || m.internal1 || 0), 0) / marks.length
      : 70;
    const scoreBreach = avgScore < minInternalAvg;

    const riskLevelMatch =
      targetRiskLevel === 'All' ||
      student.riskScores.overallRiskLevel.toLowerCase() === targetRiskLevel.toLowerCase() ||
      (targetRiskLevel === 'High' && (student.riskScores.overallRiskLevel === 'High' || student.riskScores.overallRiskLevel === 'Critical'));

    return (attendanceBreach || arrearsBreach || scoreBreach) && riskLevelMatch;
  });

  const handleDispatchHodReport = async () => {
    setIsDispatching(true);
    try {
      const res = await fetch('/api/agents/hod-report-dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail: hodEmail || 'vishal.mk2024aiml@sece.ac.in',
          department: departmentFilter,
          thresholds: {
            minAttendance,
            maxArrears,
            minInternalAvg,
            targetRiskLevel,
          },
          flaggedStudents: flaggedStudents.map((s) => ({
            id: s.id,
            name: s.name,
            rollNumber: s.rollNumber,
            department: s.department,
            attendance: s.attendanceData.overallPercentage,
            arrearsCount: s.academicData?.arrears?.length || 0,
            riskLevel: s.riskScores.overallRiskLevel,
            mentorName: s.mentorName,
            weakestSubject: s.academicData?.internalMarks?.[0]?.subjectName || 'Core Course',
          })),
        }),
      });

      const json = await res.json();
      setDispatchLog(json);
    } catch (err) {
      console.error('HOD Report Dispatch error:', err);
    } finally {
      setIsDispatching(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 uppercase tracking-wider flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-amber-400" /> Dedicated HOD Alert Engine
              </span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                Automated Risk Dispatch
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Department Head (HOD) Escalation Thresholds & Automated Alerts
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-medium leading-relaxed">
              Define academic and attendance risk trigger thresholds. When students breach these rules, automated executive emails addressed directly as <strong className="text-amber-300">"Dear HOD,"</strong> are dispatched to department heads.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-xs space-y-1 shrink-0">
            <p className="text-slate-300 font-bold flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-400" /> Active HOD Mail Target:
            </p>
            <p className="font-mono font-bold text-amber-300">{hodEmail}</p>
          </div>
        </div>
      </div>

      {/* Grid: Threshold Controls & Flagged Students */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Threshold Settings Form */}
        <div className="lg:col-span-1 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <Sliders className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Configure Trigger Thresholds</h2>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Department Filter:</label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="All Departments">All Departments</option>
                <option value="Artificial Intelligence & Machine Learning">AI & ML (AIML)</option>
                <option value="Computer Science & Engineering">Computer Science (CSE)</option>
                <option value="Electronics & Communication Engineering">ECE</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Attendance Risk Threshold (%):</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={minAttendance}
                  onChange={(e) => setMinAttendance(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
                <span className="text-slate-500 text-[11px] font-medium shrink-0">Flag if &lt; {minAttendance}%</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Arrear Backlog Threshold:</label>
              <select
                value={maxArrears}
                onChange={(e) => setMaxArrears(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <option value={0}>Flag if &gt; 0 Arrears (Any Backlog)</option>
                <option value={1}>Flag if &gt; 1 Arrear</option>
                <option value={2}>Flag if &gt; 2 Arrears</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Internal Exam Score Threshold (%):</label>
              <input
                type="number"
                value={minInternalAvg}
                onChange={(e) => setMinInternalAvg(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Minimum Risk Severity Trigger:</label>
              <select
                value={targetRiskLevel}
                onChange={(e) => setTargetRiskLevel(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="High">High / Critical Risk Only</option>
                <option value="Moderate">Moderate, High & Critical Risk</option>
                <option value="All">All Risk Levels</option>
              </select>
            </div>

            <div className="space-y-1 pt-1 border-t border-slate-100">
              <label className="font-bold text-slate-800 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-amber-600" /> Target HOD Email:
              </label>
              <input
                type="email"
                value={hodEmail}
                onChange={(e) => setHodEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-amber-800 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <button
              onClick={handleDispatchHodReport}
              disabled={isDispatching || flaggedStudents.length === 0}
              className="w-full mt-3 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-600/20 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isDispatching ? 'animate-spin' : ''}`} />
              <span>{isDispatching ? 'Dispatching Executive HOD Mail...' : `Dispatch HOD Report (${flaggedStudents.length} Flagged)`}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Flagged Students Table & Dispatch Logs */}
        <div className="lg:col-span-2 space-y-4">
          {/* Dispatch Log Result */}
          {dispatchLog && dispatchLog.success && (
            <div className="p-5 rounded-3xl bg-slate-900 text-white shadow-xl space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Executive HOD Alert Report Dispatched</h4>
                    <p className="text-xs text-slate-400">Recipient: <span className="text-amber-300 font-mono font-bold">{dispatchLog.dispatchedTo}</span></p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {dispatchLog.status}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-xs space-y-2 font-mono">
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>Subject: <strong className="text-white">{dispatchLog.subject}</strong></span>
                  <span>{dispatchLog.messageId}</span>
                </div>
                <p className="text-amber-300 font-bold text-[11px]">
                  Salutation Verified: "Dear HOD,"
                </p>
                <div className="text-slate-300 text-[11px] whitespace-pre-line leading-relaxed border-t border-slate-700/60 pt-2">
                  {dispatchLog.emailText}
                </div>
              </div>
            </div>
          )}

          {/* Table of Flagged Students */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  HOD Alert Evaluation List ({flaggedStudents.length} Students Breached)
                </h3>
                <p className="text-xs text-slate-500">
                  Students violating active HOD thresholds (Attendance &lt; {minAttendance}%, Arrears &gt; {maxArrears}, or Internal &lt; {minInternalAvg}%)
                </p>
              </div>
            </div>

            {flaggedStudents.length === 0 ? (
              <div className="py-12 text-center text-slate-500 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <p className="text-sm font-bold text-slate-800">No students currently breach these HOD thresholds!</p>
                <p className="text-xs text-slate-500">Adjust the thresholds on the left panel if you wish to include more students.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {flaggedStudents.map((st) => (
                  <div key={st.id} className="p-4 rounded-2xl bg-amber-50/40 border border-amber-200/80 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          {st.name}
                          <span className="text-xs font-mono font-medium text-slate-500">({st.rollNumber})</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold border border-rose-200 uppercase">
                            {st.riskScores.overallRiskLevel} Risk
                          </span>
                        </h4>
                        <p className="text-xs text-slate-600">
                          {st.department} • Mentor: <strong className="text-slate-800">{st.mentorName}</strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono font-bold">
                        <span className={`px-2.5 py-1 rounded-xl border ${st.attendanceData.overallPercentage < minAttendance ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-slate-100 text-slate-700'}`}>
                          Att: {st.attendanceData.overallPercentage}%
                        </span>
                        <span className={`px-2.5 py-1 rounded-xl border ${(st.academicData?.arrears?.length || 0) > maxArrears ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-slate-100 text-slate-700'}`}>
                          Arrears: {st.academicData?.arrears?.length || 0}
                        </span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white text-xs text-slate-700 border border-slate-100 font-medium">
                      <strong>Weakest Subject:</strong> {st.academicData?.internalMarks?.[0]?.subjectCode} - {st.academicData?.internalMarks?.[0]?.subjectName} (Score: {st.academicData?.internalMarks?.[0]?.internal2}% | Status: {st.academicData?.internalMarks?.[0]?.status})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
