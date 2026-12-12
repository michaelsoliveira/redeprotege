import { EntityForm } from '@/components/admin/EntityForm';
import { quizItemFields } from '../fields';

export const metadata = { title: 'Nova situação (quiz) · Painel administrativo' };

export default function NewQuizItemPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Nova situação</h1>
      </div>
      <EntityForm entity="quiz-items" basePath="/admin/situacoes" fields={quizItemFields} />
    </>
  );
}
