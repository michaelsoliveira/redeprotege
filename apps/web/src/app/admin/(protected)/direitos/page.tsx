import { EntityListClient } from '@/components/admin/EntityListClient';

export const metadata = { title: 'Direitos · Painel administrativo' };

export default function RightsListPage() {
  return (
    <>
      <div className="ci-page-head">
        <h1 className="ci-h1">Direitos</h1>
      </div>
      <EntityListClient entity="rights" basePath="/admin/direitos" columns={[{ key: 'title', label: 'Título' }]} />
    </>
  );
}
