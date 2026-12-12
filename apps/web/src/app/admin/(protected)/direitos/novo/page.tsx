import { EntityForm } from '@/components/admin/EntityForm';
import { rightFields } from '../fields';

export const metadata = { title: 'Novo direito · Painel administrativo' };

export default function NewRightPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Novo direito</h1>
      </div>
      <EntityForm entity="rights" basePath="/admin/direitos" fields={rightFields} />
    </>
  );
}
