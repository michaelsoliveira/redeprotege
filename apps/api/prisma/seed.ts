import { OrgType, PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

// NOTE: this seed reproduces the demo copy from the original design prototype
// (RedeProtege.dc.html) as real database rows so the app has realistic content
// out of the box. The legal citation (Lei nº 11.340/2006) and its Planalto URL
// are the one real/verified reference; every other "source" here is placeholder
// demo data (fictitious phone numbers, fictitious addresses) that the operating
// institution must review and replace via the admin panel before going live.

async function main() {
  // 1. Sources ---------------------------------------------------------------
  const mariaDaPenha = await prisma.source.upsert({
    where: { id: 'src-lei-mdp' },
    update: {},
    create: {
      id: 'src-lei-mdp',
      title: 'Lei nº 11.340/2006',
      publisher: 'Presidência da República',
      citation: 'Lei nº 11.340/2006 (Lei Maria da Penha)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm',
      publishedAt: new Date('2006-08-07'),
    },
  });

  const ministerioMulheres = await prisma.source.upsert({
    where: { id: 'src-mdh-mulheres' },
    update: {},
    create: {
      id: 'src-mdh-mulheres',
      title: 'Ministério das Mulheres',
      publisher: 'Governo Federal',
      publishedAt: new Date('2026-08-12'),
    },
  });

  const redeEnfrentamento = await prisma.source.upsert({
    where: { id: 'src-rede-enfrentamento' },
    update: {},
    create: {
      id: 'src-rede-enfrentamento',
      title: 'Rede de enfrentamento à violência contra as mulheres',
      publisher: 'Governo Federal',
      publishedAt: new Date('2026-08-12'),
    },
  });

  const govBr = await prisma.source.upsert({
    where: { id: 'src-gov-br' },
    update: {},
    create: {
      id: 'src-gov-br',
      title: 'Gov.br',
      publisher: 'Governo Federal',
      publishedAt: new Date('2026-07-04'),
    },
  });

  const mdhc = await prisma.source.upsert({
    where: { id: 'src-mdhc' },
    update: {},
    create: {
      id: 'src-mdhc',
      title: 'MDHC',
      publisher: 'Ministério dos Direitos Humanos e da Cidadania',
      publishedAt: new Date('2026-05-15'),
    },
  });

  const leiVicaria = await prisma.source.upsert({
    where: { id: 'src-lei-15384' },
    update: {},
    create: {
      id: 'src-lei-15384',
      title: 'Lei nº 11.340/2006, com a Lei nº 15.384/2026',
      publisher: 'Presidência da República',
      citation: 'Lei nº 15.384, de 9 de abril de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15384.htm',
      publishedAt: new Date('2026-04-10'),
    },
  });

  // Fonte das perguntas sobre o funcionamento da própria plataforma.
  const plataforma = await prisma.source.upsert({
    where: { id: 'src-redeprotege' },
    update: {},
    create: { id: 'src-redeprotege', title: 'RedeProtege: funcionamento da plataforma', publisher: 'RedeProtege' },
  });

  const policiaCivilAp = await prisma.source.upsert({
    where: { id: 'src-pcap' },
    update: {},
    create: {
      id: 'src-pcap',
      title: 'Polícia Civil do Amapá: unidades especializadas',
      publisher: 'Governo do Estado do Amapá',
      url: 'https://policiacivil.portal.ap.gov.br/pagina/unidades-policiais/especializadas',
    },
  });

  // 2. Admin user --------------------------------------------------------------
  const seedEmail = process.env.SEED_ADMIN_EMAIL;
  const seedPassword = process.env.SEED_ADMIN_PASSWORD;
  const seedName = process.env.SEED_ADMIN_NAME || 'Administrador RedeProtege';

  if (!seedEmail || !seedPassword) {
    if (process.env.NODE_ENV !== 'development') {
      throw new Error(
        'SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD são obrigatórias fora de development — recuse semear sem credenciais explícitas.',
      );
    }
    throw new Error('Defina SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD no .env antes de rodar o seed.');
  }

  const passwordHash = await argon2.hash(seedPassword, { type: argon2.argon2id });
  const admin = await prisma.adminUser.upsert({
    where: { email: seedEmail },
    update: { passwordHash, name: seedName },
    create: { name: seedName, email: seedEmail, passwordHash, role: 'ADMIN' },
  });

  const by = { updatedById: admin.id, status: 'PUBLISHED' as const };

  // 3. Violence types (Lei nº 11.340/2006, art. 7º, I–VI) -----------------------
  const violenceTypesData = [
    {
      slug: 'violencia-fisica',
      name: 'Violência física',
      legalArticle: 'art. 7º, I',
      accentColor: 'var(--accent-rose)',
      description: 'Qualquer conduta que ofenda a integridade ou a saúde corporal.',
      examples: [
        'Empurrões, socos, chutes e queimaduras',
        'Impedir que a pessoa receba atendimento de saúde',
        'Uso de objetos para agredir',
      ],
    },
    {
      slug: 'violencia-psicologica',
      name: 'Violência psicológica',
      legalArticle: 'art. 7º, II',
      accentColor: 'var(--accent-violet)',
      description:
        'Conduta que causa dano emocional, prejudica a autoestima ou controla decisões e comportamentos.',
      examples: [
        'Ameaça, chantagem e vigilância constante',
        'Humilhação, isolamento e ridicularização',
        'Limitação do direito de ir e vir',
      ],
    },
    {
      slug: 'violencia-sexual',
      name: 'Violência sexual',
      legalArticle: 'art. 7º, III',
      accentColor: 'var(--accent-amber)',
      description: 'Conduta que constrange a pessoa a participar, presenciar ou manter relação sexual não desejada.',
      examples: [
        'Relação sexual sob ameaça ou força',
        'Impedir o uso de métodos contraceptivos',
        'Forçar casamento, gravidez ou aborto',
      ],
    },
    {
      slug: 'violencia-patrimonial',
      name: 'Violência patrimonial',
      legalArticle: 'art. 7º, IV',
      accentColor: 'var(--accent-teal)',
      description: 'Retenção, subtração ou destruição de bens, documentos, recursos e direitos.',
      examples: [
        'Destruir documentos pessoais',
        'Controlar ou retirar o salário e os recursos da vítima',
        'Danificar instrumentos de trabalho',
      ],
    },
    {
      slug: 'violencia-moral',
      name: 'Violência moral',
      legalArticle: 'art. 7º, V',
      accentColor: 'var(--accent-indigo)',
      description: 'Conduta que configure calúnia, difamação ou injúria.',
      examples: ['Acusar falsamente de um crime', 'Espalhar boatos para difamar', 'Ofender publicamente a honra da pessoa'],
    },
    {
      slug: 'violencia-vicaria',
      name: 'Violência vicária',
      legalArticle: 'art. 7º, VI',
      accentColor: 'var(--accent-rose)',
      description:
        'Violência praticada contra filhos, parentes, dependentes ou pessoas da rede de apoio da mulher, com o objetivo de atingi-la.',
      examples: [
        'Agredir ou ameaçar os filhos para fazer a mulher sofrer',
        'Machucar um parente para punir ou controlar a mulher',
        'Atacar uma pessoa que apoia a mulher para atingi-la',
      ],
      sourceId: leiVicaria.id,
    },
  ];

  const violenceTypes: Record<string, string> = {};
  for (const [i, v] of violenceTypesData.entries()) {
    const record = await prisma.violenceType.upsert({
      where: { slug: v.slug },
      update: {},
      create: { sourceId: mariaDaPenha.id, ...v, orderIndex: i, ...by },
    });
    violenceTypes[v.slug] = record.id;
  }

  // 4. Rights --------------------------------------------------------------
  const rightsData = [
    {
      slug: 'medidas-protetivas-de-urgencia',
      title: 'Medidas protetivas de urgência',
      description:
        'Podem determinar o afastamento do agressor do lar, a proibição de contato e aproximação e a restrição de visitas. Podem ser requeridas na delegacia, na Defensoria Pública ou diretamente ao juiz.',
      sourceId: mariaDaPenha.id,
    },
    {
      slug: 'nao-e-preciso-ter-boletim-de-ocorrencia',
      title: 'Não é preciso ter boletim de ocorrência',
      description:
        'De acordo com a legislação vigente e as orientações oficiais, o pedido de medida protetiva pode ser analisado independentemente da existência de boletim de ocorrência, inquérito policial ou ação judicial em curso.',
      sourceId: ministerioMulheres.id,
    },
    {
      slug: 'atendimento-gratuito-e-sigiloso',
      title: 'Atendimento gratuito e sigiloso',
      description:
        'A rede pública de atendimento — delegacias especializadas, CRAS, CREAS, centros de referência, Defensoria Pública e serviços de saúde — atende gratuitamente, sem necessidade de advogado para o primeiro atendimento.',
      sourceId: redeEnfrentamento.id,
    },
    {
      slug: 'acompanhamento-e-protecao-da-vitima',
      title: 'Acompanhamento e proteção da vítima',
      description:
        'A lei prevê encaminhamento a programas de assistência, acesso prioritário a serviços de saúde e assistência social e, quando necessário, abrigamento temporário.',
      sourceId: mariaDaPenha.id,
    },
  ];
  for (const [i, r] of rightsData.entries()) {
    await prisma.right.upsert({ where: { slug: r.slug }, update: {}, create: { ...r, orderIndex: i, ...by } });
  }

  // 5. FAQ -------------------------------------------------------------------
  const faqData = [
    {
      question: 'A plataforma registra denúncias?',
      answer:
        'Não. A RedeProtege é informativa e de encaminhamento: ela explica os canais oficiais e onde buscar atendimento. Denúncias devem ser feitas pelo 180, pelo 190 em emergências, pelo 100 quando envolver crianças e adolescentes, ou presencialmente na delegacia.',
    },
    {
      question: 'Preciso me cadastrar para acessar o conteúdo?',
      answer:
        'Não. Todo o conteúdo público é acessível sem cadastro, sem login e sem informar dados pessoais. A plataforma não armazena nome, CPF, telefone, endereço, relatos ou localização precisa.',
    },
    {
      question: 'O botão "Sair do site" apaga meu rastro?',
      answer:
        'Ele substitui imediatamente a página por um conteúdo neutro, o que reduz o risco de alguém ver a tela. Ele não apaga o histórico do navegador, notificações ou registros do aparelho. Se possível, use navegação privada e apague o histórico manualmente.',
    },
    {
      question: 'Quem mantém as informações atualizadas?',
      answer:
        'A instituição responsável atualiza os conteúdos pelo painel administrativo. Cada registro exibe a fonte oficial, a legislação de referência e a data da última atualização, porque legislação e canais públicos mudam.',
    },
    {
      question: 'Homens e outras pessoas podem usar a plataforma?',
      answer:
        'Sim. O conteúdo é público. A Lei Maria da Penha trata da violência doméstica e familiar contra a mulher, e há canais para outras situações: o 100 recebe violações de direitos humanos, incluindo casos envolvendo crianças, adolescentes e pessoas idosas.',
    },
  ];
  for (const [i, f] of faqData.entries()) {
    const existing = await prisma.faq.findFirst({ where: { question: f.question } });
    if (!existing) {
      await prisma.faq.create({ data: { ...f, orderIndex: i, sourceId: plataforma.id, ...by } });
    }
  }

  // 6. Hotlines ----------------------------------------------------------------
  const hotlinesData = [
    { number: '190', name: 'Polícia Militar', detail: 'Emergência e risco imediato', availability: '24h' },
    {
      number: '180',
      name: 'Central de Atendimento à Mulher',
      detail: 'Gratuito, 24 horas, orientação e denúncia',
      availability: '24h',
    },
    {
      number: '100',
      name: 'Disque Direitos Humanos',
      detail: '24 horas, inclui crianças e adolescentes',
      availability: '24h',
    },
  ];
  for (const [i, h] of hotlinesData.entries()) {
    const existing = await prisma.hotline.findFirst({ where: { number: h.number } });
    if (!existing) {
      await prisma.hotline.create({ data: { ...h, orderIndex: i, sourceId: govBr.id, ...by } });
    }
  }

  // 7. Service guides (new — fills the admin "Serviços" section) ---------------
  const serviceGuidesData = [
    {
      slug: 'como-funciona-o-ligue-180',
      title: 'Como funciona o Ligue 180',
      body:
        'O Ligue 180 é a Central de Atendimento à Mulher, um canal gratuito e disponível 24 horas por dia, todos os dias da semana, inclusive de qualquer lugar do Brasil e do exterior. Além de orientar sobre direitos e sobre a rede de atendimento mais próxima, o canal também recebe relatos de violência e pode encaminhá-los aos órgãos competentes.',
      sourceId: govBr.id,
    },
    {
      slug: 'disque-100-abrangencia',
      title: 'Disque 100 — abrangência',
      body:
        'O Disque 100 é o canal de recebimento de denúncias de violações de direitos humanos do Ministério dos Direitos Humanos e da Cidadania. Funciona 24 horas e recebe casos envolvendo crianças, adolescentes, pessoas idosas, pessoas com deficiência e população LGBTQIA+, além de outras violações de direitos humanos.',
      sourceId: mdhc.id,
    },
  ];
  for (const [i, s] of serviceGuidesData.entries()) {
    await prisma.serviceGuide.upsert({ where: { slug: s.slug }, update: {}, create: { ...s, orderIndex: i, ...by } });
  }

  // 8. Quiz items ("Isso é violência?") -----------------------------------------
  const quizData = [
    {
      situation: 'Meu parceiro controla todo o meu dinheiro e decide o que eu posso comprar.',
      tag: 'Pode envolver violência patrimonial',
      explanation:
        'O controle dos recursos econômicos, a retenção de dinheiro ou a limitação do acesso a bens próprios podem caracterizar violência patrimonial, prevista no art. 7º, IV, da Lei nº 11.340/2006.',
      violenceTypeSlug: 'violencia-patrimonial',
    },
    {
      situation: 'Ele impede que eu mantenha contato com minha família e minhas amigas.',
      tag: 'Pode envolver violência psicológica',
      explanation:
        'O isolamento, a vigilância constante e a limitação do direito de ir e vir são descritos como violência psicológica no art. 7º, II, da Lei nº 11.340/2006.',
      violenceTypeSlug: 'violencia-psicologica',
    },
    {
      situation: 'Alguém rasgou meus documentos pessoais durante uma briga.',
      tag: 'Pode envolver violência patrimonial',
      explanation:
        'A destruição parcial ou total de documentos pessoais, objetos ou instrumentos de trabalho pode caracterizar violência patrimonial.',
      violenceTypeSlug: 'violencia-patrimonial',
    },
    {
      situation: 'Ele me humilha na frente de outras pessoas e diz que eu sou incapaz.',
      tag: 'Pode envolver violência psicológica e moral',
      explanation:
        'A humilhação e a desvalorização constantes aparecem como violência psicológica; ofensas que configurem calúnia, difamação ou injúria são tratadas como violência moral.',
      violenceTypeSlug: 'violencia-psicologica',
    },
    {
      situation: 'Ele espalha mentiras sobre mim para vizinhos e colegas de trabalho.',
      tag: 'Pode envolver violência moral',
      explanation:
        'Condutas que configurem calúnia, difamação ou injúria são descritas como violência moral no art. 7º, V, da Lei nº 11.340/2006.',
      violenceTypeSlug: 'violencia-moral',
    },
    {
      situation: 'Ele insiste em relações sexuais quando eu digo que não quero.',
      tag: 'Pode envolver violência sexual',
      explanation:
        'Constranger a mulher a participar de relação sexual não desejada, por intimidação, ameaça ou uso da força, é descrito como violência sexual no art. 7º, III. Procure orientação especializada com urgência.',
      violenceTypeSlug: 'violencia-sexual',
    },
  ];
  for (const [i, q] of quizData.entries()) {
    const existing = await prisma.quizItem.findFirst({ where: { situation: q.situation } });
    if (!existing) {
      await prisma.quizItem.create({
        data: {
          situation: q.situation,
          tag: q.tag,
          explanation: q.explanation,
          violenceTypeId: violenceTypes[q.violenceTypeSlug],
          orderIndex: i,
          sourceId: mariaDaPenha.id,
          ...by,
        },
      });
    }
  }

  // Dados de demonstração nascem como RASCUNHO: um endereço errado pode atrasar um
  // pedido de ajuda. Só publique após confirmar com o órgão e informar a fonte.
  // 9. Organizations -------------------------------------------------------------
  const orgsData: { name: string; type: OrgType; city: string; uf: string; address: string; hours?: string; phone: string; sourceId?: string }[] = [
    {
      name: 'Delegacia Especializada de Atendimento à Mulher',
      type: OrgType.DEAM,
      city: 'Macapá',
      uf: 'AP',
      address: 'Rua São José, s/nº — Centro, Macapá/AP',
      phone: '(96) 98403-5882',
      sourceId: policiaCivilAp.id,
    },
    {
      name: 'Centro de Referência de Atendimento à Mulher',
      type: OrgType.CENTRO_REFERENCIA,
      city: 'Macapá',
      uf: 'AP',
      address: 'Rua Rio Juruá, 816 — Trem, Macapá/AP',
      hours: 'Seg a sex, 08:00–18:00',
      phone: '(96) 99138-4921',
    },
    {
      name: 'CREAS Central',
      type: OrgType.CREAS,
      city: 'Macapá',
      uf: 'AP',
      address: 'Av. Exemplo, 780 — Santa Rita, Macapá/AP',
      hours: 'Seg a sex, 08:00–17:00',
      phone: '(96) 0000-0000',
    },
    {
      name: 'Defensoria Pública — Núcleo de Defesa da Mulher',
      type: OrgType.DEFENSORIA_PUBLICA,
      city: 'Macapá',
      uf: 'AP',
      address: 'Rua Exemplo, 310 — Centro, Macapá/AP',
      hours: 'Seg a sex, 08:00–14:00',
      phone: '(96) 98133-0420',
    },
    {
      name: 'CRAS Zona Norte',
      type: OrgType.CRAS,
      city: 'Macapá',
      uf: 'AP',
      address: 'Rua Redenção, 200 — Zona Norte, Macapá/AP',
      hours: 'Seg a sex, 08:00–17:00',
      phone: '(96) 0000-0000',
    },
    {
      name: 'Casa da Mulher Brasileira',
      type: OrgType.CASA_MULHER_BRASILEIRA,
      city: 'Belém',
      uf: 'PA',
      address: 'Av. Exemplo, 2000 — Belém/PA',
      hours: 'Atendimento 24 horas',
      phone: '(91) 0000-0000',
    },
    {
      name: 'Ministério Público — Promotoria da Mulher',
      type: OrgType.MINISTERIO_PUBLICO,
      city: 'Belém',
      uf: 'PA',
      address: 'Rua Exemplo, 900 — Belém/PA',
      hours: 'Seg a sex, 08:00–17:00',
      phone: '(91) 0000-0000',
    },
  ];
  for (const [i, o] of orgsData.entries()) {
    const existing = await prisma.organization.findFirst({ where: { name: o.name, city: o.city } });
    if (!existing) {
      await prisma.organization.create({ data: { ...o, orderIndex: i, updatedById: admin.id, status: 'DRAFT' } });
    }
  }

  // eslint-disable-next-line no-console
  console.log('Seed concluído. Admin:', admin.email);
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
