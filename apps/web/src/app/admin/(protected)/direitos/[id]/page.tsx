import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { rightFields } from '../fields';

export const metadata = { title: 'Editar direito · Painel administrativo' };

export default async function EditRightPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('rights', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar direito</h1>
      </div>
      <EntityForm entity="rights" basePath="/admin/direitos" fields={rightFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
