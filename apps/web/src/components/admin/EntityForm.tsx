'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadOptionsFrom, type Option, type OptionsSource } from '@/lib/admin/optionLoaders';
import { ImageUploadField } from './ImageUploadField';

export interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'lines' | 'image';
  required?: boolean;
  placeholder?: string;
  /** Texto de ajuda exibido abaixo do campo. */
  help?: string;
  /** Textarea alta (ex.: corpo de notícia). */
  rows?: number;
  options?: Option[];
  /**
   * For type "select": loads options dynamically in the browser. É uma chave, e
   * não uma função, porque os `fields.ts` são repassados por Server Components —
   * funções não atravessam a fronteira server→client.
   */
  optionsFrom?: OptionsSource;
}

/**
 * Generic create/edit form shared by every content-entity admin section.
 * Renders fields per FieldConfig[], submits to the BFF proxy at
 * /api/admin/<entity> (POST) or /api/admin/<entity>/<id> (PATCH).
 */
export function EntityForm({
  entity,
  basePath,
  fields,
  initial,
  id,
}: {
  entity: string;
  basePath: string;
  fields: FieldConfig[];
  initial?: Record<string, any>;
  id?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, any>>(() => {
    const base: Record<string, any> = {};
    for (const f of fields) {
      const raw = initial?.[f.name];
      base[f.name] = f.type === 'lines' ? (Array.isArray(raw) ? raw.join('\n') : '') : raw ?? '';
    }
    return base;
  });
  const [dynamicOptions, setDynamicOptions] = useState<Record<string, Option[]>>({});
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    for (const f of fields) {
      if (f.type === 'select' && f.optionsFrom) {
        loadOptionsFrom(f.optionsFrom)
          .then((opts) => setDynamicOptions((prev) => ({ ...prev, [f.name]: opts })))
          .catch((err: Error) => setError(`Não foi possível carregar as opções de "${f.label}": ${err.message}`));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setValue(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload: Record<string, any> = {};
    for (const f of fields) {
      const raw = values[f.name];
      if (f.type === 'lines') {
        payload[f.name] = String(raw || '')
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
      } else if (f.type === 'image') {
        // null (e não undefined) para permitir remover a imagem numa edição.
        payload[f.name] = raw === '' ? null : raw;
      } else if (f.type === 'number') {
        payload[f.name] = raw === '' ? undefined : Number(raw);
      } else {
        payload[f.name] = raw === '' ? undefined : raw;
      }
    }

    try {
      const url = id ? `/api/admin/${entity}/${id}` : `/api/admin/${entity}`;
      const res = await fetch(url, {
        method: id ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.message ? String(data.message) : 'Não foi possível salvar.');
        return;
      }
      router.push(basePath);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="ds-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      {error && <div className="ci-login-error">{error}</div>}

      {fields.map((f) => (
        <div className="ci-field" key={f.name}>
          <label className="ci-label" htmlFor={f.name}>{f.label}</label>
          {f.type === 'image' ? (
            <ImageUploadField
              id={f.name}
              value={values[f.name] ?? ''}
              onChange={(next) => setValue(f.name, next)}
              required={f.required}
            />
          ) : f.type === 'textarea' || f.type === 'lines' ? (
            <textarea
              id={f.name}
              rows={f.rows}
              style={f.rows ? { minHeight: f.rows * 24 } : undefined}
              className="ci-textarea"
              required={f.required}
              placeholder={f.placeholder}
              value={values[f.name] ?? ''}
              onChange={(e) => setValue(f.name, e.target.value)}
            />
          ) : f.type === 'select' ? (
            <select
              id={f.name}
              className="ci-select"
              required={f.required}
              value={values[f.name] ?? ''}
              onChange={(e) => setValue(f.name, e.target.value)}
            >
              <option value="">Selecione…</option>
              {(f.options || dynamicOptions[f.name] || []).map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <input
              id={f.name}
              type={f.type === 'number' ? 'number' : 'text'}
              className="ci-input"
              required={f.required}
              placeholder={f.placeholder}
              value={values[f.name] ?? ''}
              onChange={(e) => setValue(f.name, e.target.value)}
            />
          )}
          {f.help && <p className="ci-field-help">{f.help}</p>}
        </div>
      ))}

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" className="ci-btn ci-btn--primary" disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar'}
        </button>
        <button type="button" className="ci-btn ci-btn--outline" onClick={() => router.push(basePath)}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
