-- Revisão de conteúdo em bancos já semeados. Em banco novo nada disto se aplica:
-- o seed já cria o conteúdo revisado. Só altera registros idênticos aos do seed
-- original, preservando o que a equipe tiver editado pelo painel.

-- 1. Dados de demonstração saem do ar.
UPDATE "organizations" SET "status" = 'DRAFT', "updatedAt" = CURRENT_TIMESTAMP
WHERE "status" = 'PUBLISHED' AND ("name", "address") IN (
  ('Delegacia Especializada de Atendimento à Mulher', 'Av. Exemplo, 1200 — Centro, Macapá/AP'),
  ('Centro de Referência de Atendimento à Mulher', 'Rua Rio Juruá, 816 — Trem, Macapá/AP'),
  ('CREAS Central', 'Av. Exemplo, 780 — Santa Rita, Macapá/AP'),
  ('Defensoria Pública — Núcleo de Defesa da Mulher', 'Rua Exemplo, 310 — Centro, Macapá/AP'),
  ('CRAS Zona Norte', 'Rua Redenção, 200 — Zona Norte, Macapá/AP'),
  ('Casa da Mulher Brasileira', 'Av. Exemplo, 2000 — Belém/PA'),
  ('Ministério Público — Promotoria da Mulher', 'Rua Exemplo, 900 — Belém/PA')
);

-- 2. Fontes novas (somente se o banco já tem conteúdo).
INSERT INTO "sources" ("id", "title", "publisher", "citation", "url", "publishedAt", "updatedAt")
SELECT v.* , CURRENT_TIMESTAMP FROM (VALUES
  ('src-lei-15384', 'Lei nº 11.340/2006, com a Lei nº 15.384/2026', 'Presidência da República', 'Lei nº 15.384, de 9 de abril de 2026', 'https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15384.htm', TIMESTAMP '2026-04-10'),
  ('src-redeprotege', 'RedeProtege: funcionamento da plataforma', 'RedeProtege', NULL, NULL, NULL),
  ('src-pcap', 'Polícia Civil do Amapá: unidades especializadas', 'Governo do Estado do Amapá', NULL, 'https://policiacivil.portal.ap.gov.br/pagina/unidades-policiais/especializadas', NULL)
) AS v
WHERE EXISTS (SELECT 1 FROM "violence_types")
ON CONFLICT ("id") DO NOTHING;

-- 3. DEAM com os dados da Polícia Civil, em rascunho até a confirmação da equipe.
UPDATE "organizations" SET "address" = 'Rua São José, s/nº — Centro, Macapá/AP', "phone" = '(96) 98403-5882', "hours" = NULL, "sourceId" = 'src-pcap'
WHERE "name" = 'Delegacia Especializada de Atendimento à Mulher' AND "address" = 'Av. Exemplo, 1200 — Centro, Macapá/AP';

-- 4. Violência vicária (art. 7º, VI, incluído pela Lei nº 15.384/2026).
INSERT INTO "violence_types" ("id", "slug", "name", "legalArticle", "description", "examples", "accentColor", "orderIndex", "status", "sourceId", "updatedAt")
SELECT 'vt-vicaria', 'violencia-vicaria', 'Violência vicária', 'art. 7º, VI',
  'Violência praticada contra filhos, parentes, dependentes ou pessoas da rede de apoio da mulher, com o objetivo de atingi-la.',
  ARRAY['Agredir ou ameaçar os filhos para fazer a mulher sofrer', 'Machucar um parente para punir ou controlar a mulher', 'Atacar uma pessoa que apoia a mulher para atingi-la'],
  'var(--accent-rose)', 5, 'PUBLISHED', 'src-lei-15384', CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "violence_types")
ON CONFLICT ("slug") DO NOTHING;

-- 5. Perguntas do seed que estavam publicadas sem fonte.
UPDATE "faqs" SET "sourceId" = 'src-redeprotege'
WHERE "sourceId" IS NULL AND "question" IN (
  'A plataforma registra denúncias?', 'Preciso me cadastrar para acessar o conteúdo?',
  'O botão "Sair do site" apaga meu rastro?', 'Quem mantém as informações atualizadas?',
  'Homens e outras pessoas podem usar a plataforma?'
);
