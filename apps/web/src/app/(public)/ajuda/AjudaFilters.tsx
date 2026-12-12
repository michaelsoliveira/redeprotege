'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState, useTransition } from 'react';

export function AjudaFilters({
  ufs,
  types,
  typeLabels,
  currentUf,
  currentCity,
  currentType,
}: {
  ufs: string[];
  types: string[];
  typeLabels: Record<string, string>;
  currentUf: string;
  currentCity: string;
  currentType: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [city, setCity] = useState(currentCity);
  const [, startTransition] = useTransition();

  function pushParams(next: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    startTransition(() => router.push(`${pathname}?${params.toString()}`));
  }

  return (
    <aside className="rp-card" style={{ gap: 0 }} aria-label="Filtros de busca">
      <span className="rp-eyebrow">Filtros</span>

      <label style={{ display: 'block', marginTop: 16 }}>
        <span className="ci-label" style={{ display: 'block', marginBottom: 6 }}>Estado</span>
        <select className="ci-select" value={currentUf} onChange={(e) => pushParams({ uf: e.target.value })}>
          {ufs.map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </label>

      <label style={{ display: 'block', marginTop: 14 }}>
        <span className="ci-label" style={{ display: 'block', marginBottom: 6 }}>Município</span>
        <input
          className="ci-input"
          placeholder="Macapá"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onBlur={() => pushParams({ city })}
          onKeyDown={(e) => e.key === 'Enter' && pushParams({ city })}
        />
      </label>

      <fieldset style={{ border: 0, padding: 0, margin: '18px 0 0' }}>
        <legend className="ci-label" style={{ padding: 0, marginBottom: 8 }}>Tipo de serviço</legend>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {types.map((t) => {
            const active = currentType === t;
            return (
              <button
                type="button"
                key={t}
                className="rp-chip"
                aria-pressed={active}
                onClick={() => pushParams({ type: active ? undefined : t })}
              >
                {typeLabels[t] || t}
              </button>
            );
          })}
        </div>
      </fieldset>

      <button
        type="button"
        className="ci-link ci-link--sm"
        style={{ marginTop: 18, alignSelf: 'flex-start' }}
        onClick={() => { setCity(''); pushParams({ city: undefined, type: undefined }); }}
      >
        Limpar filtros
      </button>
    </aside>
  );
}
