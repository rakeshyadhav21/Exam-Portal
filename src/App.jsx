import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppProviders from "./contexts/AppProviders";
import { useAuth } from "./hooks/useAppContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";
import PublicLayout from "./components/layout/PublicLayout";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import ForgotPassword from "./features/auth/pages/ForgotPassword";
import ResetPassword from "./features/auth/pages/ResetPassword";
import StudentDashboard from "./features/student/pages/StudentDashboard";
import AvailableExams from "./features/student/pages/AvailableExams";
import { ExamInstructionsRoute, StudentAttemptRoute } from "./features/student/pages/StudentExamRoutes";
import ExamRoom from "./features/student/pages/ExamRoom";
import CodingWorkspace from "./features/student/pages/CodingWorkspace";
import SubmissionStatus from "./features/student/pages/SubmissionStatus";
import StudentResults from "./features/student/pages/StudentResults";
import ExamHistory from "./features/student/pages/ExamHistory";
import StudentProfile from "./features/student/pages/StudentProfile";
import Practice from "./features/student/pages/Practice";
import ExaminerDashboard from "./features/examiner/pages/ExaminerDashboard";
import ExamList from "./features/examiner/pages/ExamList";
import ExamBuilder from "./features/examiner/pages/ExamBuilder";
import ExamPreview from "./features/examiner/pages/ExamPreview";
import QuestionBank from "./features/examiner/pages/QuestionBank";
import QuestionEditor from "./features/examiner/pages/QuestionEditor";
import TestCaseEditor from "./features/examiner/pages/TestCaseEditor";
import CandidateAssignment from "./features/examiner/pages/CandidateAssignment";
import LiveMonitoring from "./features/examiner/pages/LiveMonitoring";
import ManualGrading from "./features/examiner/pages/ManualGrading";
import ExaminerAnalytics from "./features/examiner/pages/ExaminerAnalytics";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import UserManagement from "./features/admin/pages/UserManagement";
import RoleManagement from "./features/admin/pages/RoleManagement";
import InstitutionManagement from "./features/admin/pages/InstitutionManagement";
import GroupManagement from "./features/admin/pages/GroupManagement";
import GlobalExamOverview from "./features/admin/pages/GlobalExamOverview";
import LanguageSettings from "./features/admin/pages/LanguageSettings";
import PlatformSettings from "./features/admin/pages/PlatformSettings";
import AuditLogs from "./features/admin/pages/AuditLogs";
import SystemHealth from "./features/admin/pages/SystemHealth";
import { authService } from "./services/authService";

function LandingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Online examination and coding platform</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">Assess skills. Track progress. Build confidence.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Create assessments, take timed exams, solve coding problems and review performance in one place.</p>
      <div className="mt-8 flex gap-3"><a className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white" href="/login">Sign in</a><a className="rounded-xl border px-5 py-3 font-semibold" href="/register">Create account</a></div>
    </div>
  );
}

function AuthenticatedApp() {
  const { login, register, loading, user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
      <Route path="/login" element={<Login onLogin={login} loading={loading} />} />
      <Route path="/register" element={<Register onRegister={register} loading={loading} />} />
      <Route path="/forgot-password" element={<ForgotPassword onSubmit={authService.forgotPassword} loading={loading} />} />
      <Route path="/reset-password" element={<ResetPassword onResetPassword={authService.resetPassword} loading={loading} />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleBasedRoute allowedRoles={["student"]} />}>
          <Route path="/student" element={<StudentDashboard user={user} />} />
          <Route path="/student/exams" element={<AvailableExams />} />
          <Route path="/student/exams/:examId/instructions" element={<ExamInstructionsRoute />} />
          <Route path="/student/exam-room" element={<Navigate to="/student/exams" replace />} />
          <Route path="/student/attempts/:attemptId" element={<StudentAttemptRoute />} />
          <Route path="/student/workspace" element={<CodingWorkspace />} />
          <Route path="/student/submission-status" element={<SubmissionStatus />} />
          <Route path="/student/results/:resultId" element={<StudentResults />} />
          <Route path="/student/history" element={<ExamHistory />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/practice" element={<Practice />} />
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={["examiner", "admin"]} />}>
          <Route path="/examiner" element={<ExaminerDashboard user={user} />} />
          <Route path="/examiner/exams" element={<ExamList />} />
          <Route path="/examiner/exams/create" element={<ExamBuilder />} />
          <Route path="/examiner/exams/:examId/preview" element={<ExamPreview />} />
          <Route path="/examiner/exams/:examId/edit" element={<ExamBuilder />} />
          <Route path="/examiner/questions" element={<QuestionBank />} />
          <Route path="/examiner/questions/create" element={<QuestionEditor />} />
          <Route path="/examiner/questions/:questionId/edit" element={<QuestionEditor />} />
          <Route path="/examiner/questions/:questionId/test-cases" element={<TestCaseEditor />} />
          <Route path="/examiner/candidates" element={<CandidateAssignment />} />
          <Route path="/examiner/monitoring" element={<LiveMonitoring />} />
          <Route path="/examiner/grading" element={<ManualGrading />} />
          <Route path="/examiner/analytics" element={<ExaminerAnalytics />} />
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/roles" element={<RoleManagement />} />
          <Route path="/admin/institutions" element={<InstitutionManagement />} />
          <Route path="/admin/groups" element={<GroupManagement />} />
          <Route path="/admin/exams" element={<GlobalExamOverview />} />
          <Route path="/admin/languages" element={<LanguageSettings />} />
          <Route path="/admin/settings" element={<PlatformSettings />} />
          <Route path="/admin/audit-logs" element={<AuditLogs />} />
          <Route path="/admin/system-health" element={<SystemHealth />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProviders authApi={authService}>
      <BrowserRouter><AuthenticatedApp /></BrowserRouter>
    </AppProviders>
  );
}
