export function SectionLabel({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
      {index ? <span className="text-gold">{index}</span> : null}
      <span>{children}</span>
    </div>
  );
}
