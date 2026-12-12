import { EntityForm } from '@/components/admin/EntityForm';
import { hotlineFields } from '../fields';

export const metadata = { title: 'Novo telefone útil · Painel administrativo' };

export default function NewHotlinePage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Novo telefone útil</h1>
      </div>
      <EntityForm entity="hotlines" basePath="/admin/telefones" fields={hotlineFields} />
    </>
  );
}
