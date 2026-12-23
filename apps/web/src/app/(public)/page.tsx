import Link from 'next/link';
import { publicApi, type NewsCard as NewsCardData } from '@/lib/api/publicApi';
import { NewsCard } from '@/components/public/NewsCard';
import { Icon, type IconName } from '@/components/brand/icons';
import { AcolhimentoIllustration } from '@/components/brand/Illustrations';
import { AnimatedNetwork } from '@/components/motion/AnimatedNetwork';
import { FloatIn, Reveal, Stagger, StaggerItem } from '@/components/motion/primitives';

// Content is admin-managed and changes at runtime; never prerender this at
// build time (the internal API isn't reachable during `docker build`).
export const dynamic = 'force-dynamic';

const HOME_CARDS: { href: string; title: string; text: string; icon: IconName }[] = [
  { href: '/entenda', title: 'Entenda a violência', text: 'As formas descritas na Lei Maria da Penha, com exemplos.', icon: 'psicologica' },
  { href: '/quiz', title: 'Isso é violência?', text: 'Situações comuns explicadas sem diagnóstico jurídico.', icon: 'pergunta' },
  { href: '/direitos', title: 'Conheça seus direitos', text: 'Medidas protetivas, atendimento gratuito e como pedir.', icon: 'medidaProtetiva' },
  { href: '/ajuda', title: 'Onde procurar ajuda', text: 'Serviços da rede de atendimento por estado e município.', icon: 'rede' },
];

const PRINCIPLES: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Privacidade por projeto',
    icon: 'cadeado',
    text: 'A plataforma não pede cadastro, não registra relatos e não armazena nome, telefone, endereço ou localização precisa. O acesso ao conteúdo público é anônimo.',
  },
  {
    title: 'Saída rápida',
    icon: 'sair',
    text: 'O botão "Sair do site" substitui a página por um conteúdo neutro. Ele reduz o risco visual imediato, mas não apaga histórico do navegador nem notificações do aparelho.',
  },
  {
    title: 'Conteúdo com fonte',
    icon: 'direitos',
    text: 'Cada conteúdo exibe a fonte oficial, a legislação de referência e a data da última atualização, mantidas pela instituição responsável pelo painel administrativo.',
  },
];

export default async function HomePage() {
  const [hotlines, latestNews] = await Promise.all([
    publicApi.hotlines(),
    // Notícias são complementares: falha na busca não derruba a página inicial.
    publicApi.news(3).catch((): NewsCardData[] => []),
  ]);

  return (
    <main>
      <section className="rp-hero">
        <div className="rp-container rp-hero-inner">
          <Stagger onMount stagger={0.09} delay={0.05} className="rp-hero-copy">
            <StaggerItem><span className="rp-eyebrow">Lei Maria da Penha · Lei nº 11.340/2006</span></StaggerItem>
            <StaggerItem>
              <h1 className="rp-hero-title">
                Você não está <em>sozinha.</em>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="rp-hero-lead">
                Informação clara sobre violência doméstica e familiar, seus direitos e onde encontrar ajuda perto de
                você. Sem cadastro, sem coleta de dados pessoais.
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="rp-hero-actions">
                <Link href="/direitos" className="ci-btn ci-btn--accent ci-btn--lg">Conheça seus direitos</Link>
                <Link href="/ajuda" className="ci-btn ci-btn--on-dark ci-btn--lg">Encontre a rede de apoio</Link>
              </div>
            </StaggerItem>
            <StaggerItem>
              <p className="rp-hero-call" style={{ margin: 0 }}>
                <span style={{ color: 'var(--rp-ambar)' }}><Icon name="telefone" size={22} /></span>
                <span>
                  <a href="tel:180"><strong>Ligue 180</strong></a> — Central de Atendimento à Mulher, gratuita, 24h · Em perigo imediato,{' '}
                  <a href="tel:190"><strong>190</strong></a>
                </span>
              </p>
            </StaggerItem>
          </Stagger>
          <div className="rp-hero-art">
            <AnimatedNetwork />
          </div>
        </div>
      </section>

      <section className="rp-section rp-section--tint">
        <div className="rp-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40, alignItems: 'center' }}>
          <div>
            <div className="rp-section-head">
              <span className="rp-eyebrow">Preciso de ajuda agora</span>
              <h2 className="rp-h2">Canais oficiais, gratuitos</h2>
            </div>
            {/* Telefones sem animação de entrada: conteúdo crítico, sempre visível. */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {hotlines.map((line) => (
                <a key={line.id} href={`tel:${line.number.replace(/[^\d+]/g, '')}`} className="rp-hotline">
                  <span className="rp-hotline-num">{line.number}</span>
                  <span style={{ minWidth: 0 }}>
                    <span className="rp-hotline-name">{line.name}</span>
                    <span className="rp-hotline-detail">{line.detail}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="ds-body-sm rp-muted" style={{ margin: '16px 0 0' }}>
              Em situação de risco imediato, ligue 190. O Ligue 180 funciona 24 horas, é gratuito e orienta sobre
              direitos e serviços da rede.
            </p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <FloatIn style={{ width: '100%', maxWidth: 420 }}>
              <AcolhimentoIllustration />
            </FloatIn>
          </div>
        </div>
      </section>

      <section className="rp-section">
        <div className="rp-container">
          <Reveal className="rp-section-head">
            <span className="rp-eyebrow">Por onde começar</span>
            <h2 className="rp-h2">Informação também é proteção</h2>
          </Reveal>
          <Stagger className="rp-grid rp-grid--4">
            {HOME_CARDS.map((card) => (
              <StaggerItem key={card.href} hover>
                <Link href={card.href} className="rp-card rp-card--fill">
                  <span className="rp-icon-tile"><Icon name={card.icon} size={30} /></span>
                  <span className="rp-card-title">{card.title}</span>
                  <span className="rp-card-text">{card.text}</span>
                  <span className="rp-card-more rp-card-arrow" aria-hidden="true"><Icon name="seta" size={20} /></span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {latestNews.length > 0 && (
        <section className="rp-section rp-section--tint">
          <div className="rp-container">
            <Reveal className="rp-section-head" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="rp-eyebrow">Notícias</span>
                <h2 className="rp-h2">Últimas do Amapá</h2>
              </div>
              <Link href="/noticias" className="ci-btn ci-btn--outline">Ver todas as notícias</Link>
            </Reveal>
            <Stagger className="rp-news-grid">
              {latestNews.map((n) => (
                <StaggerItem key={n.id} hover>
                  <NewsCard news={n} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <section className="rp-section">
        <div className="rp-container">
          <Stagger className="rp-grid rp-grid--3">
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title}>
                <div className="rp-card rp-card--outline rp-card--fill">
                  <span className="rp-icon-tile rp-icon-tile--lavanda rp-icon-tile--sm"><Icon name={p.icon} size={22} /></span>
                  <h3 className="rp-card-title">{p.title}</h3>
                  <p className="rp-card-text">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </main>
  );
}
