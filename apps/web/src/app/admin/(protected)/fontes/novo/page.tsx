import { EntityForm } from '@/components/admin/EntityForm';
import { sourceFields } from '../fields';

export const metadata = { title: 'Nova fonte oficial · Painel administrativo' };

export default function NewSourcePage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Nova fonte oficial</h1>
      </div>
      <EntityForm entity="sources" basePath="/admin/fontes" fields={sourceFields} />
    </>
  );
}
