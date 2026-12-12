import { publicApi } from '@/lib/api/publicApi';
import { Icon } from '@/components/brand/icons';
import { PageHead } from '@/components/public/PageHead';
import { QuizClient } from './QuizClient';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Isso é violência? · RedeProtege' };

export default async function QuizPage() {
  const quiz = await publicApi.quiz();
  return (
    <main>
      <PageHead eyebrow="Isso é violência?" title="Situações comuns, explicadas">
        Leia a situação e responda o que você acha. Em seguida a plataforma explica a qual forma de violência aquilo
        pode se relacionar. Nenhuma resposta é registrada ou enviada — tudo acontece só no seu navegador.
      </PageHead>

      <div className="rp-container rp-page-body" style={{ maxWidth: 868 }}>
        <QuizClient items={quiz} />

        <div className="rp-card rp-card--dark" style={{ marginTop: 24, flexDirection: 'row', alignItems: 'center', gap: 18 }}>
          <span className="rp-icon-tile rp-icon-tile--amber"><Icon name="telefone" size={28} /></span>
          <p className="rp-card-text" style={{ fontSize: 16 }}>
            Se alguma dessas situações descreve o que você vive, procure orientação especializada. O{' '}
            <strong style={{ color: '#fff' }}>Ligue 180</strong> atende 24 horas, é gratuito e pode indicar os serviços
            da rede na sua cidade.
          </p>
        </div>
      </div>
    </main>
  );
}
