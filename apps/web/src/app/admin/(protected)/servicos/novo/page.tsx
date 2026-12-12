import { EntityForm } from '@/components/admin/EntityForm';
import { serviceGuideFields } from '../fields';

export const metadata = { title: 'Novo guia de serviço · Painel administrativo' };

export default function NewServiceGuidePage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Novo guia de serviço</h1>
      </div>
      <EntityForm entity="service-guides" basePath="/admin/servicos" fields={serviceGuideFields} />
    </>
  );
}
