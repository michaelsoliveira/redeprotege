export type Option = { value: string; label: string };

/**
 * Chave serializável usada nos `fields.ts`. Os arquivos de campos são lidos por
 * Server Components e repassados ao EntityForm (client), então não podem conter
 * funções — o React não consegue serializá-las na fronteira server→client.
 * O EntityForm resolve a chave para o loader real já no navegador.
 */
export type OptionsSource = 'sources' | 'violenceTypes';

export function loadOptionsFrom(source: OptionsSource): Promise<Option[]> {
  return source === 'sources' ? loadSourceOptions() : loadViolenceTypeOptions();
}

/** GET de uma lista via BFF. Respostas de erro (401, 429…) viram exceção com a mensagem da API. */
async function fetchList<T>(path: string): Promise<T[]> {
  const res = await fetch(path);
  const data = await res.json().catch(() => null);
  if (!res.ok || !Array.isArray(data)) {
    const message = data && typeof data.message === 'string' ? data.message : `Falha ao carregar ${path} (${res.status}).`;
    throw new Error(message);
  }
  return data as T[];
}

export async function loadSourceOptions() {
  const sources = await fetchList<{ id: string; title: string }>('/api/admin/sources');
  return sources.map((s) => ({ value: s.id, label: s.title }));
}

export async function loadViolenceTypeOptions() {
  const items = await fetchList<{ id: string; name: string }>('/api/admin/violence-types');
  return items.map((v) => ({ value: v.id, label: v.name }));
}

export const ORG_TYPE_OPTIONS = [
  { value: 'DELEGACIA', label: 'Delegacia' },
  { value: 'DEAM', label: 'DEAM' },
  { value: 'CRAS', label: 'CRAS' },
  { value: 'CREAS', label: 'CREAS' },
  { value: 'DEFENSORIA_PUBLICA', label: 'Defensoria Pública' },
  { value: 'MINISTERIO_PUBLICO', label: 'Ministério Público' },
  { value: 'CENTRO_REFERENCIA', label: 'Centro de Referência' },
  { value: 'CASA_MULHER_BRASILEIRA', label: 'Casa da Mulher Brasileira' },
];
