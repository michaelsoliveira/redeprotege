import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Serviços · Painel administrativo' };

export default function ServiceGuidesListPage() {
  return (
    <>
      <div className="ci-page-head">
        <div>
          <h1 className="ci-h1">Serviços</h1>
          <p className="ci-page-sub">Guias de &quot;como funciona&quot;/&quot;como acessar&quot; cada canal (Ligue 180, Disque 100 etc.).</p>
        </div>
      </div>
      <EntityListClient entity="service-guides" basePath="/admin/servicos" columns={[{ key: 'title', label: 'Título' }]} />
    </>
  );
}
