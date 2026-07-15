import { authImage } from "@/data/destinations";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full max-w-4xl overflow-hidden border border-border lg:grid-cols-2">
      <div className="hidden lg:block">
        <img
          src={authImage}
          alt="Sri Lanka coastline"
          className="size-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-center p-8 sm:p-10">
        <h1 className="font-heading text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
