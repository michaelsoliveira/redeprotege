import { adminApi } from '@/lib/api/adminApi';
import { KpiCard } from '@/components/admin/KpiCard';
import { Stagger } from '@/components/motion/primitives';

export const metadata = { title: 'Dashboard · Painel administrativo' };

interface Kpis {
  publishedCount: number;
  pendingReviewCount: number;
  orgsRegistered: number;
  lastLegalUpdateAt: string | null;
}

export default async function DashboardPage() {
  const kpis = await adminApi.kpis() as Kpis;

  return (
    <>
      <div className="ci-page-head">
        <div>
          <h1 className="ci-h1">Dashboard</h1>
          <p className="ci-page-sub">Visão geral do conteúdo publicado na RedeProtege.</p>
        </div>
      </div>

      <Stagger onMount stagger={0.08} className="ci-kpi-grid">
        <KpiCard title="Conteúdos publicados" value={kpis.publishedCount} accent="var(--rp-violeta)" />
        <KpiCard title="Organizações cadastradas" value={kpis.orgsRegistered} accent="var(--rp-lilas)" />
        <KpiCard title="Revisão pendente" value={kpis.pendingReviewCount} accent="var(--rp-ambar)" dark />
        <KpiCard
          title="Última atualização legal"
          value={kpis.lastLegalUpdateAt ? new Date(kpis.lastLegalUpdateAt).toLocaleDateString('pt-BR') : '—'}
          accent="var(--rp-ameixa)"
        />
      </Stagger>
    </>
  );
}
