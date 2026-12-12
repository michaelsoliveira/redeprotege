import { FieldConfig } from '@/components/admin/EntityForm';

export const violenceTypeFields: FieldConfig[] = [
  { name: 'slug', label: 'Slug (kebab-case)', type: 'text', required: true, placeholder: 'violencia-fisica' },
  { name: 'name', label: 'Nome', type: 'text', required: true },
  { name: 'legalArticle', label: 'Artigo da lei', type: 'text', placeholder: 'art. 7º, I' },
  { name: 'description', label: 'Descrição', type: 'textarea', required: true },
  { name: 'examples', label: 'Exemplos (um por linha)', type: 'lines' },
  { name: 'accentColor', label: 'Cor de destaque (CSS) — não exibida no portal; o ícone segue o nome do tipo', type: 'text', placeholder: 'var(--rp-violeta)' },
  { name: 'sourceId', label: 'Fonte oficial', type: 'select', optionsFrom: 'sources' },
];
