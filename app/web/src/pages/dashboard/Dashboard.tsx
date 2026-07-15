import { ProfileSyncedCard } from "@/components/dashboard/ProfileSyncedCard";
import { WelcomeHeader } from "@/components/dashboard/WelcomeHeader";

export function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <WelcomeHeader />
      <ProfileSyncedCard />
    </div>
  );
}

export default Dashboard;
