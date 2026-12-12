import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { faqFields } from '../fields';

export const metadata = { title: 'Editar pergunta frequente · Painel administrativo' };

export default async function EditFaqPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('faqs', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar pergunta frequente</h1>
      </div>
      <EntityForm entity="faqs" basePath="/admin/perguntas-frequentes" fields={faqFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
