import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { sourceFields } from '../fields';

export const metadata = { title: 'Editar fonte oficial · Painel administrativo' };

export default async function EditSourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('sources', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar fonte oficial</h1>
      </div>
      <EntityForm entity="sources" basePath="/admin/fontes" fields={sourceFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
