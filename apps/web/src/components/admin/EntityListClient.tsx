'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, m } from 'motion/react';
import { EASE_OUT } from '@/components/motion/tokens';
import { formatDate } from '@/lib/format';
import { StatusBadge } from './StatusBadge';

export interface EntityColumn {
  key: string;
  label: string;
  /**
   * Texto com placeholders `{campo}`, ex.: `'{city}/{uf}'`. É uma string (e não
   * uma função `render`) porque as colunas são definidas em Server Components,
   * e funções não podem ser serializadas para este Client Component.
   */
  template?: string;
  /** Formata o valor como data (pt-BR, fuso do Amapá). */
  format?: 'date';
  /** Renderiza a célula como link externo para `row[hrefKey]` (http/https). */
  hrefKey?: string;
}

/** Rótulos de status/ações — ex.: "Visível/Oculta" para a moderação de manchetes. */
export interface WorkflowLabels {
  published: string;
  draft: string;
  publish: string;
  unpublish: string;
}

const DEFAULT_LABELS: WorkflowLabels = { published: 'Publicado', draft: 'Rascunho', publish: 'Publicar', unpublish: 'Despublicar' };

function formatCell(row: Record<string, unknown>, column: EntityColumn): string {
  if (column.template) {
    return column.template.replace(/\{(\w+)\}/g, (_, field: string) => String(row[field] ?? '—'));
  }
  const value = row[column.key];
  if (column.format === 'date') return value ? formatDate(String(value), { month: 'short' }) : '—';
  return String(value ?? '—');
}

function renderCell(row: Record<string, unknown>, column: EntityColumn) {
  const text = formatCell(row, column);
  const href = column.hrefKey ? String(row[column.hrefKey] ?? '') : '';
  if (href && /^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="ci-link" style={{ fontWeight: 400 }}>
        {text}
      </a>
    );
  }
  return text;
}

interface Row {
  id: string;
  status?: 'DRAFT' | 'PUBLISHED';
  [key: string]: unknown;
}

/**
 * Generic list+actions table shared by every content-entity admin section
 * (violence types, rights, FAQ, hotlines, service guides, quiz items,
 * organizations). All requests go through the same-origin BFF proxy at
 * /api/admin/<entity>, never directly to the internal API.
 */
export function EntityListClient({
  entity,
  basePath,
  columns,
  hasWorkflow = true,
  editable = true,
  labels = DEFAULT_LABELS,
  reloadSignal = 0,
}: {
  entity: string;
  basePath: string;
  columns: EntityColumn[];
  hasWorkflow?: boolean;
  /** `false` esconde "Novo" e "Editar" (ex.: manchetes automáticas). */
  editable?: boolean;
  labels?: WorkflowLabels;
  /** Mude o valor para forçar o recarregamento da lista. */
  reloadSignal?: number;
}) {
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/admin/${entity}`);
      const data = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(data)) {
        setLoadError(data?.message ? String(data.message) : `Não foi possível carregar a lista (${res.status}).`);
        setRows([]);
      } else {
        setRows(data);
      }
    } finally {
      setLoading(false);
    }
  }, [entity]);

  useEffect(() => {
    load();
  }, [load, reloadSignal]);

  async function act(id: string, action: 'publish' | 'unpublish' | 'delete') {
    setBusyId(id);
    setActionError(null);
    try {
      let res: Response;
      if (action === 'delete') {
        if (!confirm('Excluir este registro? Esta ação não pode ser desfeita.')) return;
        res = await fetch(`/api/admin/${entity}/${id}`, { method: 'DELETE' });
      } else {
        res = await fetch(`/api/admin/${entity}/${id}/${action}`, { method: 'PATCH' });
      }
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setActionError(data?.message ? String(data.message) : `Não foi possível concluir a ação (${res.status}).`);
        return;
      }
      await load();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      {editable && (
        <div className="ci-page-actions" style={{ marginBottom: 16 }}>
          <Link href={`${basePath}/novo`} className="ci-btn ci-btn--primary">Novo</Link>
        </div>
      )}
      {actionError && <div role="alert" className="ci-login-error" style={{ marginBottom: 16 }}>{actionError}</div>}
      {loadError && <div className="ci-login-error" style={{ marginBottom: 16 }}>{loadError}</div>}

      <div className="ds-card ci-table-wrap">
        <table className="ci-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
              {hasWorkflow && <th>Status</th>}
              <th />
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={columns.length + 2}>Carregando…</td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2}>Nenhum registro ainda.</td>
              </tr>
            )}
            <AnimatePresence initial={false}>
            {rows.map((row, index) => (
              <m.tr
                key={row.id}
                layout="position"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT, delay: Math.min(index, 12) * 0.03 } }}
                exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
              >
                {columns.map((c) => (
                  <td key={c.key}>{renderCell(row, c)}</td>
                ))}
                {hasWorkflow && (
                  <td>
                    <StatusBadge status={(row.status as 'DRAFT' | 'PUBLISHED') || 'DRAFT'} labels={labels} />
                  </td>
                )}
                <td>
                  <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                    {editable && <Link href={`${basePath}/${row.id}`} className="ci-btn ci-btn--outline ci-btn--sm">Editar</Link>}
                    {hasWorkflow && row.status === 'DRAFT' && (
                      <button className="ci-btn ci-btn--secondary ci-btn--sm" disabled={busyId === row.id} onClick={() => act(row.id, 'publish')}>
                        {labels.publish}
                      </button>
                    )}
                    {hasWorkflow && row.status === 'PUBLISHED' && (
                      <button className="ci-btn ci-btn--outline ci-btn--sm" disabled={busyId === row.id} onClick={() => act(row.id, 'unpublish')}>
                        {labels.unpublish}
                      </button>
                    )}
                    <button className="ci-btn ci-btn--destructive ci-btn--sm" disabled={busyId === row.id} onClick={() => act(row.id, 'delete')}>
                      Excluir
                    </button>
                  </div>
                </td>
              </m.tr>
            ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </>
  );
}
