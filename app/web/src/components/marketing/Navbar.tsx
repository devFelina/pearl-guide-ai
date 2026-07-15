import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Only the home page has a full-bleed dark hero directly under the navbar,
  // so it's the only route where a transparent, light-text header makes sense.
  const isTransparent = pathname === "/" && !isScrolled && !isMobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isTransparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-background/90 backdrop-blur-md"
      )}
    >
      <nav className="container-wide flex h-16 items-center justify-between">
        <Link
          to="/"
          className={cn(
            "font-heading text-lg font-extrabold tracking-tight",
            isTransparent ? "text-white" : "text-foreground"
          )}
        >
          Pearl Guide <span className="text-gold">AI</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors",
                  isTransparent
                    ? cn("text-white/70 hover:text-white", isActive && "text-white")
                    : cn(
                        "text-muted-foreground hover:text-foreground",
                        isActive && "text-foreground"
                      )
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            render={<Link to="/login" />}
            className={isTransparent ? "text-white hover:bg-white/10 hover:text-white" : undefined}
          >
            Log in
          </Button>
          <Button render={<Link to="/signup" />}>Get started</Button>
        </div>

        <button
          type="button"
          className={cn("flex items-center justify-center md:hidden", isTransparent && "text-white")}
          onClick={() => setIsMobileOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {isMobileOpen ? (
        <div className="border-t border-border bg-background px-6 pb-6 md:hidden">
          <div className="flex flex-col gap-4 pt-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setIsMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" render={<Link to="/login" />} onClick={() => setIsMobileOpen(false)}>
                Log in
              </Button>
              <Button render={<Link to="/signup" />} onClick={() => setIsMobileOpen(false)}>
                Get started
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
