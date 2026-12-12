import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Perguntas frequentes · Painel administrativo' };

export default function FaqsListPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Perguntas frequentes</h1>
      </div>
      <EntityListClient entity="faqs" basePath="/admin/perguntas-frequentes" columns={[{ key: 'question', label: 'Pergunta' }]} />
    </>
  );
}
