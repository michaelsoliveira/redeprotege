import { FieldConfig } from '@/components/admin/EntityForm';
import { ORG_TYPE_OPTIONS } from '@/lib/admin/optionLoaders';

export const organizationFields: FieldConfig[] = [
  { name: 'name', label: 'Nome', type: 'text', required: true },
  { name: 'type', label: 'Tipo', type: 'select', required: true, options: ORG_TYPE_OPTIONS },
  { name: 'uf', label: 'UF', type: 'text', required: true, placeholder: 'AP' },
  { name: 'city', label: 'Cidade', type: 'text', required: true },
  { name: 'address', label: 'Endereço', type: 'text' },
  { name: 'phone', label: 'Telefone', type: 'text' },
  { name: 'hours', label: 'Horário de atendimento', type: 'text' },
  { name: 'sourceId', label: 'Fonte oficial', type: 'select', optionsFrom: 'sources' },
];
