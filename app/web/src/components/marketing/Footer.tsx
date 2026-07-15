import { Link } from "react-router-dom";

const FOOTER_LINKS = [
  {
    heading: "Explore",
    links: [
      { to: "/destinations", label: "Destinations" },
      { to: "/how-it-works", label: "How It Works" },
      { to: "/about", label: "About Us" },
    ],
  },
  {
    heading: "Account",
    links: [
      { to: "/login", label: "Log in" },
      { to: "/signup", label: "Create account" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 text-white">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="font-heading text-lg font-extrabold tracking-tight">
            Pearl Guide <span className="text-gold">AI</span>
          </span>
          <p className="mt-4 max-w-sm text-sm text-white/50">
            An AI travel companion that plans, adapts, and guides your journey across Sri Lanka in
            real time.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-2 md:justify-items-end">
          {FOOTER_LINKS.map((column) => (
            <div key={column.heading}>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-white/40 uppercase">
                {column.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-white/70 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-wide flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
        <span>&copy; {new Date().getFullYear()} Pearl Guide AI. All rights reserved.</span>
        <span>Made for travelers exploring Sri Lanka.</span>
      </div>
    </footer>
  );
}
