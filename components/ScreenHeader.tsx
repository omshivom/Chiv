// Consistent screen chrome: safe-area top padding, big title, optional right slot.
export function ScreenHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="flex items-start justify-between px-5 pt-14">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-navy">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {right && <div className="mt-1">{right}</div>}
    </header>
  );
}
