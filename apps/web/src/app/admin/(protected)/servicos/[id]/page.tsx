import { adminApi } from '@/lib/api/adminApi';
import { EntityForm } from '@/components/admin/EntityForm';
import { serviceGuideFields } from '../fields';

export const metadata = { title: 'Editar guia de serviço · Painel administrativo' };

export default async function EditServiceGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await adminApi.get('service-guides', id);
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Editar guia de serviço</h1>
      </div>
      <EntityForm entity="service-guides" basePath="/admin/servicos" fields={serviceGuideFields} initial={item as Record<string, any>} id={id} />
    </>
  );
}
