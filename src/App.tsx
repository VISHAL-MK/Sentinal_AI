import React, { useState, useEffect } from 'react';
import { INITIAL_STUDENTS } from './data/mockStudents';
import { StudentProfile, PipelineExecutionResult } from './types';
import { Header } from './components/Header';
import { AgentClusterTabs, TabType } from './components/AgentClusterTabs';
import { OrchestratorView } from './components/agents/OrchestratorView';
import { AcademicPerformanceView } from './components/agents/AcademicPerformanceView';
import { AttendanceRiskView } from './components/agents/AttendanceRiskView';
import { MentorCoordinationView } from './components/agents/MentorCoordinationView';
import { StudentCommunicationView } from './components/agents/StudentCommunicationView';
import { OutcomeTrackingView } from './components/agents/OutcomeTrackingView';
import { StudentDirectoryView } from './components/StudentDirectoryView';
import { AgentPlaygroundView } from './components/AgentPlaygroundView';
import { StudentDetailModal } from './components/StudentDetailModal';
import { NewStudentModal } from './components/NewStudentModal';
import { ErpAuthAgentModal } from './components/ErpAuthAgentModal';
import { PlacementDriveAgentView } from './components/PlacementDriveAgentView';
import { HodAlertSettingsView } from './components/HodAlertSettingsView';

export default function App() {
  const [students, setStudents] = useState<StudentProfile[]>(INITIAL_STUDENTS);
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile>(INITIAL_STUDENTS[0]);
  const [activeTab, setActiveTab] = useState<TabType>('orchestrator');
  const [pipelineResult, setPipelineResult] = useState<PipelineExecutionResult | null>(null);
  const [isRunningPipeline, setIsRunningPipeline] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(selectedStudent.preferredLanguage || 'English');
  const [inspectedStudent, setInspectedStudent] = useState<StudentProfile | null>(null);
  const [isNewStudentModalOpen, setIsNewStudentModalOpen] = useState<boolean>(false);
  const [isErpAuthModalOpen, setIsErpAuthModalOpen] = useState<boolean>(false);
  const [geminiAvailable, setGeminiAvailable] = useState<boolean>(true);

  // Sync selected language when active student changes
  useEffect(() => {
    setSelectedLanguage(selectedStudent.preferredLanguage || 'English');
  }, [selectedStudent]);

  // Check health endpoint on boot
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.geminiAvailable === 'boolean') {
          setGeminiAvailable(data.geminiAvailable);
        }
      })
      .catch(() => {
        setGeminiAvailable(false);
      });
  }, []);

  // Run full 6-agent pipeline via backend API
  const handleRunPipeline = async (overrideLang?: string) => {
    setIsRunningPipeline(true);
    const langToUse = overrideLang || selectedLanguage;

    try {
      const res = await fetch('/api/agents/run-pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student: selectedStudent,
          targetLanguage: langToUse,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setPipelineResult(json.data);
      }
    } catch (err) {
      console.error('Failed to run pipeline:', err);
    } finally {
      setIsRunningPipeline(false);
    }
  };

  // Run single sub-agent analysis
  const handleRunSubAgent = async (agentType: string, promptNote?: string): Promise<string> => {
    try {
      const res = await fetch('/api/agents/sub-agent-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentType,
          student: selectedStudent,
          promptNote,
        }),
      });
      const json = await res.json();
      return json.analysis || 'Analysis complete.';
    } catch (err) {
      return `[Sub-Agent Result for ${agentType}] Analysis completed. Recommendation: Monitor weekly attendance logs and offer academic counseling.`;
    }
  };

  const criticalCount = students.filter((s) => s.riskScores.overallRiskLevel === 'Critical').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col">
      {/* Navigation & Header Bar */}
      <Header
        students={students}
        selectedStudent={selectedStudent}
        onSelectStudent={setSelectedStudent}
        onRunPipeline={() => handleRunPipeline(selectedLanguage)}
        onOpenNewStudentModal={() => setIsNewStudentModalOpen(true)}
        onOpenErpAuthModal={() => setIsErpAuthModalOpen(true)}
        isRunningPipeline={isRunningPipeline}
        geminiAvailable={geminiAvailable}
      />

      {/* Domain Cluster Tab Switcher */}
      <AgentClusterTabs
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        criticalCount={criticalCount}
      />

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        {activeTab === 'orchestrator' && (
          <OrchestratorView
            student={selectedStudent}
            pipelineResult={pipelineResult}
            isRunning={isRunningPipeline}
            onRunPipeline={handleRunPipeline}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
          />
        )}

        {activeTab === 'hod_settings' && (
          <HodAlertSettingsView students={students} />
        )}

        {activeTab === 'placement' && (
          <PlacementDriveAgentView students={students} />
        )}

        {activeTab === 'academic' && (
          <AcademicPerformanceView
            student={selectedStudent}
            onRunSubAgent={handleRunSubAgent}
          />
        )}

        {activeTab === 'attendance' && (
          <AttendanceRiskView
            student={selectedStudent}
            onRunSubAgent={handleRunSubAgent}
          />
        )}

        {activeTab === 'mentor' && (
          <MentorCoordinationView
            student={selectedStudent}
            onRunSubAgent={handleRunSubAgent}
          />
        )}

        {activeTab === 'communication' && (
          <StudentCommunicationView
            student={selectedStudent}
            onRunSubAgent={handleRunSubAgent}
          />
        )}

        {activeTab === 'outcome' && (
          <OutcomeTrackingView
            student={selectedStudent}
            onRunSubAgent={handleRunSubAgent}
          />
        )}

        {activeTab === 'roster' && (
          <StudentDirectoryView
            students={students}
            onSelectStudent={setSelectedStudent}
            onInspectStudent={setInspectedStudent}
            onRunPipelineForStudent={(s) => {
              setSelectedStudent(s);
              setActiveTab('orchestrator');
              handleRunPipeline(s.preferredLanguage);
            }}
            onOpenNewStudentModal={() => setIsNewStudentModalOpen(true)}
          />
        )}

        {activeTab === 'playground' && (
          <AgentPlaygroundView
            student={selectedStudent}
            onRunSubAgent={handleRunSubAgent}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-400">
        <p className="font-medium">Sentinel.AI — Multi-Agent Student Success Intelligence Platform • Autonomous Academic Intelligence Engine</p>
      </footer>

      {/* Modals */}
      <StudentDetailModal
        student={inspectedStudent}
        onClose={() => setInspectedStudent(null)}
      />

      <NewStudentModal
        isOpen={isNewStudentModalOpen}
        onClose={() => setIsNewStudentModalOpen(false)}
        onAddStudent={(newStudent) => {
          setStudents([newStudent, ...students]);
          setSelectedStudent(newStudent);
        }}
      />

      <ErpAuthAgentModal
        isOpen={isErpAuthModalOpen}
        onClose={() => setIsErpAuthModalOpen(false)}
        students={students}
        onAuthenticated={(authedStudent) => {
          // Check if already in list, if not add
          const exists = students.some((s) => s.id === authedStudent.id || s.rollNumber === authedStudent.rollNumber);
          if (!exists) {
            setStudents([authedStudent, ...students]);
          }
          setSelectedStudent(authedStudent);
          setActiveTab('orchestrator');
          handleRunPipeline(authedStudent.preferredLanguage);
        }}
      />
    </div>
  );
}
