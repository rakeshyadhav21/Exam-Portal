import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import { NotificationProvider } from "./NotificationContext";
import { ExamProvider } from "./ExamContext";

export default function AppProviders({
  children,
  authApi,
  initialUser = null,
  defaultTheme = "light",
}) {
  return (
    <ThemeProvider defaultTheme={defaultTheme}>
      <NotificationProvider>
        <AuthProvider authApi={authApi} initialUser={initialUser}>
          <ExamProvider>{children}</ExamProvider>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}
