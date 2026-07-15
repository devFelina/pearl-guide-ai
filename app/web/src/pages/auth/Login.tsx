import { Link } from "react-router-dom";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthDivider } from "@/components/auth/AuthDivider";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { LoginForm } from "@/components/auth/LoginForm";

export function Login() {
  return (
    <AuthCard title="Welcome back" description="Log in to continue planning your Sri Lanka trip.">
      <div className="flex flex-col gap-6">
        <GoogleButton />
        <AuthDivider />
        <LoginForm />
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-medium text-foreground underline underline-offset-4">
            Sign up
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}

export default Login;
