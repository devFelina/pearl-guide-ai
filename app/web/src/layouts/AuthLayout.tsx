import { Link, Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-dvh bg-background">
      <div className="container-wide flex h-16 items-center">
        <Link to="/" className="font-heading text-lg font-extrabold tracking-tight">
          Pearl Guide <span className="text-gold">AI</span>
        </Link>
      </div>
      <main className="flex items-center justify-center px-6 py-12">
        <Outlet />
      </main>
    </div>
  );
}
