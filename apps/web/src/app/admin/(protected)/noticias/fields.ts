import { FieldConfig } from '@/components/admin/EntityForm';

export const newsFields: FieldConfig[] = [
  { name: 'title', label: 'Título', type: 'text', required: true },
  { name: 'summary', label: 'Resumo', type: 'textarea', required: true, help: 'Uma ou duas frases. Aparece nos cards e na busca.' },
  {
    name: 'body',
    label: 'Texto da notícia',
    type: 'textarea',
    required: true,
    rows: 14,
    help: 'Texto simples. Deixe uma linha em branco entre parágrafos.',
  },
  { name: 'coverImageId', label: 'Imagem de capa', type: 'image' },
  {
    name: 'coverImageAlt',
    label: 'Descrição da imagem (texto alternativo)',
    type: 'text',
    help: 'Descreva o que aparece na imagem para quem usa leitor de tela. Não identifique vítimas.',
  },
  { name: 'coverCredit', label: 'Crédito da imagem', type: 'text', placeholder: 'Foto: Nome / Veículo' },
  { name: 'city', label: 'Município', type: 'text', placeholder: 'Macapá' },
  { name: 'sourceName', label: 'Fonte (nome)', type: 'text', placeholder: 'Agência Amapá' },
  { name: 'sourceUrl', label: 'Fonte (link)', type: 'text', placeholder: 'https://…' },
  {
    name: 'slug',
    label: 'Endereço (slug)',
    type: 'text',
    help: 'Opcional — gerado a partir do título. Use letras minúsculas e hífens.',
  },
];
