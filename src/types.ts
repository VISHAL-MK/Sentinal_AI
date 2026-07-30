export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export interface InternalSubjectMark {
  subjectCode: string;
  subjectName: string;
  internal1: number; // out of 100
  internal2: number; // out of 100
  quizAvg: number; // out of 100
  examTrend: 'improving' | 'stable' | 'declining' | 'critical_drop';
  status: 'Pass' | 'At Risk' | 'Fail';
  topicWeaknesses: string[];
}

export interface ArrearSubject {
  subjectCode: string;
  subjectName: string;
  attempts: number;
  status: 'Active' | 'Backlog Risk' | 'Cleared';
}

export interface AssessmentGapData {
  missingAssignments: number;
  quizCompletionRate: number; // %
  lateSubmissions: number;
}

export interface AttendanceData {
  overallPercentage: number;
  weeklyTrend: { week: string; percentage: number }[];
  absencePatterns: {
    mondayFridayGaps: number;
    repeatedLateness: number;
    subjectWiseAbsences: Record<string, number>;
  };
  projectedPercentage: number;
  commuteScheduleFactors: string;
}

export interface PastIntervention {
  id: string;
  date: string;
  type: string;
  notes: string;
  outcomeStatus: 'Resolved' | 'In Progress' | 'Pending';
  marksImpactDelta?: number;
  attendanceImpactDelta?: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
  year: number;
  semester: number;
  preferredLanguage: string; // e.g. English, Tamil, Hindi, Spanish, French, Telugu, etc.
  mentorName: string;
  mentorEmail: string;
  contactEmail: string;
  contactPhone: string;
  academicData: {
    internalMarks: InternalSubjectMark[];
    arrears: ArrearSubject[];
    assessmentGap: AssessmentGapData;
  };
  attendanceData: AttendanceData;
  pastInterventions: PastIntervention[];
  riskScores: {
    academicScore: number; // 0 - 100
    attendanceScore: number; // 0 - 100
    overallRiskLevel: RiskLevel;
  };
}

export interface SubAgentDetails {
  id: string;
  name: string;
  roleDescription: string;
  cluster: 'academic' | 'attendance' | 'mentor' | 'communication' | 'outcome';
  keyMetricsKey?: string;
  status: 'active' | 'idle' | 'warning';
}

export interface AgentClusterMeta {
  id: 'academic' | 'attendance' | 'mentor' | 'communication' | 'outcome' | 'orchestrator';
  title: string;
  shortDesc: string;
  subAgents: SubAgentDetails[];
  color: string;
  iconName: string;
}

export interface PipelineExecutionResult {
  academicAgent?: {
    marksTrend: string;
    arrearsRisk: string;
    weakTopics: string[];
    assessmentGaps: string;
    riskScore: number;
    riskLevel: RiskLevel;
    insight: string;
  };
  attendanceAgent?: {
    trend: string;
    shortagePrediction: string;
    projectedPercentage: number;
    absencePatterns: string;
    thresholdWarning: string;
    reasonHypothesis: string;
  };
  mentorAgent?: {
    alertStatus: string;
    suggestedSlots: string[];
    briefingSummary: string;
    historyNote: string;
    actionItems: string[];
    followUpReminder: string;
  };
  communicationAgent?: {
    supportiveMessageEn: string;
    translatedMessage: string;
    targetLanguage: string;
    selectedChannel: string;
    channelReasoning: string;
    consentNeeded: boolean;
    toneScore: string;
  };
  outcomeAgent?: {
    targetAttendance: number;
    targetMarksGain: number;
    lmsRecoveryPlan: string;
    successProbability: number;
    impactSummary: string;
  };
  orchestratorSummary?: {
    executiveSummary: string;
    keyTakeaways: string[];
    priorityLevel: string;
  };
}
