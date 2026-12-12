import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Situações (quiz) · Painel administrativo' };

export default function QuizItemsListPage() {
  return (
    <>
      <div className="ci-page-head">
        <div>
          <h1 className="ci-h1">Situações (quiz)</h1>
          <p className="ci-page-sub">Conteúdo de &quot;Isso é violência?&quot;. Seção adicionada além do protótipo original.</p>
        </div>
      </div>
      <EntityListClient
        entity="quiz-items"
        basePath="/admin/situacoes"
        columns={[
          { key: 'situation', label: 'Situação' },
          { key: 'tag', label: 'Classificação' },
        ]}
      />
    </>
  );
}
