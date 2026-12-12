import { EntityForm } from '@/components/admin/EntityForm';
import { organizationFields } from '../fields';

export const metadata = { title: 'Nova organização · Painel administrativo' };

export default function NewOrganizationPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Nova organização</h1>
      </div>
      <EntityForm entity="organizations" basePath="/admin/organizacoes" fields={organizationFields} />
    </>
  );
}
