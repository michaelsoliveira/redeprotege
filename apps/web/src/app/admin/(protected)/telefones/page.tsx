import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Telefones úteis · Painel administrativo' };

export default function HotlinesListPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Telefones úteis</h1>
      </div>
      <EntityListClient
        entity="hotlines"
        basePath="/admin/telefones"
        columns={[
          { key: 'number', label: 'Número' },
          { key: 'name', label: 'Nome' },
        ]}
      />
    </>
  );
}
