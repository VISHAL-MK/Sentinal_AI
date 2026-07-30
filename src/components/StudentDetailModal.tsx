import React from 'react';
import { StudentProfile } from '../types';
import { X, GraduationCap, CalendarCheck, Users, Mail, Phone, MapPin } from 'lucide-react';

interface StudentDetailModalProps {
  student: StudentProfile | null;
  onClose: () => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  student,
  onClose,
}) => {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono font-bold">
              {student.rollNumber}
            </span>
            <span className="text-xs text-slate-400 font-medium">• Year {student.year}, Sem {student.semester}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{student.name}</h2>
          <p className="text-xs text-slate-500 font-medium">{student.department}</p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Overall Attendance</span>
            <span className="text-lg font-black text-emerald-600 block">{student.attendanceData.overallPercentage}%</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Active Arrears</span>
            <span className="text-lg font-black text-amber-700 block">{student.academicData.arrears.length} Failed Modules</span>
          </div>
        </div>

        {/* Contact & Mentor Info */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-700 font-medium">
          <p className="flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-600" /> Mentor: <strong className="text-slate-900">{student.mentorName}</strong> ({student.mentorEmail})
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-indigo-600" /> Contact: <strong className="text-slate-900">{student.contactEmail}</strong> | {student.contactPhone}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-600" /> Commute Context: <span className="text-slate-700">{student.attendanceData.commuteScheduleFactors}</span>
          </p>
        </div>

        {/* Subjects & Internal Marks */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Internal Test Scores</h3>
          <div className="space-y-2">
            {student.academicData.internalMarks.map((m) => (
              <div key={m.subjectCode} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs flex items-center justify-between font-medium">
                <div>
                  <span className="font-bold text-slate-900">{m.subjectCode} - {m.subjectName}</span>
                  <p className="text-[10px] text-slate-500">Weak Topics: {m.topicWeaknesses.join(', ') || 'None'}</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-700">Int 1: <strong>{m.internal1}</strong> | Int 2: <strong>{m.internal2}</strong></span>
                  <span className={`block text-[10px] font-bold ${m.status === 'Pass' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {m.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
