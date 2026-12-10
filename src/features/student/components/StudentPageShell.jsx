import DashboardLayout from "../../../components/layout/DashboardLayout";
import {
  LayoutDashboard, ClipboardList, History, Code2, UserRound, BookOpen
} from "lucide-react";

const studentNavigation = [
  { label: "Dashboard", to: "/student", icon: LayoutDashboard, end: true },
  { label: "Available Exams", to: "/student/exams", icon: ClipboardList },
  { label: "Practice", to: "/student/practice", icon: BookOpen },
  { label: "Exam History", to: "/student/history", icon: History },
  { label: "Coding Workspace", to: "/student/workspace", icon: Code2 },
  { label: "My Profile", to: "/student/profile", icon: UserRound },
];

const StudentPageShell = ({
  children,
  title,
  subtitle,
  actions,
  user = { name: "Student", role: "Student" },
  notificationCount = 2,
  onNotificationClick,
  onProfileClick,
}) => (
  <DashboardLayout
    title={title}
    subtitle={subtitle}
    actions={actions}
    sidebarItems={studentNavigation}
    user={user}
    notificationCount={notificationCount}
    onNotificationClick={onNotificationClick}
    onProfileClick={onProfileClick}
  >
    {children}
  </DashboardLayout>
);

export default StudentPageShell;
