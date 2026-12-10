import { Link } from "react-router-dom";
import AuthHeader from "./AuthHeader";

const AuthLayout = ({
  children,
  title,
  description,
  footer,
}) => (
  <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10 sm:px-6">
    <div className="w-full max-w-md">
      <AuthHeader />
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          {description && (
            <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
          )}
        </div>
        {children}
      </section>
      {footer && (
        <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
      )}
      <p className="mt-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} CodeArena. All rights reserved.
      </p>
    </div>
  </main>
);

export default AuthLayout;
