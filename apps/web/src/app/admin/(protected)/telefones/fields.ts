import { FieldConfig } from '@/components/admin/EntityForm';

export const hotlineFields: FieldConfig[] = [
  { name: 'number', label: 'Número', type: 'text', required: true, placeholder: '180' },
  { name: 'name', label: 'Nome', type: 'text', required: true },
  { name: 'detail', label: 'Detalhe curto', type: 'text', placeholder: 'Gratuito, 24 horas, orientação e denúncia' },
  { name: 'availability', label: 'Disponibilidade', type: 'text', placeholder: '24h' },
  { name: 'sourceId', label: 'Fonte oficial', type: 'select', optionsFrom: 'sources' },
];
