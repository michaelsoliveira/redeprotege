import { FieldConfig } from '@/components/admin/EntityForm';

export const sourceFields: FieldConfig[] = [
  { name: 'title', label: 'Título', type: 'text', required: true, placeholder: 'Lei nº 11.340/2006' },
  { name: 'publisher', label: 'Publicado por', type: 'text' },
  { name: 'citation', label: 'Citação completa', type: 'text', placeholder: 'Lei nº 11.340/2006, art. 7º' },
  { name: 'url', label: 'URL oficial', type: 'text', placeholder: 'https://www.planalto.gov.br/...' },
  { name: 'publishedAt', label: 'Data de publicação (AAAA-MM-DD)', type: 'text' },
];
