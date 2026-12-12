import { FieldConfig } from '@/components/admin/EntityForm';

export const faqFields: FieldConfig[] = [
  { name: 'question', label: 'Pergunta', type: 'textarea', required: true },
  { name: 'answer', label: 'Resposta', type: 'textarea', required: true },
  { name: 'sourceId', label: 'Fonte oficial', type: 'select', optionsFrom: 'sources' },
];
