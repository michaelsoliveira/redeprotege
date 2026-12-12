import { FieldConfig } from '@/components/admin/EntityForm';

export const rightFields: FieldConfig[] = [
  { name: 'slug', label: 'Slug (kebab-case)', type: 'text', required: true },
  { name: 'title', label: 'Título', type: 'text', required: true },
  { name: 'description', label: 'Descrição', type: 'textarea', required: true },
  { name: 'sourceId', label: 'Fonte oficial', type: 'select', optionsFrom: 'sources' },
];
