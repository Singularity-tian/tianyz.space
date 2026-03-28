export default function SectionHeader({ label }: { label: string }) {
  return (
    <div className="border-t-[0.5px] border-border pt-4 pb-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-faint">
        {label}
      </span>
    </div>
  );
}
