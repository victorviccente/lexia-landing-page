# ⚖ LEXIA AI
## Plataforma de Análise Jurídica com Inteligência Artificial

**DOCUMENTO FUNDACIONAL DE PRODUTO**
PRD · Modelo de Negócio · Especificação Técnica
Versão 1.0 — 2025

*Confidencial · 2V Educação*

---

## Sumário

1. [Contexto e Oportunidade de Mercado](#1-contexto-e-oportunidade-de-mercado)
2. [Visão e Proposta de Valor](#2-visão-e-proposta-de-valor)
3. [Funcionalidades do Produto](#3-funcionalidades-do-produto)
4. [Arquitetura Técnica](#4-arquitetura-técnica)
5. [Modelo de Negócio](#5-modelo-de-negócio)
6. [Estratégia de Go-to-Market](#6-estratégia-de-go-to-market)
7. [Riscos, Desafios e Mitigações](#7-riscos-desafios-e-mitigações)
8. [Métricas de Sucesso (OKRs e KPIs)](#8-métricas-de-sucesso-okrs-e-kpis)
9. [Requisitos Legais e Compliance](#9-requisitos-legais-e-compliance)
10. [Próximos Passos e Plano de Execução](#10-próximos-passos-e-plano-de-execução)
- [Glossário](#glossário)

---

## 1. Contexto e Oportunidade de Mercado

### 1.1 O problema que a plataforma resolve

O Brasil possui o maior número de advogados por habitante do mundo — mais de 1,4 milhão de profissionais registrados na OAB em 2024. Apesar disso, o sistema jurídico brasileiro é historicamente lento, caro e opaco para quem não é especialista. Analisar um contrato simples pode custar centenas de reais; identificar riscos em documentações extensas pode levar dias; e cidadãos comuns raramente entendem seus próprios direitos e deveres.

A chegada de LLMs (Modelos de Linguagem de Grande Escala) de alta performance, aliada à capacidade de processar documentos, consultar bases de jurisprudência e gerar análises estruturadas em linguagem natural, cria uma janela única de oportunidade para construir uma plataforma que democratize e acelere o trabalho jurídico.

> **🎯 Insight Central**
> A plataforma não substitui o advogado — ela amplifica sua capacidade e torna o acesso a análises jurídicas rápidas viável para empresas e cidadãos que hoje não têm esse acesso.

---

### 1.2 Tamanho do Mercado (TAM/SAM/SOM)

| Camada | Definição | Estimativa BR 2025 |
|--------|-----------|-------------------|
| **TAM** — Mercado Total | Serviços jurídicos digitais no Brasil | R$ 12,4 bi/ano |
| **SAM** — Mercado Endereçável | Escritórios de advocacia e jurídico interno de empresas com abertura a SaaS | R$ 2,1 bi/ano |
| **SOM** — Mercado Obtível | Segmento inicial: pequenos/médios escritórios e PMEs | R$ 180 mi/ano |

---

### 1.3 Tendências que validam o timing

- Adoção acelerada de ferramentas de IA generativa por escritórios de advocacia (crescimento de 340% no uso de AI Legal Tools no Brasil entre 2022–2024).
- Regulamentação do CNJ avançando para digitalização e automação processual (Resolução CNJ 385/2023).
- Custo de APIs de LLM em queda constante: GPT-4o e Claude 3.5 Sonnet reduziram custos por token em ~70% em 2 anos.
- Aprovação do Marco Legal da IA no Brasil (PL 2338/2023) criando clareza regulatória para produtos de IA em setores regulados.
- Crescimento do segmento LegalTech no Brasil: mais de R$ 800 mi em investimentos acumulados até 2024 (fonte: Liga Ventures).

---

## 2. Visão e Proposta de Valor

### 2.1 Declaração de visão

> *"Ser a plataforma de inteligência jurídica mais utilizada por profissionais e empresas brasileiras — tornando análise de documentos, gestão de riscos contratuais e consulta jurídica tão simples quanto enviar um arquivo."*

---

### 2.2 Proposta de valor por perfil de usuário

#### Para advogados e escritórios de advocacia

- Redução de 70–80% do tempo em revisão inicial de contratos e documentos extensos.
- Geração automática de pareceres preliminares para triagem.
- Base de jurisprudência integrada com busca semântica (não apenas por palavras-chave).
- Geração de minutas baseadas em modelos validados pelo próprio escritório.
- Dashboard de gestão de risco por cliente e por tipo de matéria.

#### Para empresas (jurídico interno)

- Análise de contratos de fornecedores, parceiros e clientes com extração automática de cláusulas críticas.
- Alertas de vencimento, obrigações e penalidades extraídos automaticamente.
- Repositório centralizado de contratos com busca semântica.
- Relatórios de conformidade regulatória (LGPD, trabalhista, tributário).

#### Para cidadãos (acesso à justiça — plano Freemium)

- Upload de documentos com explicação em linguagem simples.
- "Entenda seus direitos": análise de contratos de aluguel, trabalho, serviços.
- Perguntas em linguagem natural sobre situações jurídicas cotidianas.

> **💡 Diferencial Competitivo**
> A maioria das ferramentas jurídicas de IA no Brasil opera com LLMs genéricos sem especialização. A Lexia AI será treinada/ajustada com foco em legislação brasileira, jurisprudência do STF/STJ/TRT e terminologia técnica do direito nacional — criando uma vantagem de qualidade difícil de replicar rapidamente.

---

## 3. Funcionalidades do Produto

### 3.1 MVP — Minimum Viable Product (Meses 1–4)

O MVP deve validar o core value da plataforma com o menor custo possível. Foco em um único persona (advogados e escritórios pequenos) e três funcionalidades de alto impacto.

| # | Funcionalidade | Descrição | Prioridade |
|---|---------------|-----------|-----------|
| F-01 | **Análise de Contratos** | Upload de PDF/DOCX; extração de cláusulas; identificação de riscos com nível (alto/médio/baixo); resumo executivo automático. | Crítica |
| F-02 | **Chatbot Jurídico** | Chat com contexto do documento carregado; perguntas em linguagem natural; respostas com indicação de base legal. | Crítica |
| F-03 | **Relatório de Risco** | Geração de relatório estruturado em PDF com cláusulas problemáticas, recomendações e score de risco. | Alta |
| F-04 | **Autenticação e Workspace** | Cadastro, login, gestão de documentos por cliente/caso, compartilhamento de análises. | Crítica |
| F-05 | **Histórico de Análises** | Dashboard com todas as análises realizadas, filtros e busca. | Média |

---

### 3.2 Versão 1.0 — Produto Completo (Meses 5–9)

| # | Funcionalidade | Valor Entregue |
|---|---------------|---------------|
| F-06 | **Busca Semântica de Jurisprudência** | Consulta ao banco de decisões do STF, STJ, TRTs e TJs com IA semântica. |
| F-07 | **Geração de Minutas** | Criação de contratos e peças jurídicas a partir de templates + IA. |
| F-08 | **Monitoramento de Contratos** | Alertas automáticos de vencimento, renovação e obrigações periódicas. |
| F-09 | **Comparação de Versões** | Diff inteligente entre versões de contratos com análise de mudanças de risco. |
| F-10 | **Relatórios de Conformidade** | Checklist LGPD, trabalhista, tributário aplicado ao portfólio de contratos. |
| F-11 | **API para Integração** | API REST documentada para integração com sistemas de gestão de escritórios (PJe, SAJ, Thomson Reuters). |

---

### 3.3 Roadmap futuro (Versão 2.0+)

- Fine-tuning de modelo proprietário sobre corpus jurídico brasileiro.
- Integração com tribunais via APIs oficiais (PJe, Projudi, TJSP, TJRJ).
- Módulo de peticionamento automático com IA.
- App mobile para acesso rápido e notificações.
- Marketplace de modelos de contratos validados por especialistas.

---

## 4. Arquitetura Técnica

### 4.1 Stack tecnológico recomendado

| Camada | Tecnologia | Justificativa |
|--------|-----------|--------------|
| Frontend | **Next.js 14 + Tailwind CSS** | SSR nativo, SEO, ecossistema robusto, deploy simples na Vercel. |
| Backend / API | **Node.js + Hono** | Leveza, TypeScript nativo, ótimo para APIs de streaming. |
| Banco de Dados | **PostgreSQL (Supabase)** | Relacional + Row Level Security + auth integrado. |
| Vetores / Busca Semântica | **pgvector (Supabase) ou Pinecone** | Armazena embeddings de documentos para busca semântica. |
| Storage de Arquivos | **Supabase Storage ou S3** | Upload de PDFs/DOCX com controle de acesso. |
| LLM Principal | **Claude claude-sonnet-4-20250514 (Anthropic API)** | Melhor performance em documentos longos; janela de 200k tokens. |
| LLM Secundário | **OpenAI GPT-4o** | Fallback e tarefas de extração estruturada. |
| Embeddings | **text-embedding-3-large (OpenAI)** | Alta qualidade para busca semântica jurídica. |
| Fila de Processamento | **BullMQ + Redis** | Processamento assíncrono de documentos longos. |
| Autenticação | **Supabase Auth** | OAuth, Magic Link, MFA integrado. |
| Deploy / Infra | **Vercel (frontend) + EasyPanel (backend)** | Zero-config deploy; custo inicial baixo. |
| Monitoramento | **Sentry + PostHog** | Erros e analytics de produto. |

---

### 4.2 Fluxo de análise de documentos

1. Usuário faz upload do documento (PDF ou DOCX) via frontend.
2. Backend valida o arquivo e faz upload para Storage (S3/Supabase).
3. Job é adicionado à fila BullMQ: `analyze_document`.
4. Worker extrai texto do PDF (pdfjs ou pypdf) / DOCX (mammoth).
5. Texto é chunked em blocos de ~3.000 tokens com overlap de 200 tokens.
6. Embeddings gerados para cada chunk e salvos no banco vetorial (pgvector).
7. Prompt de análise completo enviado ao Claude com o documento inteiro (ou por partes se > 150k tokens).
8. Resposta estruturada (JSON) é parseada: cláusulas críticas, score de risco, resumo.
9. Resultado salvo no banco de dados e notificação enviada ao usuário.
10. Frontend exibe a análise interativa com highlighting no documento original.

---

### 4.3 Estrutura do Banco de Dados

| Tabela | Campos Principais | Descrição |
|--------|------------------|-----------|
| `users` | id, email, name, plan, created_at | Usuários da plataforma. |
| `organizations` | id, name, plan, seats, owner_id | Escritórios ou empresas com múltiplos usuários. |
| `documents` | id, user_id, org_id, name, storage_path, type, status | Documentos enviados. |
| `analyses` | id, document_id, status, risk_score, summary, clauses_json, created_at | Resultado de análise por documento. |
| `clauses` | id, analysis_id, text, risk_level, category, recommendation | Cláusulas extraídas com metadados. |
| `document_chunks` | id, document_id, chunk_index, text, embedding vector(1536) | Chunks para busca semântica. |
| `conversations` | id, document_id, user_id, messages_json | Histórico de chat sobre documento. |
| `reports` | id, analysis_id, pdf_path, generated_at | Relatórios PDF gerados. |

---

### 4.4 Segurança e Conformidade

- Todos os dados em trânsito criptografados via TLS 1.3.
- Dados em repouso criptografados no storage (AES-256).
- Row Level Security (RLS) no Supabase: cada usuário só acessa seus próprios dados.
- Documentos processados via Anthropic API com zero data retention habilitado.
- LGPD: política de privacidade, consentimento explícito, direito de exclusão de dados.
- Logs de auditoria para todas as ações sobre documentos sensíveis.
- Autenticação com MFA disponível para planos corporativos.

---

## 5. Modelo de Negócio

### 5.1 Estrutura de Planos (Freemium + Assinatura)

| Plano | Público-Alvo | Preço/mês | Limites | Funcionalidades |
|-------|-------------|----------|---------|----------------|
| **Free** | Cidadãos / teste | R$ 0 | 3 análises/mês, 5 pág. máx. | Análise básica, chat limitado, sem relatório PDF. |
| **Starter** | Advogados autônomos | R$ 97 | 20 análises/mês, 50 pág. | Análise completa, chat ilimitado, relatório PDF, histórico. |
| **Professional** | Pequenos escritórios | R$ 297 | 100 análises/mês, 200 pág. | Tudo do Starter + geração de minutas, busca jurisprudência, 3 usuários. |
| **Business** | Escritórios médios / empresas | R$ 897 | Ilimitado, até 500 pág. | Tudo do Professional + API, 10 usuários, monitoramento contratos, relatórios conformidade. |
| **Enterprise** | Grandes escritórios / corporativo | Sob consulta | Customizado | Tudo + SSO, SLA, fine-tuning, integração PJe, suporte dedicado. |

---

### 5.2 Projeções Financeiras — Cenário Base

| Período | Usuários Pagantes | ARPU Médio | MRR Estimado | ARR Estimado |
|---------|------------------|-----------|-------------|-------------|
| Mês 3 (MVP lançado) | 50 | R$ 197 | R$ 9.850 | R$ 118.200 |
| Mês 6 | 200 | R$ 220 | R$ 44.000 | R$ 528.000 |
| Mês 12 | 600 | R$ 260 | R$ 156.000 | R$ 1.872.000 |
| Mês 18 | 1.500 | R$ 290 | R$ 435.000 | R$ 5.220.000 |
| Mês 24 | 3.000 | R$ 320 | R$ 960.000 | R$ 11.520.000 |

---

### 5.3 Estrutura de Custos

#### Custos Variáveis (por análise)

| Componente | Custo Estimado | Observação |
|-----------|---------------|-----------|
| Claude claude-sonnet-4-20250514 (input) | ~R$ 0,04 por 1k tokens | Contrato de ~10 pág. ≈ 5.000 tokens. |
| Claude claude-sonnet-4-20250514 (output) | ~R$ 0,20 por 1k tokens | Análise completa ≈ 2.000 tokens output. |
| Embeddings (text-embedding-3-large) | ~R$ 0,003 por análise | Custo negligível. |
| Storage / processamento | ~R$ 0,01 por documento | S3 / Supabase Storage. |
| **Custo total por análise** | **≈ R$ 0,45 a R$ 1,20** | Varia com tamanho do documento. |

#### Custos Fixos Mensais (Fase MVP)

| Item | Custo/mês Estimado |
|------|------------------|
| Infraestrutura (Vercel Pro + EasyPanel + Supabase) | R$ 400–600 |
| Ferramentas de desenvolvimento e monitoramento | R$ 200–400 |
| APIs externas (fallback OpenAI, serviços de email) | R$ 150–300 |
| **Total Infra (MVP)** | **R$ 750–1.300/mês** |

> **📊 Break-even Estimado**
> Com ARPU médio de R$ 200 e custo variável de R$ 1 por análise (média de 3 análises/mês por usuário), o break-even operacional é atingido com aproximadamente 8–10 clientes pagantes no plano Professional ou equivalente.

---

## 6. Estratégia de Go-to-Market

### 6.1 Posicionamento

> *"Lexia AI é a plataforma de análise jurídica com IA mais acessível e precisa para o mercado brasileiro — construída especificamente para o direito nacional, não adaptada de ferramentas estrangeiras."*

---

### 6.2 Canais de Aquisição

#### Canais Orgânicos (custo baixo, efeito de médio prazo)

- Blog com conteúdo SEO focado em dúvidas jurídicas comuns e análise de legislação.
- Canal no YouTube com tutoriais de uso da plataforma e conteúdo educativo jurídico.
- LinkedIn como canal principal para atingir advogados e gestores jurídicos.
- Comunidades de advogados no WhatsApp e grupos OAB seccional.

#### Canais de Parceria (custo médio, tração rápida)

- Parceria com cursos de direito e OAB para oferecer licenças acadêmicas.
- Programa de afiliados para advogados (comissão recorrente por indicação).
- Integração com softwares de gestão de escritório populares no Brasil (AdvWin, Astrea, Migalhas).

#### Canais Pagos (ativação inicial)

- Google Ads focado em termos de alta intenção: "analisar contrato IA", "revisar contrato automaticamente".
- LinkedIn Ads segmentado por cargo (advogado, gerente jurídico) e setor.

---

### 6.3 Estratégia de Lançamento — 90 Dias

| Fase | Período | Objetivo | Ações Principais |
|------|---------|---------|-----------------|
| **Pré-lançamento** | Dias 1–30 | Construir lista de early adopters | Landing page, lista de espera, conteúdo no LinkedIn, convite a 20 advogados para beta fechado. |
| **Beta Fechado** | Dias 31–60 | 20–50 usuários testando ativamente | Feedback intensivo, ajustes de UX, depoimentos, casos de uso documentados. |
| **Lançamento Público** | Dias 61–90 | Primeiros 100 usuários pagantes | Product Hunt, press release, live LinkedIn, promoção de lançamento (30% off 3 meses). |

---

## 7. Riscos, Desafios e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|-------------|---------|----------|
| Alucinações do modelo (erros na análise jurídica) | Alta | Alto | Disclaimer claro de "não constitui aconselhamento jurídico"; humano no loop para decisões críticas; fine-tuning com corpus validado. |
| Regulamentação OAB restritiva para IA jurídica | Média | Alto | Posicionamento como "ferramenta de suporte"; engajamento proativo com grupos de trabalho do CNJ. |
| Concorrência de players internacionais (Harvey, Clio) | Média | Médio | Especialização em direito brasileiro; preço localizado; suporte em português; integrações com sistemas locais. |
| Custo de API crescendo com escala | Baixa | Médio | Cache de análises similares; fine-tuning de modelo menor para tarefas repetitivas; negociação de volume com Anthropic. |
| Vazamento ou exposição de documentos sensíveis | Baixa | Muito Alto | Zero data retention na API; criptografia end-to-end; auditoria de segurança antes do lançamento; seguro cyber. |
| Baixa adoção por resistência cultural | Média | Médio | Educação de mercado; provas de valor com casos concretos; trial gratuito generoso; casos de uso de baixo risco primeiro. |

---

## 8. Métricas de Sucesso (OKRs e KPIs)

### 8.1 OKRs para os primeiros 12 meses

#### Objetivo 1 — Validar Product-Market Fit
- **KR1:** NPS (Net Promoter Score) ≥ 50 após 90 dias de produto no ar.
- **KR2:** ≥ 40% dos usuários free convertem para plano pago em 30 dias.
- **KR3:** Churn mensal ≤ 5% nos planos pagos.

#### Objetivo 2 — Crescimento de Receita
- **KR1:** Atingir MRR de R$ 50.000 em 6 meses.
- **KR2:** Atingir MRR de R$ 150.000 em 12 meses.
- **KR3:** LTV:CAC ratio ≥ 3:1 ao final do primeiro ano.

#### Objetivo 3 — Qualidade do Produto
- **KR1:** Tempo médio de análise de contrato ≤ 45 segundos (95° percentil).
- **KR2:** Taxa de satisfação com análise ≥ 85% (avaliação pós-análise).
- **KR3:** Uptime ≥ 99,5% mensal.

---

### 8.2 Dashboard de Métricas Operacionais

| Métrica | Frequência | Meta Mês 6 | Meta Mês 12 |
|---------|-----------|-----------|------------|
| MRR | Diário | R$ 50k | R$ 150k |
| Novos usuários/semana | Semanal | 80 | 200 |
| Análises realizadas/mês | Semanal | 2.000 | 8.000 |
| Churn rate mensal | Mensal | < 5% | < 3% |
| NPS | Mensal | ≥ 45 | ≥ 55 |
| Latência média de análise | Tempo real | < 60s | < 45s |
| Custo por análise (IA + infra) | Semanal | < R$ 1,50 | < R$ 1,00 |

---

## 9. Requisitos Legais e Compliance

### 9.1 Marco regulatório relevante

- **LGPD** (Lei 13.709/2018): tratamento de dados pessoais e sensíveis contidos nos documentos analisados.
- **Marco Legal da IA** (PL 2338/2023): classificação de sistemas de IA de alto risco e obrigações de transparência.
- **Estatuto da OAB** (Lei 8.906/1994): limitações sobre o que pode ser oferecido como "serviço jurídico" sem registro na OAB.
- **Resolução CNJ 385/2023**: uso de IA em processos judiciais — referência para integração futura com tribunais.

---

### 9.2 Medidas obrigatórias antes do lançamento

1. Redigir Termos de Uso deixando claro que a plataforma é uma ferramenta de suporte, não aconselhamento jurídico.
2. Contratar DPO (Data Protection Officer) ou serviço de DPO as a Service para compliance LGPD.
3. Implementar Política de Privacidade transparente com base legal para tratamento de dados.
4. Incluir disclaimer em todas as análises geradas: *"Esta análise é produzida por IA e não substitui a consulta com advogado habilitado."*
5. Estabelecer contrato de processamento de dados (DPA) com todos os fornecedores de IA (Anthropic, OpenAI).
6. Realizar pentest (teste de invasão) antes do lançamento público.

---

## 10. Próximos Passos e Plano de Execução

### Sprint 0 — Fundação (Semanas 1–2)

1. Definir nome, marca e registro de domínio.
2. Criar conta Anthropic API (plano de produção) e OpenAI API.
3. Configurar repositório GitHub, Supabase project e Vercel project.
4. Prototipar wireframes das telas principais no Figma ou Lovable.
5. Montar advisory board com 2–3 advogados parceiros para validação contínua.

### Sprint 1–2 — MVP Core (Semanas 3–6)

1. Implementar autenticação (Supabase Auth) e CRUD básico de documentos.
2. Pipeline de extração de texto de PDF/DOCX.
3. Integração com Anthropic API — prompt de análise de contrato v1.
4. Chunking + geração de embeddings + armazenamento em pgvector.
5. Interface básica: upload, visualização de análise, score de risco.

### Sprint 3–4 — Chat e Relatórios (Semanas 7–10)

1. Chatbot contextual sobre o documento (RAG com pgvector).
2. Geração de relatório PDF com análise estruturada.
3. Dashboard de histórico de análises.
4. Onboarding guiado para novos usuários.

### Sprint 5 — Billing e Preparação para Lançamento (Semanas 11–14)

1. Integração com Stripe (planos, trial, cobrança recorrente).
2. Implementar limites por plano (rate limiting, quotas).
3. Segurança: auditoria, pentest básico, revisão de RLS.
4. Landing page pública + blog + SEO inicial.
5. Beta fechado com 20 advogados parceiros.

> **🚀 Recomendação Final**
> Comece o MVP usando Lovable para montar a interface rapidamente, conectando à Anthropic API e ao Supabase. Valide o fluxo completo (upload → análise → chat → relatório) com 5 documentos reais antes de convidar os primeiros beta testers. A velocidade de feedback nos primeiros 30 dias vale mais do que a perfeição técnica inicial.

---

## Glossário

| Termo | Definição |
|-------|-----------|
| **LLM** (Large Language Model) | Modelo de linguagem de grande escala — tipo de IA generativa treinada em enormes volumes de texto. Ex: GPT-4, Claude. |
| **RAG** (Retrieval-Augmented Generation) | Técnica que combina busca semântica em base de conhecimento com geração de texto por LLM. Permite respostas baseadas em documentos específicos. |
| **Embedding** | Representação vetorial numérica de texto que captura seu significado semântico. Permite busca por similaridade conceitual, não apenas por palavras-chave. |
| **pgvector** | Extensão do PostgreSQL que adiciona suporte a armazenamento e busca de vetores. Permite implementar RAG dentro do próprio banco de dados. |
| **Chunking** | Processo de dividir documentos longos em pedaços menores para processamento por LLMs com limite de contexto. |
| **Fine-tuning** | Processo de treinar adicionalmente um modelo pré-existente com dados específicos para melhorar performance em um domínio particular. |
| **MRR** (Monthly Recurring Revenue) | Receita mensal recorrente — métrica principal de saúde financeira de um SaaS. |
| **ARPU** (Average Revenue Per User) | Receita média por usuário — indica quanto cada cliente gera em média por período. |
| **Churn** | Taxa de cancelamento de assinaturas em determinado período. Churn alto compromete o crescimento do SaaS. |
| **LTV** (Lifetime Value) | Valor total que um cliente gera durante todo o período como assinante. |
| **CAC** (Customer Acquisition Cost) | Custo total para adquirir um novo cliente pagante. |
| **TAM/SAM/SOM** | Total Addressable Market / Serviceable Addressable Market / Serviceable Obtainable Market — camadas de tamanho de mercado. |
| **NPS** (Net Promoter Score) | Métrica de satisfação e lealdade de clientes (escala de -100 a +100). |
| **Zero Data Retention** | Configuração da API da Anthropic que garante que os dados enviados não sejam usados para treinamento e são descartados imediatamente. |
| **RLS** (Row Level Security) | Recurso do PostgreSQL/Supabase que controla acesso a dados no nível de linha — cada usuário só vê seus próprios registros. |

---

*© 2025 2V Educação — Todos os direitos reservados. Documento confidencial.*