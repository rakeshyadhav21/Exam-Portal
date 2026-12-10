import { Bell } from "lucide-react";

const NotificationBell = ({ count = 0, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={count > 0 ? `${count} unread notifications` : "Notifications"}
    className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
  >
    <Bell size={20} />
    {count > 0 && (
      <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
        {count > 99 ? "99+" : count}
      </span>
    )}
  </button>
);

export default NotificationBell;
