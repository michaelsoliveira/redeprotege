import { EntityForm } from '@/components/admin/EntityForm';
import { violenceTypeFields } from '../fields';

export const metadata = { title: 'Novo tipo de violência · Painel administrativo' };

export default function NewViolenceTypePage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Novo tipo de violência</h1>
      </div>
      <EntityForm entity="violence-types" basePath="/admin/tipos-violencia" fields={violenceTypeFields} />
    </>
  );
}
