import DashboardLayout from "../../../components/layout/DashboardLayout";
import { LayoutDashboard, ClipboardList, Library, Users, Radio, ClipboardCheck, ChartNoAxesCombined } from "lucide-react";

const navigation = [
  { label: "Dashboard", to: "/examiner", icon: LayoutDashboard, end: true },
  { label: "My Exams", to: "/examiner/exams", icon: ClipboardList },
  { label: "Question Bank", to: "/examiner/questions", icon: Library },
  { label: "Candidates", to: "/examiner/candidates", icon: Users },
  { label: "Live Monitoring", to: "/examiner/monitoring", icon: Radio },
  { label: "Manual Grading", to: "/examiner/grading", icon: ClipboardCheck },
  { label: "Analytics", to: "/examiner/analytics", icon: ChartNoAxesCombined },
];

const ExaminerPageShell = ({ children, title, subtitle, actions, user = { name: "Examiner", role: "Examiner" }, notificationCount = 1 }) => (
  <DashboardLayout
    title={title}
    subtitle={subtitle}
    actions={actions}
    sidebarItems={navigation}
    user={user}
    notificationCount={notificationCount}
  >
    {children}
  </DashboardLayout>
);

export default ExaminerPageShell;
