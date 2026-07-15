import { Link } from "react-router-dom";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthDivider } from "@/components/auth/AuthDivider";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { SignupForm } from "@/components/auth/SignupForm";

export function Signup() {
  return (
    <AuthCard
      title="Create your account"
      description="Get a personalized, live-adapting itinerary for Sri Lanka."
    >
      <div className="flex flex-col gap-6">
        <GoogleButton />
        <AuthDivider />
        <SignupForm />
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-foreground underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}

export default Signup;
