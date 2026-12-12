'use client';

import { useCallback, useEffect, useState } from 'react';
import { EntityListClient } from './EntityListClient';

interface FeedStatus {
  enabled: boolean;
  intervalMinutes: number;
  autoPublish: boolean;
  feeds: number;
  lastResult: { startedAt: string; fetched: number; relevant: number; created: number; errors: string[] } | null;
}

/** Painel de status/coleta manual + lista moderável das manchetes da tarja. */
export function NewsFeedAdmin() {
  const [status, setStatus] = useState<FeedStatus | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [reloadSignal, setReloadSignal] = useState(0);

  const loadStatus = useCallback(async () => {
    const res = await fetch('/api/admin/news-feed/status');
    if (res.ok) setStatus(await res.json());
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  async function refresh() {
    setRefreshing(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/news-feed/refresh', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage(data.message ? String(data.message) : 'Não foi possível coletar agora.');
        return;
      }
      setMessage(
        `${data.created} manchete(s) nova(s) · ${data.relevant} pertinente(s) de ${data.fetched} lida(s)` +
          (data.errors?.length ? ` · ${data.errors.length} feed(s) com erro` : ''),
      );
      setReloadSignal((n) => n + 1);
      loadStatus();
    } finally {
      setRefreshing(false);
    }
  }

  const last = status?.lastResult;

  return (
    <>
      <div className="ci-kpi-grid" style={{ marginBottom: 20 }}>
        <div className="ci-kpi">
          <p className="ci-kpi-title">Coleta automática</p>
          <div className="ci-kpi-value" style={{ fontSize: 24 }}>
            {status ? (status.enabled ? `A cada ${status.intervalMinutes} min` : 'Desativada') : '—'}
          </div>
          <p className="ci-page-sub" style={{ margin: 0, fontSize: 14 }}>
            {status ? `${status.feeds} feed(s) · ${status.autoPublish ? 'entram visíveis' : 'aguardam aprovação'}` : ''}
          </p>
        </div>
        <div className="ci-kpi">
          <p className="ci-kpi-title">Última coleta</p>
          <div className="ci-kpi-value" style={{ fontSize: 24 }}>
            {last ? new Date(last.startedAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Belem' }) : '—'}
          </div>
          <p className="ci-page-sub" style={{ margin: 0, fontSize: 14 }}>
            {last ? `${last.created} nova(s) · ${last.relevant} pertinente(s)` : 'Ainda não houve coleta desde o último reinício.'}
          </p>
        </div>
        <div className="ci-kpi ci-kpi--dark" style={{ justifyContent: 'space-between' }}>
          <p className="ci-kpi-title">Coletar agora</p>
          <button type="button" className="ci-btn ci-btn--accent" onClick={refresh} disabled={refreshing}>
            {refreshing ? 'Coletando…' : 'Buscar novas manchetes'}
          </button>
        </div>
      </div>

      {message && <p className="ci-page-sub" role="status" style={{ margin: '0 0 16px' }}>{message}</p>}
      {last?.errors?.length ? (
        <div className="ci-login-error" style={{ marginBottom: 16 }}>Feeds com erro: {last.errors.join('; ')}</div>
      ) : null}

      <EntityListClient
        entity="news-feed"
        basePath="/admin/noticias-automaticas"
        editable={false}
        reloadSignal={reloadSignal}
        labels={{ published: 'Visível', draft: 'Oculta', publish: 'Mostrar', unpublish: 'Ocultar' }}
        columns={[
          { key: 'title', label: 'Manchete', hrefKey: 'link' },
          { key: 'sourceName', label: 'Veículo' },
          { key: 'publishedAt', label: 'Data', format: 'date' },
        ]}
      />
    </>
  );
}
