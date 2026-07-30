import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Briefcase, Building2, CheckCircle2, XCircle, Send, Sparkles, Filter, Award, Mail, ShieldAlert, FileText, ArrowRight } from 'lucide-react';

interface PlacementDriveAgentViewProps {
  students: StudentProfile[];
}

export const PlacementDriveAgentView: React.FC<PlacementDriveAgentViewProps> = ({ students }) => {
  const [companyName, setCompanyName] = useState<string>('Zoho Corporation');
  const [jobRole, setJobRole] = useState<string>('Member Technical Staff (AI Engineer)');
  const [packageCTC, setPackageCTC] = useState<string>('12.0 LPA');
  const [minAttendance, setMinAttendance] = useState<number>(75);
  const [maxArrears, setMaxArrears] = useState<number>(0);
  const [minInternalAvg, setMinInternalAvg] = useState<number>(65);
  const [requiredSkills, setRequiredSkills] = useState<string>('Python, Machine Learning, Data Structures, SQL');
  const [demoEmail, setDemoEmail] = useState<string>('vishal.mk2024aiml@sece.ac.in');

  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [filterResult, setFilterResult] = useState<any>(null);

  const handleRunPlacementFilter = async () => {
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/agents/placement-filter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          jobRole,
          packageCTC,
          minAttendance,
          maxArrears,
          minInternalAvg,
          requiredSkills,
          students,
          recipientEmail: demoEmail || 'vishal.mk2024aiml@sece.ac.in',
        }),
      });

      const json = await res.json();
      setFilterResult(json);
    } catch (err) {
      console.error('Placement filter failed:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" /> AI Placement & Drive Agent
              </span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                Automated Eligibility Engine
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Campus Placement Eligibility & Drive Invitation Agent
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-medium leading-relaxed">
              Define recruitment drive criteria. The AI Agent automatically screens every student based on attendance, arrear backlogs, and internal test performance, then sends official drive invitation mails exclusively to shortlisted, eligible students.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-xs space-y-1 shrink-0">
            <p className="text-slate-300 font-bold flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-indigo-400" /> Notification Target:
            </p>
            <p className="font-mono font-bold text-emerald-300">{demoEmail}</p>
          </div>
        </div>
      </div>

      {/* Grid: Drive Criteria Form & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
              <Building2 className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Campus Drive Criteria</h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Company Name:</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Job Role / Designation:</label>
              <input
                type="text"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">CTC Package:</label>
                <input
                  type="text"
                  value={packageCTC}
                  onChange={(e) => setPackageCTC(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Max Arrears:</label>
                <select
                  value={maxArrears}
                  onChange={(e) => setMaxArrears(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value={0}>0 Arrears (No Standing History)</option>
                  <option value={1}>Max 1 Standing Arrear</option>
                  <option value={2}>Max 2 Arrears</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Min Attendance %:</label>
                <input
                  type="number"
                  value={minAttendance}
                  onChange={(e) => setMinAttendance(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Min Internal %:</label>
                <input
                  type="number"
                  value={minInternalAvg}
                  onChange={(e) => setMinInternalAvg(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Required Tech Stack / Skills:</label>
              <input
                type="text"
                value={requiredSkills}
                onChange={(e) => setRequiredSkills(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-1 pt-1">
              <label className="font-bold text-slate-800 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-600" /> Target Delivery Email:
              </label>
              <input
                type="email"
                value={demoEmail}
                onChange={(e) => setDemoEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-indigo-700 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <button
              onClick={handleRunPlacementFilter}
              disabled={isEvaluating}
              className="w-full mt-2 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${isEvaluating ? 'animate-spin' : ''}`} />
              <span>{isEvaluating ? 'Screening Candidates & Sending Invitations...' : 'Screen Candidates & Send Drive Mails'}</span>
            </button>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-2 space-y-4">
          {!filterResult && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center space-y-3 shadow-xs">
              <div className="w-14 h-14 rounded-3xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center border border-indigo-100">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Placement Screening Ready</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Click <strong>"Screen Candidates & Send Drive Mails"</strong> to evaluate all {students.length} students against cutoff rules and automatically dispatch invitation emails exclusively to eligible candidates.
              </p>
            </div>
          )}

          {filterResult && filterResult.success && (
            <div className="space-y-4">
              {/* Summary Metrics Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Evaluated</span>
                  <p className="text-2xl font-black text-slate-900">{filterResult.summary.totalEvaluated}</p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Eligible Candidates</span>
                  <p className="text-2xl font-black text-emerald-700">{filterResult.summary.eligibleCount}</p>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">Ineligible</span>
                  <p className="text-2xl font-black text-rose-700">{filterResult.summary.ineligibleCount}</p>
                </div>
              </div>

              {/* Invitation Delivered Confirmation */}
              <div className="p-5 rounded-3xl bg-slate-900 text-white shadow-xl space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Drive Invitations Sent to Eligible Students</h4>
                      <p className="text-xs text-slate-400">Recipient: <span className="text-indigo-300 font-mono font-bold">{filterResult.dispatchedEmail.recipient}</span></p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    DELIVERED TO ELIGIBLE STUDENTS
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-xs space-y-1.5 font-mono">
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>Subject: <strong className="text-white">{filterResult.dispatchedEmail.subject}</strong></span>
                    <span className="text-emerald-400 font-bold">✓ Sent to Shortlisted Candidates</span>
                  </div>
                  <p className="text-emerald-300 font-bold text-[11px]">
                    Message sent to eligible students:
                  </p>
                  <p className="text-slate-300 text-[11px] whitespace-pre-line leading-relaxed border-t border-slate-700/60 pt-2">
                    {filterResult.dispatchedEmail.body}
                  </p>
                </div>
              </div>

              {/* Candidate Screening List */}
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
                  <span>Candidate Eligibility Breakdown</span>
                  <span className="text-xs text-slate-500 font-normal">AI Rule Evaluation Engine</span>
                </h3>

                <div className="space-y-3">
                  {filterResult.evaluations.map((cand: any) => (
                    <div
                      key={cand.studentId}
                      className={`p-4 rounded-2xl border transition ${
                        cand.isEligible
                          ? 'bg-emerald-50/50 border-emerald-200'
                          : 'bg-slate-50 border-slate-200/80'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold shrink-0 ${
                              cand.isEligible
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {cand.isEligible ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                              {cand.name}
                              <span className="text-xs font-mono font-medium text-slate-500">({cand.rollNumber})</span>
                            </h4>
                            <p className="text-xs text-slate-600 font-medium">
                              {cand.department} • Attendance: <strong className={cand.attendance < minAttendance ? 'text-rose-600' : 'text-slate-900'}>{cand.attendance}%</strong> • Arrears: <strong className={cand.arrearsCount > maxArrears ? 'text-rose-600' : 'text-slate-900'}>{cand.arrearsCount}</strong> • Score: <strong>{cand.avgScore}%</strong>
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-xs px-3 py-1 rounded-full font-bold self-start sm:self-center border ${
                            cand.isEligible
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          {cand.isEligible ? 'Eligible for Drive' : 'Ineligible'}
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-slate-600 font-medium bg-white/80 p-2.5 rounded-xl border border-slate-100">
                        <strong>AI Assessment:</strong> {cand.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
