import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { violenceTypeFields } from '../fields';

export const metadata = { title: 'Editar tipo de violência · Painel administrativo' };

export default async function EditViolenceTypePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('violence-types', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar tipo de violência</h1>
      </div>
      <EntityForm entity="violence-types" basePath="/admin/tipos-violencia" fields={violenceTypeFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
