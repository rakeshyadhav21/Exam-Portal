import { NavLink } from "react-router-dom";
import { Code2, X } from "lucide-react";

const Sidebar = ({
  items = [],
  brand = "CodeArena",
  isOpen = false,
  onClose,
  footer,
}) => (
  <>
    {isOpen && (
      <button
        type="button"
        aria-label="Close sidebar overlay"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
      />
    )}

    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Code2 size={21} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">{brand}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <X size={19} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="Sidebar navigation">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              {Icon && <Icon size={18} />}
              <span>{item.label}</span>
              {item.badge != null && (
                <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {footer && <div className="border-t border-slate-200 p-4">{footer}</div>}
    </aside>
  </>
);

export default Sidebar;
