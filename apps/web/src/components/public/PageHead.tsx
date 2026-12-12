import type { ReactNode } from 'react';
import { FloatIn, Stagger, StaggerItem } from '@/components/motion/primitives';

/** Cabeçalho das páginas internas: eyebrow, título, texto e ilustração opcional. */
export function PageHead({
  eyebrow,
  title,
  children,
  art,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  art?: ReactNode;
}) {
  return (
    <header className="rp-container rp-page-head">
      <Stagger onMount stagger={0.08} className="rp-page-head-copy">
        <StaggerItem><span className="rp-eyebrow">{eyebrow}</span></StaggerItem>
        <StaggerItem><h1 className="rp-h1">{title}</h1></StaggerItem>
        {children && <StaggerItem><p className="rp-lead">{children}</p></StaggerItem>}
      </Stagger>
      {art && <FloatIn className="rp-page-head-art">{art}</FloatIn>}
    </header>
  );
}
