import { FieldConfig } from '@/components/admin/EntityForm';

export const quizItemFields: FieldConfig[] = [
  { name: 'situation', label: 'Situação', type: 'textarea', required: true },
  { name: 'tag', label: 'Classificação (tag)', type: 'text', required: true, placeholder: 'Pode envolver violência patrimonial' },
  { name: 'explanation', label: 'Explicação', type: 'textarea', required: true },
  { name: 'violenceTypeId', label: 'Tipo de violência relacionado', type: 'select', optionsFrom: 'violenceTypes' },
  { name: 'sourceId', label: 'Fonte oficial', type: 'select', optionsFrom: 'sources' },
];
