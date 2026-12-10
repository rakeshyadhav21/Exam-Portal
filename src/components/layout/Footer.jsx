import { Link } from "react-router-dom";

const Footer = ({
  brand = "CodeArena",
  links = [
    { label: "Privacy", to: "/privacy" },
    { label: "Terms", to: "/terms" },
    { label: "Help", to: "/help" },
  ],
}) => (
  <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <p>© {new Date().getFullYear()} {brand}. All rights reserved.</p>
      <nav className="flex flex-wrap gap-5" aria-label="Footer navigation">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="hover:text-blue-600">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;
