import { useState } from "react";
import { Menu, Search } from "lucide-react";
import Sidebar from "./Sidebar";
import NotificationBell from "../shared/NotificationBell";

const DashboardLayout = ({
  children,
  sidebarItems = [],
  title,
  subtitle,
  actions,
  user,
  notificationCount = 0,
  onNotificationClick,
  onProfileClick,
  brand = "CodeArena",
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar
        items={sidebarItems}
        brand={brand}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={21} />
            </button>
            <div className="hidden items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-400 sm:flex">
              <Search size={16} />
              <span>Search...</span>
              <kbd className="ml-8 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs">⌘ K</kbd>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <NotificationBell count={notificationCount} onClick={onNotificationClick} />
            {user && (
              <button
                type="button"
                onClick={onProfileClick}
                className="flex items-center gap-2 rounded-lg p-1.5 text-left hover:bg-slate-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                  {(user.name || "U").charAt(0).toUpperCase()}
                </span>
                <span className="hidden sm:block">
                  <span className="block text-sm font-medium text-slate-800">{user.name}</span>
                  {user.role && <span className="block text-xs capitalize text-slate-500">{user.role}</span>}
                </span>
              </button>
            )}
          </div>
        </header>

        <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">
          {(title || subtitle || actions) && (
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {title && <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>}
                {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
