import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppProviders from "./contexts/AppProviders";
import { useAuth } from "./hooks/useAppContext";

const navigation = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Student Portal", path: "/student" },
  { label: "Examiner Portal", path: "/examiner" },
  { label: "Admin Portal", path: "/admin" },
];

function AppShell({ children }) {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="text-xl font-extrabold tracking-tight text-indigo-600">
            CodeArena<span className="text-slate-900">.</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  location.pathname.startsWith(item.path)
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="hidden text-sm text-slate-600 sm:inline">
                  {user?.name || user?.email || "Signed in"}
                </span>
                <button
                  onClick={logout}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="grid min-h-[65vh] items-center gap-10 lg:grid-cols-2">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Online examination and coding platform
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Assess skills. Track progress. Build confidence.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
          CodeArena brings assessments, coding challenges and performance insights
          together in one place.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/login" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
            Get started
          </Link>
          <Link to="/dashboard" className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Open dashboard
          </Link>
        </div>
      </div>
      <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-sm">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Assessment overview</span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Ready</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[["Assessments","24"],["Candidates","1,280"],["Completion","86%"],["Avg. score","78%"]].map(([label,value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[86%] rounded-full bg-indigo-600" />
          </div>
          <p className="mt-2 text-xs text-slate-500">Illustrative preview data</p>
        </div>
      </div>
    </div>
  );
}

function ModulePlaceholder({ title, description }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8">
      <p className="text-sm font-semibold text-indigo-600">CodeArena workspace</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        This route is a starter placeholder. Import the corresponding page component
        from its feature ZIP here after extracting the modules into <code>src/features/</code>.
      </p>
    </section>
  );
}

function AppRoutes() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<ModulePlaceholder title="Dashboard" description="Choose a workspace from the navigation." />} />
        <Route path="/login" element={<ModulePlaceholder title="Login" description="Connect the Login page from the Auth module." />} />
        <Route path="/register" element={<ModulePlaceholder title="Register" description="Connect the Register page from the Auth module." />} />
        <Route path="/student/*" element={<ModulePlaceholder title="Student Portal" description="Student assessments, coding workspace, results and profile." />} />
        <Route path="/examiner/*" element={<ModulePlaceholder title="Examiner Portal" description="Exam creation, question bank, grading and analytics." />} />
        <Route path="/admin/*" element={<ModulePlaceholder title="Admin Portal" description="Platform users, institutions, roles, settings and audit logs." />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

// Replace the optional authApi with your real API adapter when backend endpoints are ready.
export default function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  );
}
