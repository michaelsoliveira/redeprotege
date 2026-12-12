import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Tipos de violência · Painel administrativo' };

export default function ViolenceTypesListPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Tipos de violência</h1>
      </div>
      <EntityListClient
        entity="violence-types"
        basePath="/admin/tipos-violencia"
        columns={[
          { key: 'name', label: 'Nome' },
          { key: 'legalArticle', label: 'Artigo' },
        ]}
      />
    </>
  );
}
