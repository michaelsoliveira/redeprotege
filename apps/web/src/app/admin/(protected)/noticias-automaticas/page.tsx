import { NewsFeedAdmin } from '@/components/admin/NewsFeedAdmin';

export const metadata = { title: 'Manchetes automáticas · Painel administrativo' };

export default function NewsFeedPage() {
  return (
    <>
      <div className="ci-page-head">
        <div>
          <h1 className="ci-h1">Manchetes automáticas</h1>
          <p className="ci-page-sub">
            Coletadas de feeds de notícias sobre violência contra a mulher no Amapá e exibidas na tarja &ldquo;Amapá
            agora&rdquo;. Oculte o que não for pertinente — propaganda, conteúdo que exponha vítimas ou fora do tema.
          </p>
        </div>
      </div>
      <NewsFeedAdmin />
    </>
  );
}
