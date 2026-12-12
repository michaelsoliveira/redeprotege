import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Notícias · Painel administrativo' };

export default function NewsListPage() {
  return (
    <>
      <div className="ci-page-head">
        <div>
          <h1 className="ci-h1">Notícias</h1>
          <p className="ci-page-sub">Notícias publicadas pela equipe. Editores criam rascunhos; administradores publicam.</p>
        </div>
      </div>
      <EntityListClient
        entity="news"
        basePath="/admin/noticias"
        columns={[
          { key: 'title', label: 'Título' },
          { key: 'city', label: 'Município' },
          { key: 'publishedAt', label: 'Publicada em', format: 'date' },
        ]}
      />
    </>
  );
}
