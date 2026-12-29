interface SectionHeaderProps { label: string; title: string; intro?: string; }

export function SectionHeader({ label, title, intro }: SectionHeaderProps) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <h2 className="section-heading">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
