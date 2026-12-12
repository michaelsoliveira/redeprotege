import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Fontes oficiais · Painel administrativo' };

export default function SourcesListPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Fontes oficiais</h1>
      </div>
      <EntityListClient
        entity="sources"
        basePath="/admin/fontes"
        hasWorkflow={false}
        columns={[
          { key: 'title', label: 'Título' },
          { key: 'publisher', label: 'Publicado por' },
          { key: 'citation', label: 'Citação' },
        ]}
      />
    </>
  );
}
