import { createBrowserRouter } from "react-router-dom";

import { ProtectedRoute } from "@/components/common/ProtectedRoute";
import { AuthLayout } from "@/layouts/AuthLayout";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { MarketingLayout } from "@/layouts/MarketingLayout";
import { Login } from "@/pages/auth/Login";
import { Signup } from "@/pages/auth/Signup";
import { Dashboard } from "@/pages/dashboard/Dashboard";
import { About } from "@/pages/marketing/About";
import { Destinations } from "@/pages/marketing/Destinations";
import { Home } from "@/pages/marketing/Home";
import { HowItWorks } from "@/pages/marketing/HowItWorks";
import { NotFound } from "@/pages/NotFound";

export const router = createBrowserRouter([
  {
    element: <MarketingLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/how-it-works", element: <HowItWorks /> },
      { path: "/destinations", element: <Destinations /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [{ path: "/dashboard", element: <Dashboard /> }],
      },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
