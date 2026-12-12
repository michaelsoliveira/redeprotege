'use client';

import { useRef, useState } from 'react';

const MAX_BYTES = 8 * 1024 * 1024;
const ACCEPT = 'image/jpeg,image/png,image/webp,image/avif,image/gif';

/**
 * Envio de imagem para `/api/admin/media` (BFF → API). A API reprocessa o
 * arquivo (WebP, ≤1600 px, sem EXIF/GPS) e devolve o id, que vira o valor do campo.
 */
export function ImageUploadField({
  id,
  value,
  onChange,
  required,
}: {
  id: string;
  value: string;
  onChange: (next: string) => void;
  required?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  async function upload(file: File) {
    setError(null);
    if (file.size > MAX_BYTES) {
      setError('A imagem deve ter no máximo 8 MB.');
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.id) {
        setError(data.message ? String(data.message) : 'Não foi possível enviar a imagem.');
        return;
      }
      onChange(data.id);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <label
        htmlFor={id}
        className={`ci-dropzone${dragging ? ' is-dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) upload(file);
        }}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/media/${value}`} alt="Prévia da imagem de capa" className="ci-dropzone-preview" />
        ) : (
          <span className="ci-dropzone-empty">
            <strong>{uploading ? 'Enviando…' : 'Clique para escolher ou arraste uma imagem'}</strong>
            <span>JPEG, PNG, WebP, AVIF ou GIF · até 8 MB · metadados de localização são removidos</span>
          </span>
        )}
        {uploading && value && <span className="ci-dropzone-busy">Enviando…</span>}
      </label>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={ACCEPT}
        className="rp-sr-only"
        required={required && !value}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) upload(file);
        }}
      />
      {value && (
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="ci-btn ci-btn--outline ci-btn--sm" onClick={() => inputRef.current?.click()} disabled={uploading}>
            Trocar imagem
          </button>
          <button type="button" className="ci-btn ci-btn--ghost ci-btn--sm" onClick={() => onChange('')} disabled={uploading}>
            Remover
          </button>
        </div>
      )}
      {error && <div className="ci-login-error" role="alert">{error}</div>}
    </div>
  );
}
