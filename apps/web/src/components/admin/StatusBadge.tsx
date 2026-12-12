export function StatusBadge({
  status,
  labels = { published: 'Publicado', draft: 'Rascunho' },
}: {
  status: 'DRAFT' | 'PUBLISHED';
  labels?: { published: string; draft: string };
}) {
  return (
    <span className={`ci-badge ${status === 'PUBLISHED' ? 'ci-badge--success' : 'ci-badge--warning'}`}>
      {status === 'PUBLISHED' ? labels.published : labels.draft}
    </span>
  );
}
