import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { quizItemFields } from '../fields';

export const metadata = { title: 'Editar situação (quiz) · Painel administrativo' };

export default async function EditQuizItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('quiz-items', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar situação</h1>
      </div>
      <EntityForm entity="quiz-items" basePath="/admin/situacoes" fields={quizItemFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
