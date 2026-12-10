import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";

const AuthHeader = ({ subtitle = "Online Examination & Coding Assessment Platform" }) => (
  <div className="mb-8 text-center">
    <Link to="/" className="inline-flex items-center gap-2.5">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
        <Code2 size={24} />
      </span>
      <span className="text-2xl font-bold tracking-tight text-slate-900">CodeArena</span>
    </Link>
    <p className="mt-3 text-sm text-slate-500">{subtitle}</p>
  </div>
);

export default AuthHeader;
