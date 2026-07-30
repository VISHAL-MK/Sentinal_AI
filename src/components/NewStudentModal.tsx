import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { X, Plus, Sparkles } from 'lucide-react';

interface NewStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddStudent: (student: StudentProfile) => void;
}

export const NewStudentModal: React.FC<NewStudentModalProps> = ({
  isOpen,
  onClose,
  onAddStudent,
}) => {
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [department, setDepartment] = useState('Computer Science Engineering');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [attendance, setAttendance] = useState(65);
  const [arrearsCount, setArrearsCount] = useState(1);
  const [mentorName, setMentorName] = useState('Dr. Sarah Jenkins');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !rollNumber) return;

    const newStudent: StudentProfile = {
      id: `stu-${Date.now()}`,
      name,
      rollNumber,
      department,
      year: 3,
      semester: 5,
      preferredLanguage,
      mentorName,
      mentorEmail: `${mentorName.toLowerCase().replace(/[^a-z]/g, '')}@university.edu`,
      contactEmail: `${name.toLowerCase().replace(/[^a-z]/g, '')}@student.edu`,
      contactPhone: '+91 98765 00000',
      academicData: {
        internalMarks: [
          {
            subjectCode: 'CS501',
            subjectName: 'Core Algorithms & Systems',
            internal1: 75,
            internal2: 48,
            quizAvg: 55,
            examTrend: 'critical_drop',
            status: 'At Risk',
            topicWeaknesses: ['Dynamic Programming', 'Graph Shortest Paths'],
          },
          {
            subjectCode: 'CS502',
            subjectName: 'Database Architecture',
            internal1: 80,
            internal2: 72,
            quizAvg: 78,
            examTrend: 'stable',
            status: 'Pass',
            topicWeaknesses: ['B-Tree Indexing'],
          },
        ],
        arrears: arrearsCount > 0 ? [{ subjectCode: 'CS301', subjectName: 'Discrete Structures', attempts: 1, status: 'Active' }] : [],
        assessmentGap: { missingAssignments: 3, quizCompletionRate: 60, lateSubmissions: 2 },
      },
      attendanceData: {
        overallPercentage: Number(attendance),
        weeklyTrend: [
          { week: 'Wk 1', percentage: 85 },
          { week: 'Wk 2', percentage: 78 },
          { week: 'Wk 3', percentage: 72 },
          { week: 'Wk 4', percentage: 68 },
          { week: 'Wk 5', percentage: Number(attendance) },
        ],
        absencePatterns: {
          mondayFridayGaps: 4,
          repeatedLateness: 5,
          subjectWiseAbsences: { 'Lab Module': 4 },
        },
        projectedPercentage: Number(attendance) - 4,
        commuteScheduleFactors: '18 km daily commute + early morning practical class',
      },
      pastInterventions: [],
      riskScores: {
        academicScore: attendance < 75 || arrearsCount > 0 ? 82 : 25,
        attendanceScore: attendance < 75 ? 88 : 20,
        overallRiskLevel: attendance < 70 || arrearsCount > 1 ? 'Critical' : attendance < 78 ? 'High' : 'Low',
      },
    };

    onAddStudent(newStudent);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 shadow-xl space-y-5 relative">
        <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 transition">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Plus className="w-5 h-5 text-indigo-600" /> Create Student Profile
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
          <div className="space-y-1">
            <label className="text-slate-800 font-bold block">Student Full Name:</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rohan Verma"
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-800 font-bold block">Roll Number:</label>
            <input
              type="text"
              required
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="e.g. 22CS095"
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-mono font-bold"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-800 font-bold block">Department:</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
            >
              <option value="Computer Science Engineering">Computer Science Engineering</option>
              <option value="Artificial Intelligence & ML">Artificial Intelligence & ML</option>
              <option value="Electronics & Communication">Electronics & Communication</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-slate-800 font-bold block">Overall Attendance %:</label>
              <input
                type="number"
                min={20}
                max={100}
                value={attendance}
                onChange={(e) => setAttendance(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-800 font-bold block">Active Arrears Count:</label>
              <input
                type="number"
                min={0}
                max={10}
                value={arrearsCount}
                onChange={(e) => setArrearsCount(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-800 font-bold block">Preferred Language:</label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
            >
              <option value="English">English</option>
              <option value="Tamil">Tamil</option>
              <option value="Hindi">Hindi</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="Telugu">Telugu</option>
              <option value="Malayalam">Malayalam</option>
              <option value="Kannada">Kannada</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition cursor-pointer"
          >
            Save & Add Student
          </button>
        </form>
      </div>
    </div>
  );
};
