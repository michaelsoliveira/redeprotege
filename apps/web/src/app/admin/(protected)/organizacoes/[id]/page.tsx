import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { organizationFields } from '../fields';

export const metadata = { title: 'Editar organização · Painel administrativo' };

export default async function EditOrganizationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('organizations', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar organização</h1>
      </div>
      <EntityForm entity="organizations" basePath="/admin/organizacoes" fields={organizationFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
