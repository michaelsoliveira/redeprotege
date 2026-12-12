import Link from 'next/link';
import { adminApi } from '@/lib/api/adminApi';
import { StatusBadge } from '@/components/admin/StatusBadge';

export const metadata = { title: 'Conteúdos · Painel administrativo' };

interface OverviewRow {
  id: string;
  entityType: string;
  title: string;
  category: string;
  sourceTitle: string | null;
  status: 'DRAFT' | 'PUBLISHED';
  updatedAt: string;
  updatedByName: string | null;
}

const EDIT_ROUTE: Record<string, string> = {
  ViolenceType: '/admin/tipos-violencia',
  Right: '/admin/direitos',
  Faq: '/admin/perguntas-frequentes',
  Hotline: '/admin/telefones',
  ServiceGuide: '/admin/servicos',
  QuizItem: '/admin/situacoes',
  Organization: '/admin/organizacoes',
};

export default async function ConteudosPage() {
  const rows = (await adminApi.contentOverview()) as OverviewRow[];
  const published = rows.filter((r) => r.status === 'PUBLISHED').length;

  return (
    <>
      <div className="ci-page-head">
        <div>
          <h1 className="ci-h1">Conteúdos</h1>
          <p className="ci-page-sub">
            {published} publicados · {rows.length - published} rascunhos
          </p>
        </div>
      </div>

      <div className="ds-card ci-table-wrap">
        <table className="ci-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Categoria</th>
              <th>Fonte</th>
              <th>Atualizado</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.entityType}-${row.id}`}>
                <td>
                  <Link href={`${EDIT_ROUTE[row.entityType] || '#'}/${row.id}`} className="ci-link">
                    {row.title}
                  </Link>
                </td>
                <td>{row.category}</td>
                <td>{row.sourceTitle || '—'}</td>
                <td className="ds-mono">{new Date(row.updatedAt).toLocaleDateString('pt-BR')}</td>
                <td>
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
