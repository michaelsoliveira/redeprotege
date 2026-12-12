import { EntityForm } from '@/components/admin/EntityForm';
import { newsFields } from '../fields';

export const metadata = { title: 'Nova notícia · Painel administrativo' };

export default function NewNewsPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Nova notícia</h1>
      </div>
      <EntityForm entity="news" basePath="/admin/noticias" fields={newsFields} />
    </>
  );
}
