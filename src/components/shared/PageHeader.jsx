export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-center justify-between mb-7">
      <div>
        <h1 className="text-xl font-bold text-foreground tracking-tight leading-none">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1.5 font-normal">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2.5">{actions}</div>}
    </div>
  );
}