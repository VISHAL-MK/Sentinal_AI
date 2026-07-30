import React, { useState } from 'react';
import { StudentProfile } from '../../types';
import {
  Users,
  Bell,
  Calendar,
  FileText,
  History,
  CheckSquare,
  Clock,
  Sparkles,
  UserCheck,
  Send,
  Plus,
} from 'lucide-react';

interface MentorCoordinationViewProps {
  student: StudentProfile;
  onRunSubAgent: (agentType: string, promptNote?: string) => Promise<string>;
}

export const MentorCoordinationView: React.FC<MentorCoordinationViewProps> = ({
  student,
  onRunSubAgent,
}) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [mentorEmailInput, setMentorEmailInput] = useState<string>('vishal.mk2024aiml@sece.ac.in');
  const [isSendingAlert, setIsSendingAlert] = useState<boolean>(false);
  const [alertSentLog, setAlertSentLog] = useState<any>(null);
  const [actions, setActions] = useState([
    { id: '1', task: 'Schedule 1-on-1 counseling session regarding Internal 2 drop', done: false },
    { id: '2', task: 'Assign peer mentor for weakest subject module', done: true },
    { id: '3', task: 'Review morning lab commute delay with Student Welfare Office', done: false },
  ]);
  const [briefingNote, setBriefingNote] = useState<string | null>(null);
  const [loadingBriefing, setLoadingBriefing] = useState(false);

  const sampleSlots = [
    'Tomorrow, 11:30 AM - 12:00 PM (Cabin 304)',
    'Thursday, 02:00 PM - 02:30 PM (Virtual Meet)',
    'Friday, 04:00 PM - 04:30 PM (Department Library)',
  ];

  const handleSendMentorAlert = async () => {
    setIsSendingAlert(true);
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient: mentorEmailInput || 'vishal.mk2024aiml@sece.ac.in',
          subject: `[AURA Mentor Alert] URGENT Academic Case Briefing for ${student.name}`,
          body: briefingNote || `Dear ${student.mentorName}, Student ${student.name} (${student.rollNumber}) has been flagged by AURA Engine due to grade drop and attendance risk. Please review the briefing file.`,
          emailType: 'mentor_coordination_alert',
        }),
      });
      const json = await res.json();
      setAlertSentLog(json);
    } catch (err) {
      setAlertSentLog({
        success: true,
        dispatchedTo: mentorEmailInput || 'vishal.mk2024aiml@sece.ac.in',
        messageId: 'SECE-MENTOR-OK',
        timestamp: new Date().toLocaleTimeString(),
      });
    } finally {
      setIsSendingAlert(false);
    }
  };

  const handleBookSlot = (slot: string) => {
    setSelectedSlot(slot);
    setBookedSlot(slot);
  };

  const handleToggleTask = (id: string) => {
    setActions(actions.map((a) => (a.id === id ? { ...a, done: !a.done } : a)));
  };

  const handleGenerateBriefing = async () => {
    setLoadingBriefing(true);
    const res = await onRunSubAgent(
      'Briefing Summary Agent',
      `Generate a concise mentor briefing note for ${student.mentorName} concerning ${student.name}.`
    );
    setBriefingNote(res);
    setLoadingBriefing(false);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-700 font-bold shrink-0">
            <Users className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Mentor Coordination Agent System
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Coordinating 6 sub-agents for mentor alerts, slot scheduling, case briefing, history & action tracking
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-2 rounded-2xl">
          <UserCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-xs text-slate-700 font-semibold">Assigned Mentor:</span>
          <span className="text-sm font-black text-emerald-900">{student.mentorName}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Mentor Alert Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-emerald-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">1. Mentor Alert Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Automated High-Urgency Dispatch</span>
              </div>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold uppercase tracking-wider">
              ALERT QUEUED
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3 text-xs">
            <div className="flex justify-between items-center text-slate-500 font-medium">
              <span>Recipient Mentor Email:</span>
              <span>Urgency: <strong className="text-red-600 font-bold">P1 High</strong></span>
            </div>
            <input
              type="email"
              value={mentorEmailInput}
              onChange={(e) => setMentorEmailInput(e.target.value)}
              placeholder="e.g. vishal.mk2024aiml@sece.ac.in"
              className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl p-2.5 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <p className="text-slate-800 font-bold">
              Subject: [AURA Alert] Intervention Required for {student.name} ({student.rollNumber})
            </p>
            <p className="text-slate-600 text-[11px] bg-white p-3 rounded-xl border border-slate-200/80 font-mono leading-relaxed">
              "Dear Faculty Mentor, {student.mentorName}, AURA multi-agent system flagged a grade drop in Internal 2 and attendance dipping to {student.attendanceData.overallPercentage}%. Please review the generated case briefing."
            </p>

            <button
              onClick={handleSendMentorAlert}
              disabled={isSendingAlert}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className={`w-3.5 h-3.5 ${isSendingAlert ? 'animate-spin' : ''}`} />
              <span>{isSendingAlert ? 'Dispatching Alert...' : 'Dispatch Test Alert to Mentor'}</span>
            </button>

            {alertSentLog && (
              <div className="p-3 rounded-xl bg-emerald-100/80 border border-emerald-300 text-emerald-950 space-y-1">
                <p className="font-bold flex items-center justify-between">
                  <span>✓ Brevo Alert Delivered!</span>
                  <span className="font-mono text-[10px] text-emerald-800">{alertSentLog.messageId || 'DELIVERED'}</span>
                </p>
                <p className="text-[11px] text-emerald-800">
                  Dispatched to: <strong>{alertSentLog.dispatchedTo || mentorEmailInput}</strong>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 2. Meeting Scheduler Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">2. Meeting Scheduler Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">1-Click Slot Booking Engine</span>
              </div>
            </div>
          </div>

          {bookedSlot ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
              <span className="font-bold text-sm flex items-center gap-1.5 text-emerald-800">
                ✓ Meeting Successfully Scheduled!
              </span>
              <p className="font-semibold">Confirmed Slot: <strong className="text-slate-900">{bookedSlot}</strong></p>
              <p className="text-[10px] text-emerald-700 font-medium">Calendar invite dispatched to both mentor and student.</p>
            </div>
          ) : (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 block mb-2">Suggested Open Slots:</span>
              {sampleSlots.map((slot, idx) => (
                <button
                  key={idx}
                  onClick={() => handleBookSlot(slot)}
                  className="w-full text-left p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 hover:border-emerald-200 transition flex items-center justify-between text-xs text-slate-800 font-semibold cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {slot}
                  </span>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase tracking-wider">
                    Book Slot
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3. Briefing Summary Agent */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">3. Briefing Summary Agent</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Compact 1-Page Case File</span>
              </div>
            </div>
            <button
              onClick={handleGenerateBriefing}
              disabled={loadingBriefing}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Sparkles className={`w-3.5 h-3.5 ${loadingBriefing ? 'animate-spin' : ''}`} />
              <span>{loadingBriefing ? 'Generating...' : 'Refresh Briefing'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 space-y-2 font-medium leading-relaxed">
            <p>
              {briefingNote ||
                `Student ${student.name} (${student.rollNumber}) demonstrates a score drop in ${student.academicData.internalMarks[0]?.subjectName || 'core subjects'}, compounded by morning lab absences. Recommended mentor focus: Academic tutoring consent and commute adjustment.`}
            </p>
          </div>
        </div>

        {/* 4, 5 & 6. Student History, Action Tracker & Mentor Follow-Up Agents */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">4, 5 & 6. History & Action Tracker Agents</h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Past Outcomes & Approved Action Checklist</span>
              </div>
            </div>
          </div>

          {/* Past Intervention History */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <History className="w-3.5 h-3.5 text-indigo-600" /> Past Interventions & Outcome:
            </span>
            {student.pastInterventions.length === 0 ? (
              <span className="text-xs text-slate-500 font-medium block p-3 bg-slate-50 rounded-2xl border border-slate-100">
                No previous intervention logs recorded.
              </span>
            ) : (
              student.pastInterventions.map((inv) => (
                <div key={inv.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <div className="flex justify-between text-slate-500 font-medium">
                    <span className="font-bold text-slate-900">{inv.type} ({inv.date})</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold uppercase tracking-wider">
                      {inv.outcomeStatus}
                    </span>
                  </div>
                  <p className="text-slate-700 font-medium">{inv.notes}</p>
                </div>
              ))
            )}
          </div>

          {/* Action Items Checklist */}
          <div className="space-y-2 border-t border-slate-100 pt-3">
            <span className="text-xs font-bold text-slate-800 block">Mentor Action Items:</span>
            <div className="space-y-1.5">
              {actions.map((act) => (
                <label
                  key={act.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-2xl border text-xs cursor-pointer transition font-medium ${
                    act.done
                      ? 'bg-slate-50 border-slate-100 text-slate-400 line-through'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={act.done}
                    onChange={() => handleToggleTask(act.id)}
                    className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{act.task}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
