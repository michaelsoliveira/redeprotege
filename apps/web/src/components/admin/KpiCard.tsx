import { CountUp, StaggerItem } from '@/components/motion/primitives';

export function KpiCard({
  title,
  value,
  accent = 'var(--primary)',
  dark = false,
}: {
  title: string;
  value: string | number;
  accent?: string;
  dark?: boolean;
}) {
  return (
    <StaggerItem hover>
      <div className={`ci-kpi${dark ? ' ci-kpi--dark' : ''}`} style={{ flex: 1 }}>
        <span className="ci-kpi-dot" style={{ background: accent }} aria-hidden="true" />
        <p className="ci-kpi-title">{title}</p>
        <div className="ci-kpi-value"><CountUp value={value} /></div>
      </div>
    </StaggerItem>
  );
}
