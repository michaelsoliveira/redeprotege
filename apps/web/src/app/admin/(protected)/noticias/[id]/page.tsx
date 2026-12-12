import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { newsFields } from '../fields';

export const metadata = { title: 'Editar notícia · Painel administrativo' };

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('news', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar notícia</h1>
      </div>
      <EntityForm entity="news" basePath="/admin/noticias" fields={newsFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
