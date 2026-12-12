import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { hotlineFields } from '../fields';

export const metadata = { title: 'Editar telefone útil · Painel administrativo' };

export default async function EditHotlinePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('hotlines', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar telefone útil</h1>
      </div>
      <EntityForm entity="hotlines" basePath="/admin/telefones" fields={hotlineFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
