import { EntityForm } from '@/components/admin/EntityForm';
import { faqFields } from '../fields';

export const metadata = { title: 'Nova pergunta frequente · Painel administrativo' };

export default function NewFaqPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Nova pergunta frequente</h1>
      </div>
      <EntityForm entity="faqs" basePath="/admin/perguntas-frequentes" fields={faqFields} />
    </>
  );
}
