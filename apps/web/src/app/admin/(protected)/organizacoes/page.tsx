import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Organizações · Painel administrativo' };

export default function OrganizationsListPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Organizações</h1>
      </div>
      <EntityListClient
        entity="organizations"
        basePath="/admin/organizacoes"
        columns={[
          { key: 'name', label: 'Nome' },
          { key: 'type', label: 'Tipo' },
          { key: 'city', label: 'Cidade', template: '{city}/{uf}' },
          { key: 'phone', label: 'Telefone' },
        ]}
      />
    </>
  );
}
