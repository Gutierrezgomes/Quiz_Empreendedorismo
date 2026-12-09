const QUESTIONS = [
  {
    id: 1,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Na proposta da equipe de Estratégia, qual sequência lógica conecta as cinco ferramentas utilizadas no ciclo de gestão?",
    options: [
      "ROI → KPI → OKR → GUT → SWOT",
      "SWOT → GUT → OKR → KPI → ROI",
      "OKR → SWOT → ROI → GUT → KPI",
      "GUT → ROI → SWOT → KPI → OKR"
    ],
    answer: 1,
    rationale: "A SWOT mostra onde a empresa está, a GUT decide o que atacar primeiro, o OKR define aonde chegar, o KPI mede o caminho e o ROI comprova se valeu a pena."
  },
  {
    id: 2,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "De acordo com o Quadro 5 (Matriz SWOT da ConectaTech), qual elemento é classificado como uma Força (fator interno positivo)?",
    options: [
      "Pequenas e médias empresas digitalizando a gestão",
      "Receita recorrente com contratos de suporte",
      "Conhecimento interno para construir as próprias ferramentas e equipe técnica de 35 pessoas",
      "Ferramentas de BI e automação de baixo custo"
    ],
    answer: 2,
    rationale: "No Quadro 5, equipe técnica grande (35 pessoas), portfólio amplo, time de suporte dedicado e conhecimento interno para construir ferramentas são Forças internas."
  },
  {
    id: 3,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Qual recomendação estratégica resulta da leitura cruzada da Matriz SWOT elaborada pela equipe de Estratégia?",
    options: [
      "Usar a força da equipe técnica interna para construir uma ferramenta de gestão e corrigir as fraquezas de falta de dados e foco",
      "Terceirizar todo o desenvolvimento para reduzir o quadro de 35 desenvolvedores",
      "Eliminar o portfólio de ERP e atuar exclusivamente com suporte telefônico",
      "Aumentar o preço dos contratos antigos sem melhorar o suporte"
    ],
    answer: 0,
    rationale: "A leitura da SWOT recomenda usar as forças internas (equipe técnica capaz) para corrigir as fraquezas (falta de dados e foco), construindo internamente uma ferramenta de gestão."
  },
  {
    id: 4,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "No Quadro 6 (Priorização pela Matriz GUT), qual é a ordem correta de pontuação dos problemas avaliados pela equipe de Estratégia?",
    options: [
      "1º Custos (125); 2º Atrasos (100); 3º Suporte (64); 4º Indicadores (60); 5º Desmotivação (48)",
      "1º Suporte (125); 2º Atrasos (100) e Falta de indicadores (100); 4º Comunicação (64); 5º Desmotivação (60); 6º Custos (48)",
      "1º Comunicação (125); 2º Desmotivação (100); 3º Custos (100); 4º Suporte (64); 5º Atrasos (48)",
      "1º Falta de indicadores (125); 2º Custos (100); 3º Comunicação (64); 4º Suporte (60); 5º Atrasos (48)"
    ],
    answer: 1,
    rationale: "Na Matriz GUT (G × U × T): Suporte = 5×5×5 (125), Atrasos = 5×5×4 (100), Falta de indicadores = 5×4×5 (100), Comunicação = 4×4×4 (64), Desmotivação = 4×3×5 (60) e Custos = 4×3×4 (48)."
  },
  {
    id: 5,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Na justificativa da Matriz GUT, por que o plano de ação começa atacando suporte, prazos e falta de indicadores, deixando 'custos operacionais subindo' (48 pontos) por último?",
    options: [
      "Porque o departamento financeiro não participa dos rituais de gestão",
      "Porque os custos operacionais estão estáveis e não exigem atenção",
      "Porque indicadores são a causa-raiz que permite comprovar melhorias, e grande parte dos custos vem dos atrasos e do retrabalho",
      "Porque a Matriz GUT proíbe priorizar problemas financeiros"
    ],
    answer: 2,
    rationale: "Sem indicadores nenhuma melhoria pode ser comprovada, e grande parte do aumento de custos decorre dos atrasos e do retrabalho; ao atacá-los primeiro, os custos caem junto."
  },
  {
    id: 6,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Segundo a seção de Estratégia, como se diferenciam e se articulam os conceitos de KPI e OKR?",
    options: [
      "O KPI funciona como um termômetro permanente de monitoramento, enquanto o OKR é uma meta de mudança com prazo definido cujos KRs são acompanhados pelos KPIs",
      "O OKR é medido continuamente sem prazo final, enquanto o KPI vale apenas para um trimestre",
      "O KPI aplica-se somente a finanças, enquanto o OKR aplica-se exclusivamente a recursos humanos",
      "Ambos são sinônimos exatos e substituem o planejamento estratégico"
    ],
    answer: 0,
    rationale: "O KPI é um indicador permanente (ex.: tempo médio de resposta), enquanto o OKR estabelece uma meta de transformação com prazo (ex.: reduzir para 4 horas até o fim do trimestre)."
  },
  {
    id: 7,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "No Quadro 7 (OKRs da empresa para o primeiro trimestre), quais são os três Resultados-Chave (KRs) vinculados ao Objetivo 1 ('Transformar o suporte em diferencial da ConectaTech')?",
    options: [
      "Projetos no prazo em 80%, redução de 40% no atraso médio e 100% com cronograma",
      "CSAT ≥ 85%, tempo de primeira resposta ≤ 4 horas úteis e resolução de 70% dos chamados no primeiro contato",
      "Redução de 15% no custo operacional, ROI em investimentos > R$ 20 mil e 100% no ritual mensal",
      "NPS de 50 pontos, churn de 8% ao ano e eNPS acima de zero"
    ],
    answer: 1,
    rationale: "Os três KRs do Objetivo 1 são: KR 1.1 (CSAT ≥ 85%), KR 1.2 (tempo de primeira resposta ≤ 4h úteis) e KR 1.3 (70% dos chamados resolvidos no primeiro contato)."
  },
  {
    id: 8,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "No Quadro 7 (OKRs do primeiro trimestre), qual Resultado-Chave pertence ao Objetivo 3 ('Crescer com eficiência e decisões baseadas em dados')?",
    options: [
      "Resolver 70% dos chamados no primeiro contato",
      "Aumentar para 80% a parcela de projetos entregues no prazo",
      "Reduzir em 40% o atraso médio dos projetos",
      "Calcular o ROI de 100% dos investimentos acima de R$ 20 mil antes da aprovação"
    ],
    answer: 3,
    rationale: "O Objetivo 3 reúne KR 3.1 (−15% custo operacional por projeto), KR 3.2 (calcular ROI de 100% dos investimentos acima de R$ 20 mil) e KR 3.3 (100% dos departamentos no ritual mensal)."
  },
  {
    id: 9,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Segundo o Quadro 8 (Desdobramento dos OKRs por departamento), qual regra operacional o setor Comercial e Marketing deve seguir para evitar atrasos nos projetos?",
    options: [
      "Aprovar o Orçamento Base Zero antes de assinar contratos",
      "Só fechar prazos com o cronograma validado por Tecnologia e coletar a satisfação pós-venda",
      "Construir o sistema Radar ConectaTech em conjunto com o suporte",
      "Conduzir os rituais semanais de check-in dos KRs de todos os setores"
    ],
    answer: 1,
    rationale: "No Quadro 8, Comercial e Marketing só fecha prazos com cronograma validado por Tecnologia e coleta a satisfação pós-venda."
  },
  {
    id: 10,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Qual é a cadência completa dos rituais de gestão definidos pela equipe de Estratégia?",
    options: [
      "Diário (SWOT), Semanal (ROI), Mensal (OKRs) e Anual (KPIs)",
      "Quinzenal (GUT), Mensal (SWOT), Semestral (OKRs) e Anual (KPIs)",
      "Semanal (30 min por área para KRs), Mensal (1h com lideranças para KPIs e GUT), Trimestral (fechamento de OKRs com nota de 0 a 1) e Semestral (revisão da SWOT)",
      "Mensal (check-in de KRs), Trimestral (SWOT) e Anual (Matriz GUT)"
    ],
    answer: 2,
    rationale: "A seção 3.3 estabelece: Semanal (30 min por área), Mensal (1h com lideranças para KPIs e GUT), Trimestral (fechamento de OKRs com nota 0 a 1) e Semestral (revisão da SWOT)."
  },
  {
    id: 11,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Como funciona o critério de avaliação e o sistema de semáforo dos OKRs proposto pela equipe de Estratégia ao final de 6 meses?",
    options: [
      "Considera sucesso quando ≥ 70% dos KRs atingem nota ≥ 0,7; no semáforo, verde está na meta, amarelo está fora mas melhorando, e vermelho está fora e piorando (vai para a GUT)",
      "Exige 100% dos KRs com nota 1,0; resultados amarelos são descartados do sistema",
      "Considera sucesso com 50% dos KRs atingidos; resultados verdes voltam para a Matriz GUT",
      "Avalia apenas o faturamento bruto, sem notas individuais por KR"
    ],
    answer: 0,
    rationale: "Na seção 10.1, o sucesso exige ≥ 70% dos KRs com nota ≥ 0,7; verde = na meta, amarelo = fora da meta mas melhorando, vermelho = fora da meta e piorando (retorna à Matriz GUT)."
  },
  {
    id: 12,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Na Tabela 6 (Investimento e retorno esperado da proposta de Estratégia em 12 meses), qual é a composição detalhada do investimento total de R$ 75.000?",
    options: [
      "R$ 40.000 em licenças de ERP, R$ 20.000 em anúncios e R$ 15.000 em consultoria externa",
      "R$ 60.000 em desenvolvimento interno do sistema, R$ 6.000 em infraestrutura em nuvem/banco e R$ 9.000 em oficinas de OKR e treinamento",
      "R$ 50.000 em servidores físicos, R$ 15.000 em equipamentos e R$ 10.000 em viagens",
      "R$ 75.000 integralmente destinados à contratação de novos analistas de suporte"
    ],
    answer: 1,
    rationale: "A Tabela 6 detalha: desenvolvimento interno (2 devs × 3 meses × R$ 10 mil = R$ 60.000), nuvem/banco (R$ 500/mês = R$ 6.000) e oficinas/treinamento dos 100 colaboradores (R$ 9.000)."
  },
  {
    id: 13,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Considerando o investimento de R$ 75.000 e o retorno esperado de R$ 180.000 em 12 meses na proposta de Estratégia (Tabela 6), qual é o ROI e em quantos meses o investimento se paga (payback)?",
    options: [
      "ROI de 240% e payback de 3 meses",
      "ROI de 105% e payback de 7,5 meses",
      "ROI de 140% e payback de 5 meses",
      "ROI de 75% e payback de 12 meses"
    ],
    answer: 2,
    rationale: "ROI = (180.000 − 75.000) ÷ 75.000 × 100 = 140%. Com retorno médio de R$ 15.000/mês (180.000 ÷ 12), os R$ 75.000 se pagam em 5 meses."
  },
  {
    id: 14,
    pillar: "estrategia",
    pillarLabel: "1. Pilar Estratégia",
    question: "Na Tabela 6, qual fonte de ganho responde por metade (R$ 90.000) de todo o retorno financeiro projetado pela equipe de Estratégia?",
    options: [
      "Clientes retidos ao evitar o cancelamento de 3 contratos de suporte de R$ 2.500/mês",
      "Redução de custos operacionais com horas extras e desperdícios",
      "Economia com multas contratuais por atraso de projetos",
      "Venda de licenças de Power BI para clientes externos"
    ],
    answer: 0,
    rationale: "Na Tabela 6, evitar o cancelamento de 3 contratos de suporte de R$ 2.500/mês por 12 meses gera R$ 90.000, somando-se a R$ 60.000 (menos retrabalho/multas) e R$ 30.000 (horas extras)."
  },
  {
    id: 15,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No programa 'Pessoas Conectadas', qual é a frequência, a duração e a pauta mínima das reuniões 1:1 propostas?",
    options: [
      "Mensal, de 60 minutos, focada apenas na revisão salarial",
      "Quinzenal, de 20 a 30 minutos, com pauta mínima sobre conquistas, obstáculos, necessidades de apoio e compromissos",
      "Semanal, de 15 minutos, conduzida em grupo por departamento",
      "Trimestral, de 45 minutos, exclusiva para os líderes de área"
    ],
    answer: 1,
    rationale: "A seção 4.1 define reuniões quinzenais de 20 a 30 minutos entre líder e colaborador, com pauta mínima: conquistas, obstáculos, necessidades de apoio e compromissos."
  },
  {
    id: 16,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "Quais são os quatro componentes que estruturam o diálogo na Comunicação Não Violenta (CNV) aplicada na ConectaTech?",
    options: [
      "Observação, Sentimentos, Necessidades e Pedido",
      "Planejar, Executar, Verificar e Agir",
      "Gravidade, Urgência, Tendência e Impacto",
      "Escuta, Julgamento, Punição e Acordo"
    ],
    answer: 0,
    rationale: "Conforme Rosenberg (2006) citado na seção 4.2, a CNV estrutura-se em Observação (fatos sem julgamento), Sentimentos, Necessidades e Pedido (ações concretas e viáveis)."
  },
  {
    id: 17,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "Sobre a aplicação da Comunicação Não Violenta (CNV) na ConectaTech, qual ressalva formal é feita no relatório?",
    options: [
      "A CNV deve ser aplicada apenas por escrito via e-mail",
      "A CNV restringe-se às reuniões entre diretores e clientes",
      "A CNV não substitui processos formais para apuração de assédio, discriminação ou infrações",
      "A CNV elimina a necessidade de acordos de repasse de chamados"
    ],
    answer: 2,
    rationale: "A seção 4.2 afirma explicitamente que a CNV não substitui processos formais para apuração de assédio, discriminação ou infrações."
  },
  {
    id: 18,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "Na proposta de Feedback 360° da ConectaTech, quais critérios são avaliados no ciclo-piloto e qual finalidade o instrumento deve ter?",
    options: [
      "Apenas metas financeiras individuais, servindo para definir demissões semestrais",
      "Critérios comportamentais (comunicação, colaboração, responsabilidade por entregas e solução de problemas), orientando o desenvolvimento sem exposição ou punição",
      "Exclusivamente assiduidade e pontualidade, substituindo o controle de ponto",
      "Avaliação feita apenas pelo diretor-geral, sem autoavaliação nem pares"
    ],
    answer: 1,
    rationale: "A seção 4.3 propõe um ciclo-piloto com comunicação, colaboração, responsabilidade por entregas e solução de problemas, orientando o desenvolvimento sem exposição ou punição."
  },
  {
    id: 19,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No Plano de Desenvolvimento Individual (PDI) da ConectaTech, qual exemplo prático é apresentado para ilustrar uma meta construída segundo o critério SMART?",
    options: [
      "Aumentar as vendas da empresa em 50% em um ano",
      "Aprender três linguagens de programação diferentes em uma semana",
      "Reduzir em 20% os custos fixos do departamento financeiro",
      "Melhorar a documentação técnica de um profissional de suporte em 60 dias, com treinamento, revisão de modelos e acompanhamento semanal de amostra"
    ],
    answer: 3,
    rationale: "Na seção 4.4, o exemplo de meta SMART é melhorar a documentação técnica de um profissional de suporte em 60 dias, com treinamento, revisão de modelos e acompanhamento semanal."
  },
  {
    id: 20,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "Segundo a seção 4.5 (Experiência do Colaborador — EX), quais são os três ambientes cuja interação determina a experiência do profissional na empresa?",
    options: [
      "Financeiro, comercial e operacional",
      "Cultural, tecnológico e físico",
      "Interno, externo e macroeconômico",
      "Estratégico, tático e operacional"
    ],
    answer: 1,
    rationale: "Citando Morgan (2017), a seção 4.5 descreve a Experiência do Colaborador como resultado da interação entre os ambientes cultural, tecnológico e físico."
  },
  {
    id: 21,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No Quadro 9 (Ações propostas e responsabilidades do programa 'Pessoas Conectadas'), quem são os responsáveis principais e qual é a entrega esperada para 'Formalizar PDIs'?",
    options: [
      "Responsáveis: gestores e colaboradores; Entrega: planos com metas e prazos",
      "Responsável: apenas RH; Entrega: painel agregado de clima",
      "Responsável: diretoria; Entrega: padrões de comunicação compartilhados",
      "Responsáveis: líderes de área; Entrega: relatórios anônimos de 360°"
    ],
    answer: 0,
    rationale: "No Quadro 9, a ação 'Formalizar PDIs' tem como responsáveis principais gestores e colaboradores, com entrega esperada de planos com metas e prazos."
  },
  {
    id: 22,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "De acordo com o Quadro 10 (Relação entre os problemas informados e as ferramentas de Pessoas e Cultura), quais ferramentas atuam diretamente sobre a 'Desmotivação dos colaboradores'?",
    options: [
      "CNV e Feedback 360°",
      "Apenas encontro mensal Suporte–Desenvolvimento",
      "EX, 1:1 e PDI",
      "Somente pesquisa de clima anual"
    ],
    answer: 2,
    rationale: "No Quadro 10, 'Desmotivação dos colaboradores' é tratada por EX, 1:1 e PDI, visando ouvir, reconhecer e oferecer perspectiva de crescimento profissional."
  },
  {
    id: 23,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No Quadro 10, como o Plano de Desenvolvimento Individual (PDI) contribui para o problema 'Aumento dos custos operacionais'?",
    options: [
      "Elimina diretamente todas as despesas fixas do departamento financeiro",
      "Tem efeito indireto ao reduzir o retrabalho causado por lacunas de competência",
      "Substitui o Orçamento Base Zero nas aprovações de compra",
      "Corta o orçamento de treinamento e capacitação pela metade"
    ],
    answer: 1,
    rationale: "O Quadro 10 especifica que o PDI tem efeito indireto nos custos ao reduzir o retrabalho causado por lacunas de competência, cabendo o tratamento direto a outras equipes."
  },
  {
    id: 24,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "Qual rito interdepartamental específico a equipe de Pessoas e Cultura propõe para reduzir falhas de repasse e incidentes recorrentes entre áreas técnicas?",
    options: [
      "Encontro mensal entre representantes de Suporte e Desenvolvimento para revisar incidentes recorrentes e definir responsáveis",
      "Reunião diária de 2 horas envolvendo todos os 100 colaboradores",
      "Avaliação semestral aplicada apenas pelo departamento comercial",
      "Auditoria trimestral conduzida por consultores externos"
    ],
    answer: 0,
    rationale: "Na seção 4.6, propõe-se um encontro mensal entre representantes de Suporte e Desenvolvimento para revisar incidentes recorrentes, identificar falhas de repasse e definir responsáveis."
  },
  {
    id: 25,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No Quadro 22 (Indicadores e metas), quais metas quantitativas foram definidas pela equipe de Pessoas e Cultura para 1:1, PDI e Feedback 360°?",
    options: [
      "Cumprimento de 1:1 ≥ 50%, cobertura de PDIs ≥ 60% e participação no Feedback 360° ≥ 70%",
      "Cumprimento de 1:1 ≥ 100%, cobertura de PDIs ≥ 50% e participação no Feedback 360° ≥ 100%",
      "Cumprimento de 1:1 ≥ 90%, cobertura de PDIs ≥ 90% e participação no Feedback 360° ≥ 85%",
      "Cumprimento de 1:1 ≥ 75%, cobertura de PDIs ≥ 80% e participação no Feedback 360° ≥ 60%"
    ],
    answer: 2,
    rationale: "No Quadro 22, Pessoas e Cultura define: cumprimento de 1:1 ≥ 90%, cobertura de PDIs ≥ 90%, participação no Feedback 360° ≥ 85%, satisfação interna ≥ 85% e conflitos formais −30%."
  },
  {
    id: 26,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No Apêndice A (Questionário de Clima), qual regra de privacidade impede a identificação individual dos colaboradores na divulgação dos resultados?",
    options: [
      "As respostas são destruídas imediatamente sem gerar estatísticas por setor",
      "Os resultados são divulgados apenas de forma agregada por departamento, sem recortes com menos de cinco respondentes",
      "O questionário é respondido em urnas físicas sem registro digital",
      "Apenas o diretor-presidente tem acesso às respostas individuais identificadas"
    ],
    answer: 1,
    rationale: "O Apêndice A determina que a participação é voluntária e anônima, com resultados apresentados apenas de forma agregada por departamento e sem recortes com menos de 5 respondentes."
  },
  {
    id: 27,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "No Quadro A.1 (Afirmações da pesquisa de clima), a afirmação 'Tenho oportunidades reais de aprendizagem e capacitação' pertence a qual dimensão avaliada?",
    options: [
      "Reuniões 1:1",
      "Comunicação (CNV)",
      "Experiência (EX)",
      "Desenvolvimento (PDI)"
    ],
    answer: 3,
    rationale: "No Quadro A.1, as afirmações 8 ('Tenho oportunidades reais de aprendizagem e capacitação') e 9 ('Vejo possibilidades de crescimento profissional') avaliam Desenvolvimento (PDI)."
  },
  {
    id: 28,
    pillar: "pessoas",
    pillarLabel: "2. Pilar Pessoas e Cultura",
    question: "Por que o relatório cita as diretrizes do CIPD (2026) na seção de Experiência do Colaborador (EX)?",
    options: [
      "Para enfatizar que dar voz ao colaborador exige comunicar os achados da pesquisa e executar ações concretas sobre eles",
      "Para justificar a substituição das pesquisas internas por avaliações de clientes externos",
      "Para recomendar que pesquisas de clima sejam aplicadas apenas a cada cinco anos",
      "Para defender que feedbacks negativos sejam mantidos em sigilo pela diretoria sem retorno à equipe"
    ],
    answer: 0,
    rationale: "Na seção 4.5, o CIPD (2026) é citado para destacar que permitir que colaboradores expressem opiniões exige comunicar os achados e executar ações concretas."
  },
  {
    id: 29,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Quais são as regras estabelecidas pela equipe de Crescimento e Eficiência para as reuniões semanais de Kaizen nos departamentos?",
    options: [
      "Duração de 1 hora, liderada sempre pelo diretor financeiro, avaliando dez problemas simultâneos",
      "Duração máxima de 15 minutos com hora marcada, facilitador em rodízio, foco em um desperdício por vez, responsável/prazo definidos e nenhuma sugestão descartada sem discussão",
      "Reunião mensal sem pauta fixa, com votação secreta para excluir sugestões operacionais",
      "Encontros semestrais apenas entre gerentes de Tecnologia e Comercial"
    ],
    answer: 1,
    rationale: "A seção 5.1 estabelece: duração máxima de 15 min com hora marcada, facilitador em rodízio por área, foco em um desperdício por vez, responsável/prazo e nenhuma sugestão descartada sem discussão."
  },
  {
    id: 30,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "No Quadro 11 (Ciclo PDCA aplicado às melhorias Kaizen), o que a equipe realiza especificamente nas etapas 'Do' (Executar) e 'Act' (Agir)?",
    options: [
      "No 'Do', identifica o desperdício; no 'Act', compara o resultado com a situação anterior",
      "No 'Do', aplica a melhoria por 6 meses em toda a empresa; no 'Act', arquiva o projeto",
      "No 'Do', aplica a melhoria por 1 ou 2 semanas em pequena escala; no 'Act', transforma em padrão da área se funcionou ou ajusta e testa de novo",
      "No 'Do', calcula o LTV; no 'Act', aprova o orçamento anual"
    ],
    answer: 2,
    rationale: "No Quadro 11: Plan (identifica desperdício e define melhoria), Do (aplica por 1 ou 2 semanas em pequena escala), Check (compara resultado) e Act (padroniza ou ajusta e testa de novo)."
  },
  {
    id: 31,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "No Quadro 12 (Exemplos de melhorias Kaizen por departamento), qual par 'Desperdício comum → Melhoria Kaizen' está corretamente associado ao departamento de Desenvolvimento?",
    options: [
      "Retrabalho por requisitos mal definidos → Checklist de requisitos aprovado pelo cliente antes de começar o projeto",
      "Mesmas dúvidas respondidas várias vezes → Base de conhecimento com respostas prontas",
      "Informações do cliente que não chegam ao time técnico → Formulário padrão de passagem do Comercial",
      "Colaboradores sem retorno sobre o próprio trabalho → Mural com melhorias implantadas"
    ],
    answer: 0,
    rationale: "No Quadro 12, Desenvolvimento trata 'retrabalho por requisitos mal definidos' com um 'checklist de requisitos aprovado pelo cliente antes de começar o projeto'."
  },
  {
    id: 32,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Qual é a fórmula completa do LTV (Lifetime Value) utilizada pela equipe de Crescimento e Eficiência?",
    options: [
      "LTV = Total gasto em Comercial e Marketing ÷ Número de novos clientes",
      "LTV = Ticket médio mensal × Margem × Tempo médio de permanência",
      "LTV = Receita operacional bruta − Custos e despesas fixas",
      "LTV = CAC ÷ Margem de contribuição mensal"
    ],
    answer: 1,
    rationale: "Na seção 5.2, a fórmula do LTV é: Ticket médio mensal × Margem × Tempo médio de permanência."
  },
  {
    id: 33,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "De acordo com a Tabela 2 (LTV por cenário de qualidade do suporte, com ticket de R$ 2.000 e margem de 40%), quais são os valores de LTV nos cenários de suporte ruim (12 meses), referência (24 meses) e suporte melhorado (30 meses)?",
    options: [
      "R$ 24.000 (ruim), R$ 48.000 (referência) e R$ 60.000 (melhorado)",
      "R$ 12.000 (ruim), R$ 24.000 (referência) e R$ 30.000 (melhorado)",
      "R$ 9.600 (ruim), R$ 19.200 (referência) e R$ 24.000 (melhorado)",
      "R$ 6.000 (ruim), R$ 19.200 (referência) e R$ 25.000 (melhorado)"
    ],
    answer: 2,
    rationale: "Na Tabela 2: Suporte ruim = 2.000 × 40% × 12 = R$ 9.600; Referência = 2.000 × 40% × 24 = R$ 19.200; Suporte melhorado = 2.000 × 40% × 30 = R$ 24.000."
  },
  {
    id: 34,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Como o Custo de Aquisição de Clientes (CAC) é calculado no relatório e quais despesas entram nessa conta?",
    options: [
      "Total gasto em Comercial e Marketing (anúncios, salários e comissões comerciais, eventos e ferramentas de divulgação) dividido pelo número de novos clientes no mesmo período",
      "Apenas o valor investido em anúncios pagos dividido pelo total de clientes ativos na base",
      "Total de salários do suporte técnico dividido pelos chamados encerrados no mês",
      "Receita líquida anual dividida pela quantidade de vendedores"
    ],
    answer: 0,
    rationale: "Na seção 5.3, o CAC divide o total gasto em Comercial e Marketing (incluindo anúncios, salários e comissões da equipe comercial, eventos e ferramentas) pelo número de novos clientes."
  },
  {
    id: 35,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "No exemplo da seção 5.3 (CAC de R$ 6.000, ticket de R$ 2.000 e margem de 40%), qual é o tempo de retorno do CAC e o que acontece com a relação LTV/CAC se a permanência cair de 24 para 12 meses?",
    options: [
      "O payback é de 3 meses e a relação LTV/CAC sobe para 4,0",
      "O payback é de 12 meses e a relação LTV/CAC permanece em 3,2",
      "O payback é de 5 meses e a relação LTV/CAC cai para 2,5",
      "O payback do CAC é de 7,5 meses, e a relação LTV/CAC cai de 3,2 (saudável) para 1,6 (crescimento com pouco lucro)"
    ],
    answer: 3,
    rationale: "Tempo de retorno = 6.000 ÷ (2.000 × 40%) = 7,5 meses. Com 24 meses, LTV/CAC = 19.200 ÷ 6.000 = 3,2; com 12 meses, cai para 9.600 ÷ 6.000 = 1,6."
  },
  {
    id: 36,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Qual solução operacional a equipe de Crescimento e Eficiência propõe para aliviar a sobrecarga do suporte técnico sem realizar demissões?",
    options: [
      "Transferir permanentemente 10 analistas do financeiro para o atendimento",
      "Desenvolvedores apoiam, em sistema de rodízio, o suporte técnico de segundo nível nos sistemas que criaram",
      "Suspender o atendimento de novos chamados durante dois dias por semana",
      "Substituir o atendimento humano exclusivamente por respostas automáticas"
    ],
    answer: 1,
    rationale: "Na seção 5.4, a proposta não é demitir, mas fazer desenvolvedores apoiarem, em rodízio, o suporte técnico de 2º nível nos sistemas que criaram."
  },
  {
    id: 37,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Na Tabela 3 (Estimativa de TAM, SAM e SOM da ConectaTech), como foi calculado o universo potencial de empresas-alvo para o SAM a partir dos dados do Governo Federal?",
    options: [
      "Do total de 23.452.457 empresas ativas no Brasil, descontaram-se 12.713.060 MEIs, restando 10.739.397 empresas com porte para contratar sistemas de gestão",
      "Consideraram-se apenas as 41.613 empresas de software registradas na ABES",
      "Somaram-se 12.713.060 MEIs às 550 empresas clientes atuais da ConectaTech",
      "Utilizaram-se exclusivamente as empresas industriais do estado do Pará"
    ],
    answer: 0,
    rationale: "A seção 5.5 e a Tabela 3 descontam os 12.713.060 MEIs das 23.452.457 empresas ativas, resultando em 10.739.397 empresas não MEI."
  },
  {
    id: 38,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "De acordo com a Tabela 3, quais são os valores estimados para o SAM (Mercado Endereçável Disponível) e o SOM (Mercado Obtenível no Ano 1) da ConectaTech?",
    options: [
      "SAM de US$ 35,4 bilhões e SOM de R$ 2,58 bilhões/ano",
      "SAM de R$ 13,2 milhões/ano e SOM de R$ 1,2 milhão/ano",
      "SAM de R$ 2,58 bilhões/ano (1% das empresas não MEI × R$ 24 mil/ano) e SOM de R$ 13,2 milhões/ano (≈ 550 contratos equivalentes ou 0,51% do SAM)",
      "SAM de R$ 500 milhões/ano e SOM de R$ 50 milhões/ano (10% do SAM)"
    ],
    answer: 2,
    rationale: "Na Tabela 3: TAM = US$ 35,4 bi (ABES); SAM = 107.394 empresas × R$ 24.000/ano = R$ 2,58 bi/ano; SOM = R$ 13,2 mi/ano (≈ 550 contratos, 0,51% do SAM)."
  },
  {
    id: 39,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Como o Teste de Ellis mede o Product-Market Fit (PMF) na seção 5.6 do relatório?",
    options: [
      "Medindo o percentual de lucro líquido sobre o ativo total",
      "Pergunta aos clientes como se sentiriam se não pudessem mais usar o produto; há sinal de PMF quando ≥ 40% respondem que ficariam 'muito decepcionados'",
      "Avaliando se a relação LTV/CAC é inferior a 1,0",
      "Contando quantos chamados são abertos por mês no Help Desk"
    ],
    answer: 1,
    rationale: "Citando Ellis e Brown (2017), a seção 5.6 explica que há sinal de PMF quando pelo menos 40% dos clientes respondem que ficariam 'muito decepcionados' sem o produto."
  },
  {
    id: 40,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "No Quadro 14 (Sinais de adequação entre produto e mercado — PMF e metas), quais são os valores da situação atual (linha de base) e da meta para NPS, churn anual e chamados no SLA?",
    options: [
      "NPS: 15 → 50 pontos; Churn anual: 15,0% → 8,0% a.a.; Chamados no SLA: 60,0% → 90,0%",
      "NPS: 50 → 85 pontos; Churn anual: 25,0% → 12,0% a.a.; Chamados no SLA: 45,0% → 80,0%",
      "NPS: 10 → 30 pontos; Churn anual: 8,0% → 3,0% a.a.; Chamados no SLA: 70,0% → 95,0%",
      "NPS: 0 → 40 pontos; Churn anual: 12,0% → 5,0% a.a.; Chamados no SLA: 50,0% → 85,0%"
    ],
    answer: 0,
    rationale: "No Quadro 14: NPS passa de 15 para 50 pontos, taxa de cancelamento (churn) cai de 15,0% para 8,0% a.a., e chamados resolvidos dentro do SLA sobem de 60,0% para 90,0%."
  },
  {
    id: 41,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "Qual ação comercial é proposta na seção 5.6 ao cruzar os resultados do Teste de Ellis (PMF) com o LTV por perfil de cliente?",
    options: [
      "Suspender investimentos de marketing nos perfis de maior LTV",
      "Atender exclusivamente microempreendedores individuais (MEI)",
      "Concentrar os esforços de Comercial e Marketing (CAC) no segmento com maior proporção de clientes 'muito decepcionados' e maior LTV",
      "Reduzir o ticket médio para R$ 500 em todos os segmentos"
    ],
    answer: 2,
    rationale: "O perfil com maior proporção de 'muito decepcionados' e maior LTV indica o segmento de melhor ajuste, onde Comercial e Marketing devem concentrar esforços."
  },
  {
    id: 42,
    pillar: "crescimento",
    pillarLabel: "3. Pilar Crescimento e Eficiência",
    question: "No Quadro 22, quais metas específicas foram propostas pela equipe de Crescimento e Eficiência para tempo médio de resposta, melhorias Kaizen e projetos no prazo?",
    options: [
      "Tempo médio de resposta ≤ 4h úteis, ≥ 1 melhoria Kaizen por semestre e ≥ 80% de projetos no prazo",
      "Tempo médio de resposta < 30 min, ≥ 4 melhorias Kaizen implantadas por mês e ≥ 95% de projetos entregues no prazo",
      "Tempo médio de resposta < 2h, ≥ 10 melhorias Kaizen por semana e ≥ 85% de projetos no prazo",
      "Tempo médio de resposta < 15 min, ≥ 2 melhorias Kaizen por ano e ≥ 90% de projetos no prazo"
    ],
    answer: 1,
    rationale: "No Quadro 22, Crescimento e Eficiência propõe: tempo médio de resposta < 30 min, ≥ 4 melhorias Kaizen implantadas por mês, CSAT ≥ 90%, queda de 30% no churn mensal e ≥ 95% de projetos no prazo."
  },
  {
    id: 43,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "No Quadro 15 (Diagnóstico de execução: problemas, causas e soluções), qual par de ferramentas é proposto para resolver cada um dos seguintes problemas: (I) Projetos atrasados, (II) Falhas de comunicação entre áreas e (III) Clientes insatisfeitos com o suporte?",
    options: [
      "(I) WIP + Kanban; (II) Kanban + RACI; (III) RACI + 5W2H",
      "(I) 5W2H + PDCA; (II) WIP + PDCA; (III) Kanban + WIP",
      "(I) RACI + 5W2H; (II) WIP + Kanban; (III) PDCA + dashboard",
      "(I) PDCA + dashboard; (II) 5W2H + WIP; (III) Kanban + RACI"
    ],
    answer: 0,
    rationale: "No Quadro 15: Projetos atrasados → WIP + Kanban; Falhas de comunicação → Kanban + RACI; Custos → WIP + PDCA; Suporte → RACI + 5W2H; Desmotivação → WIP + RACI; Indicadores → PDCA + dashboard."
  },
  {
    id: 44,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Quais são as cinco colunas que estruturam o quadro Kanban proposto na seção 6.1 para a ConectaTech?",
    options: [
      "Planejar, Executar, Verificar, Agir e Concluir",
      "Prospecção, Proposta, Negociação, Fechamento e Pós-venda",
      "Backlog, A fazer, Em andamento, Em revisão e Concluído",
      "Triagem, Atendimento N1, Atendimento N2, Escalonado e Encerrado"
    ],
    answer: 2,
    rationale: "Na seção 6.1, o quadro Kanban é organizado nas colunas: Backlog, A fazer, Em andamento, Em revisão e Concluído."
  },
  {
    id: 45,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Qual critério a equipe de Execução adota para dimensionar o limite de WIP (Work in Progress) e como ele funciona no exemplo do Squad Financeiro (3 desenvolvedores e 1 QA)?",
    options: [
      "O limite é fixo em 10 tarefas por pessoa; o Squad Financeiro pode ter até 40 tarefas em andamento",
      "O limite por etapa é aproximadamente o número de pessoas nela (até 2 tarefas por pessoa); no Squad Financeiro, 'Em andamento' é limitado a 3 tarefas e uma nova só entra quando outra sair",
      "Não há limite numérico na coluna 'Em andamento', apenas na coluna 'Concluído'",
      "O limite é definido apenas pelo departamento comercial conforme a urgência do cliente"
    ],
    answer: 1,
    rationale: "Na seção 6.1, o limite por etapa é aproximadamente o número de pessoas nela (até 2 tarefas/pessoa). No Squad Financeiro (3 devs e 1 QA), 'Em andamento' tem limite de 3 tarefas."
  },
  {
    id: 46,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Quais quatro métricas são acompanhadas para avaliar o desempenho do quadro Kanban com limites de WIP (seção 6.1)?",
    options: [
      "EBITDA, ROA, ROE e Margem de Contribuição",
      "LTV, CAC, Churn e Net Promoter Score",
      "CSAT, eNPS, Turnover e Horas de capacitação",
      "Lead time, vazão semanal, itens bloqueados e vezes em que o limite de WIP estourou"
    ],
    answer: 3,
    rationale: "A seção 6.1 define que a medição do Kanban + WIP considera: lead time, vazão semanal, itens bloqueados e vezes em que o limite estourou."
  },
  {
    id: 47,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "No Quadro 16 (Plano de ação 5W2H da equipe de Execução), quais são os detalhes da Ação A ('Implantar quadro Kanban com limites de WIP')?",
    options: [
      "Onde: Financeiro; Quando: Semanas 1 a 2; Quem: Diretoria (A); Como: oficinas de 2h; Custo: R$ 60.000",
      "Onde: Tecnologia (piloto), depois demais áreas; Quando: Semanas 3 a 8; Quem: Líder de projetos de TI (A) e squads (R); Como: reunião diária de 15 min; Custo: ferramenta gratuita + 8h de treino por pessoa",
      "Onde: Comercial; Quando: Semanas 9 a 16; Quem: RH (A); Como: reunião mensal; Custo: R$ 180.000",
      "Onde: Suporte; Quando: Meses 7 a 12; Quem: Atendimento (A); Como: auditoria semestral; Custo: sem treino"
    ],
    answer: 1,
    rationale: "No Quadro 16, Ação A: Tecnologia (piloto), semanas 3 a 8, Líder de projetos de TI (A) e squads (R), quadro por squad com limite por coluna e daily de 15 min, ferramenta gratuita + 8h de treino."
  },
  {
    id: 48,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Ainda sobre o Quadro 16 (Plano de ação 5W2H), como estão estruturadas a Ação B (Matriz RACI) e a Ação C (Dashboard + PDCA)?",
    options: [
      "Ação B ocorre nas semanas 1 a 4 (Gestão e RH como A, líderes como R, oficinas de 2h por processo); Ação C faz linha de base nas semanas 1–2 e painel nas semanas 9–16 com 7 KPIs",
      "Ação B ocorre nas semanas 9 a 16 (Financeiro como A); Ação C ocorre apenas na semana 17 sem KPIs definidos",
      "Ambas são executadas exclusivamente por consultores externos ao custo de R$ 330.000",
      "Ação B aplica-se somente ao suporte e Ação C somente ao RH"
    ],
    answer: 0,
    rationale: "No Quadro 16: Ação B (RACI) nas semanas 1–4 com Gestão e RH (A), líderes (R) e oficinas de 2h; Ação C (Dashboard + PDCA) com linha de base nas sem. 1–2, painel nas sem. 9–16 e 7 KPIs."
  },
  {
    id: 49,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Na Matriz RACI (seção 6.3), o que significa cada sigla e quais são as duas regras de ouro obrigatórias?",
    options: [
      "R = Revisar, A = Analisar, C = Controlar, I = Iniciar; regras: dois A por atividade e nenhum C",
      "R = Receber, A = Arquivar, C = Cobrar, I = Ignorar; regras: todos devem ser A e R ao mesmo tempo",
      "R = Responsible (executa), A = Accountable (responde), C = Consulted (opina), I = Informed (avisado); regras de ouro: apenas um A por atividade e nenhuma atividade sem R",
      "R = Resultado, A = Ação, C = Custo, I = Indicador; regras: pelo menos três A por linha"
    ],
    answer: 2,
    rationale: "R = Responsible (executa), A = Accountable (responde), C = Consulted (opina), I = Informed (avisado). Regras de ouro: só um A por atividade e nenhuma atividade sem R."
  },
  {
    id: 50,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "No Quadro 17 (Matriz RACI de exemplo), como estão distribuídos os papéis para as atividades 'Levantar requisitos com o cliente' e 'Desenvolver e testar a solução'?",
    options: [
      "Levantar requisitos: Tecnologia (A) e Comercial (I); Desenvolver e testar: Suporte (R/A) e Tecnologia (C)",
      "Levantar requisitos: Tecnologia (R), Comercial e Mkt (A), Suporte (C); Desenvolver e testar: Tecnologia (R/A), Suporte (C)",
      "Levantar requisitos: Adm. e Financeiro (R/A); Desenvolver e testar: Gestão e RH (A)",
      "Ambas têm Gestão e RH como R/A e Tecnologia apenas como I"
    ],
    answer: 1,
    rationale: "No Quadro 17: 'Levantar requisitos com o cliente' → Tecnologia (R), Comercial e Mkt (A), Suporte (C), Adm/RH (I); 'Desenvolver e testar a solução' → Tecnologia (R/A), Suporte (C), Comercial/RH (I)."
  },
  {
    id: 51,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Ainda no Quadro 17 (Matriz RACI de exemplo), quais departamentos assumem os papéis de R (Responsible) e A (Accountable) na atividade 'Aprovar orçamento do projeto'?",
    options: [
      "Adm. e Financeiro é R (executa a análise orçamentária) e Gestão e RH é A (responde), enquanto Tecnologia e Comercial são C (consultados)",
      "Tecnologia é R e Comercial é A, enquanto Adm. e Financeiro é apenas I",
      "Atendimento e Suporte é R/A e os demais setores são excluídos",
      "Comercial é R e Adm. e Financeiro é C"
    ],
    answer: 0,
    rationale: "Na linha 'Aprovar orçamento do projeto' do Quadro 17: Adm. e Financeiro = R, Gestão e RH = A, Tecnologia = C e Comercial e Mkt = C."
  },
  {
    id: 52,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Como as cinco ferramentas de Execução se encadeiam em um fluxo contínuo e como a etapa 'Act' do PDCA retroalimenta o início do processo (seção 6.4)?",
    options: [
      "PDCA → Kanban → RACI → WIP → 5W2H; o 'Act' encerra definitivamente o ciclo sem ajustes",
      "5W2H → RACI → PDCA → WIP → Kanban; o 'Act' define apenas o orçamento de marketing",
      "RACI (quem) → 5W2H (plano) → Kanban (fluxo) → WIP (ritmo) → PDCA (aprendizado); o 'Act' realimenta o início ajustando papéis (RACI), planos (5W2H) e limites de WIP",
      "WIP → 5W2H → RACI → Kanban → PDCA; o 'Act' substitui a Matriz SWOT"
    ],
    answer: 2,
    rationale: "Na seção 6.4: RACI (quem) → 5W2H (plano) → Kanban (fluxo) → WIP (ritmo) → PDCA (aprendizado), com o 'Act' realimentando RACI, 5W2H e limites de WIP."
  },
  {
    id: 53,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "No ciclo PDCA mensal proposto pela equipe de Execução (seção 6.4), o que é verificado na etapa 'Check' e qual pedido formal é feito à diretoria para iniciar a implantação?",
    options: [
      "No 'Check', audita-se apenas o fluxo de caixa de 13 semanas; pede-se contratar 20 desenvolvedores",
      "No 'Check', verifica-se se o lead time caiu, se as ações estão no prazo e se há tarefa sem dono; pede-se à diretoria aprovar o piloto de 8 semanas na Tecnologia e nomear um patrocinador",
      "No 'Check', calcula-se o TAM/SAM/SOM; pede-se comprar licenças de ERP",
      "No 'Check', aplica-se o Teste de Ellis; pede-se encerrar o departamento de suporte"
    ],
    answer: 1,
    rationale: "Na seção 6.4, o 'Check' mensal verifica queda do lead time, ações no prazo e tarefas sem dono, e o pedido à diretoria é aprovar o piloto de 8 semanas na Tecnologia e nomear um patrocinador."
  },
  {
    id: 54,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "No Quadro 22, quais metas específicas de produtividade e qualidade foram estabelecidas pela equipe de Execução?",
    options: [
      "Projetos no prazo ≥ 95%, retrabalho ≤ 20% e CSAT ≥ 70%",
      "Projetos no prazo ≥ 80%, lead time −10% e planos 5W2H no prazo ≥ 75%",
      "Projetos no prazo ≥ 100% no primeiro mês e eliminação total de revisões",
      "Projetos no prazo ≥ 85% em 6 meses, lead time −25%, retrabalho (tarefas que voltam da revisão) ≤ 10%, planos 5W2H no prazo ≥ 90% e CSAT ≥ 4,2 de 5"
    ],
    answer: 3,
    rationale: "No Quadro 22, Execução define: projetos no prazo ≥ 85% em 6 meses, lead time −25%, retrabalho ≤ 10%, planos 5W2H no prazo ≥ 90% e CSAT ≥ 4,2 de 5."
  },
  {
    id: 55,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "No Quadro 18 (Soluções tecnológicas propostas pelas equipes), como está dividida a implantação do sistema 'ExecutaHub' proposto pela equipe de Execução?",
    options: [
      "MVP: apenas cálculo de ROI e DRE; Fase 2: pesquisa de clima anônima",
      "MVP: Kanban digital, bloqueio automático de WIP, projetos/tarefas, responsáveis RACI e dashboard; Fase 2: planos 5W2H, relatórios de produtividade/atrasos e módulo PDCA",
      "MVP: Helpdesk com SLA e base de conhecimento; Fase 2: calculadora de LTV e CAC",
      "MVP: Matriz SWOT e OKRs trimestrais; Fase 2: controle de fluxo de caixa de 13 semanas"
    ],
    answer: 1,
    rationale: "No Quadro 18, o ExecutaHub divide-se em MVP (Kanban digital, bloqueio automático de WIP, projetos/tarefas, responsáveis RACI e dashboard) e Fase 2 (5W2H, relatórios de produtividade/atrasos e PDCA)."
  },
  {
    id: 56,
    pillar: "execucao",
    pillarLabel: "4. Pilar Execução",
    question: "Qual é o objetivo central da equipe de Execução ao integrar RACI, 5W2H, Kanban, WIP e PDCA em um sistema web?",
    options: [
      "Transformar planejamento em entregas previsíveis, eliminando tarefas invisíveis, repasses sem dono e sobrecarga por excesso de trabalho simultâneo",
      "Substituir o departamento de Gestão e RH por automações de folha de pagamento",
      "Aumentar o volume de tarefas iniciadas simultaneamente por cada desenvolvedor",
      "Centralizar todas as decisões técnicas exclusivamente na diretoria financeira"
    ],
    answer: 0,
    rationale: "Conforme o Capítulo 6, a Execução visa transformar planejamento em entregas, combatendo 'começar tudo e terminar pouco', trabalho invisível e repasses sem dono."
  },
  {
    id: 57,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Como opera o ciclo PDCA integrado ao Orçamento Base Zero (OBZ) na governança financeira proposta pela equipe de Finanças e Resultados (seção 7.1)?",
    options: [
      "Plan: replica o orçamento do ano anterior +10%; Do: pagamentos sem aprovação; Check: revisão anual; Act: corte linear de 20% em todos os setores",
      "Plan: cada gestor justifica despesas da estaca zero; Do: registro no ERP com aprovação por alçada e fluxo de caixa de 13 semanas; Check: confronto mensal orçado × realizado com alertas para desvios > 5%; Act: reprecificação de contratos deficitários e corte de despesas sem retorno",
      "Plan: calcula apenas o LTV; Do: aplica pesquisas de clima; Check: avalia o Teste de Ellis; Act: altera o quadro Kanban",
      "Plan: define os OKRs trimestrais; Do: realiza oficinas de CNV; Check: mede o eNPS; Act: revisa a SWOT"
    ],
    answer: 1,
    rationale: "Na seção 7.1: Plan (OBZ da estaca zero), Do (ERP com alçada e fluxo de caixa de 13 semanas), Check (reunião mensal orçado × realizado com alerta > 5%) e Act (reprecificação e cortes)."
  },
  {
    id: 58,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Na Tabela 4 (DRE Gerencial projetada), como a redução do retrabalho e das horas extras impacta os Custos Variáveis e a Margem de Contribuição (MC) entre o Ano 0 e o Ano 1?",
    options: [
      "Os custos variáveis caem de 50,0% para 45,0% da receita líquida, elevando a Margem de Contribuição de R$ 5.280.000,00 (50,0%) para R$ 6.388.800,00 (55,0%)",
      "Os custos variáveis sobem de 45,0% para 50,0%, reduzindo a MC para R$ 4.400.000,00",
      "A Margem de Contribuição permanece inalterada em 50,0% (R$ 5.280.000,00)",
      "Os custos variáveis são zerados e a MC atinge 100% da receita bruta"
    ],
    answer: 0,
    rationale: "Na seção 7.2 e Tabela 4, os custos variáveis caem de 50,0% (R$ 5.280.000) para 45,0% (R$ 5.227.200) da receita líquida, elevando a MC de R$ 5.280.000 (50,0%) para R$ 6.388.800 (55,0%)."
  },
  {
    id: 59,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Quais são as três alavancas financeiras declaradas na seção 7.4 que sustentam a projeção do Ano 1 na DRE Gerencial da ConectaTech?",
    options: [
      "Aporte de capital externo de R$ 5 milhões, redução de impostos para 5% e demissão de 30% da equipe",
      "Aumento de 50% no ticket médio, corte total de marketing e venda de ativos imobilizados",
      "Expansão de 10% na receita bruta (redução do churn de 15% para 8% e reprecificação), redução dos custos variáveis de 50% para 45% da receita líquida e economia bruta de R$ 88.000,00 nas despesas fixas via OBZ",
      "Fusão com outra empresa de software, abertura de filiais e terceirização do financeiro"
    ],
    answer: 2,
    rationale: "A seção 7.4 lista as três alavancas: +10% na receita bruta (churn 15% → 8% e reprecificação), custos variáveis de 50% → 45% da receita líquida e economia de R$ 88.000 nas despesas fixas via OBZ."
  },
  {
    id: 60,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "De acordo com a Tabela 4 (DRE Gerencial), qual é a evolução projetada para o EBITDA e para o Lucro Líquido do Exercício entre o Ano 0 e o Ano 1?",
    options: [
      "EBITDA cai 10% e Lucro Líquido permanece em R$ 333.960,00",
      "EBITDA cresce 88,3% (de R$ 1.056.000,00 / 10,0% para R$ 1.988.800,00 / 17,1%) e o Lucro Líquido cresce 164,6% (de R$ 333.960,00 para R$ 883.608,00)",
      "EBITDA passa de R$ 756.000,00 para R$ 1.568.800,00 e Lucro Líquido atinge R$ 1.338.800,00",
      "EBITDA sobe de 17,1% para 25,0% e Lucro Líquido dobra para R$ 667.920,00"
    ],
    answer: 1,
    rationale: "Na Tabela 4: EBITDA sobe de R$ 1.056.000 (10,0% da receita líquida) para R$ 1.988.800 (17,1%), +88,3%; Lucro Líquido sobe de R$ 333.960 para R$ 883.608 (+164,6%)."
  },
  {
    id: 61,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Na Tabela 4 (Indicadores patrimoniais), qual é a variação projetada para o ROA (Retorno sobre o Ativo) e o ROE (Retorno sobre o Patrimônio Líquido) do Ano 0 para o Ano 1?",
    options: [
      "ROA sobe de 3,7% para 9,2% (+5,5 p.p.) e ROE sobe de 6,7% para 16,1% (+9,4 p.p.)",
      "ROA sobe de 6,7% para 16,1% e ROE sobe de 3,7% para 9,2%",
      "ROA permanece em 5,0% e ROE sobe de 10,0% para 17,1%",
      "ROA cai de 9,2% para 3,7% e ROE cai de 16,1% para 6,7%"
    ],
    answer: 0,
    rationale: "Na Tabela 4: ROA passa de 3,7% (333.960 ÷ 9.000.000) para 9,2% (883.608 ÷ 9.600.000), e ROE passa de 6,7% (333.960 ÷ 5.000.000) para 16,1% (883.608 ÷ 5.500.000)."
  },
  {
    id: 62,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Na Tabela 5 (Detalhamento do TCO da plataforma ConectaGestão proposta por Finanças), qual é o valor total do Custo Total de Propriedade em 3 anos e como ele se divide entre investimentos iniciais e custos recorrentes (OPEX)?",
    options: [
      "Total de R$ 750.000,00 em 3 anos, sendo R$ 180.000,00 iniciais e R$ 570.000,00 recorrentes",
      "Total de R$ 330.000,00 em 3 anos, sem custos recorrentes de nuvem ou licenças",
      "Total de R$ 1.122.000,00 em 3 anos (média de R$ 374.000,00/ano), composto por R$ 330.000,00 de custos/investimentos iniciais e R$ 792.000,00 de custos recorrentes (OPEX) em 36 meses",
      "Total de R$ 1.800.000,00 em 3 anos, composto exclusivamente por licenças de BI"
    ],
    answer: 2,
    rationale: "Na Tabela 5: iniciais = R$ 180k (ERP) + R$ 60k (APIs) + R$ 40k (treino) + R$ 50k (curva de aprendizado) = R$ 330k; recorrentes em 36 meses = R$ 432k + R$ 108k + R$ 72k + R$ 180k = R$ 792k. Total = R$ 1.122.000."
  },
  {
    id: 63,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Na seção 7.5, como a equipe de Finanças e Resultados calcula o tempo de retorno (payback simples) de aproximadamente 14 meses (13,4 meses) para o investimento inicial de R$ 330.000,00 da plataforma?",
    options: [
      "Divide R$ 330.000,00 pela receita bruta mensal de R$ 1.100.000,00",
      "Atribui 60% do ganho anual de EBITDA (R$ 559.680,00/ano) à plataforma e desconta o OPEX anual (R$ 264.000,00/ano), gerando fluxo líquido de R$ 295.680,00/ano para amortizar os R$ 330.000,00",
      "Considera 100% do lucro líquido anual de R$ 883.608,00 sem descontar custos operacionais",
      "Divide o TCO total de R$ 1.122.000,00 pelo ROI de 140% da equipe de Estratégia"
    ],
    answer: 1,
    rationale: "Na seção 7.5: 60% do ganho anual de EBITDA (R$ 559.680/ano) menos OPEX anual (R$ 264.000/ano) = R$ 295.680/ano; R$ 330.000 ÷ R$ 295.680/ano ≈ 1,116 ano (13,4 meses, arredondado para 14 meses)."
  },
  {
    id: 64,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Na seção 7.1, qual estrutura de governança integrada a equipe de Finanças e Resultados propõe para coordenar todas as frentes de consultoria sob as quatro perspectivas do Balanced Scorecard (BSC)?",
    options: [
      "Cinco comitês independentes que se reúnem apenas uma vez por ano",
      "Um conselho externo formado exclusivamente por clientes de suporte",
      "Uma diretoria temporária focada apenas em cortes de pessoal",
      "Um comitê único (PMO e Controladoria) integrando Scrum/Kanban/WIP, BPM/RACI, custeio variável/OBZ/PDCA, ITIL com SLA/NPS e BSC com OKRs, PDI e 1:1"
    ],
    answer: 3,
    rationale: "A seção 7.1 propõe um comitê único (PMO e Controladoria) articulando metodologias ágeis, BPM/RACI, OBZ/PDCA, ITIL e Balanced Scorecard (Financeira, Clientes, Processos Internos e Aprendizado e Crescimento)."
  },
  {
    id: 65,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "No Quadro 3 (Diagrama de Ishikawa 6M) e na análise dos 5 Porquês da equipe de Finanças, quais causas são atribuídas às dimensões 'Meio ambiente' e 'Material (Informação)'?",
    options: [
      "Meio ambiente: falta de ar-condicionado; Material: falta de papel para impressão",
      "Meio ambiente: cultura fragmentada em silos e reuniões sem pauta/registro; Material: bases de dados duplicadas, inconsistentes e ausência de Single Source of Truth",
      "Meio ambiente: excesso de licenças de ERP; Material: ausência de planos de carreira",
      "Meio ambiente: alterações de escopo sem controle; Material: ausência de ferramenta de Help Desk"
    ],
    answer: 1,
    rationale: "No Quadro 3: Meio ambiente = cultura fragmentada em silos departamentais e reuniões sem pauta/registro; Material (Informação) = bases duplicadas, inconsistentes e sem Single Source of Truth."
  },
  {
    id: 66,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "No Quadro 18 (Soluções tecnológicas propostas pelas equipes), qual padrão arquitetural comum emerge entre as cinco propostas originais?",
    options: [
      "Todas convergem para um banco de dados único, com PostgreSQL citado por quatro das cinco equipes, e para um painel de indicadores acompanhado pela diretoria",
      "Todas exigem o uso exclusivo de planilhas locais sem banco de dados relacional",
      "Todas propõem aplicativos móveis offline sem painel gerencial",
      "Nenhuma das equipes menciona integração com painéis de Business Intelligence"
    ],
    answer: 0,
    rationale: "A seção 8.1 destaca que todas convergem para um banco de dados único, com PostgreSQL citado por quatro das cinco equipes, e para um painel de indicadores acompanhado pela diretoria."
  },
  {
    id: 67,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "Na consolidação da 2ª versão (Quadro 19), quais são os seis módulos da plataforma única 'ConectaGestão 360' e sua arquitetura de referência?",
    options: [
      "Módulos: Vendas, Compras, Estoque, Fiscal, Folha e Logística; Arquitetura: PHP, MySQL e Excel",
      "Módulos: Radar, People, Hub, Gestão e BI; Arquitetura: Angular, Java e Oracle",
      "Módulos: Estratégia, Pessoas, Clientes e Suporte, Execução, Financeiro e Dados e painéis; Arquitetura: React, Node.js, PostgreSQL e Power BI, com login por perfil e conformidade com a LGPD",
      "Módulos: SWOT, GUT, OKR, KPI, ROI e PDCA; Arquitetura: Python, SQLite e Grafana"
    ],
    answer: 2,
    rationale: "No Quadro 19 e seção 8.2, a ConectaGestão 360 integra os módulos Estratégia, Pessoas, Clientes e Suporte, Execução, Financeiro e Dados e painéis, sobre React, Node.js, PostgreSQL e Power BI, respeitando a LGPD."
  },
  {
    id: 68,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "No Quadro 21 (Cronograma único de implantação de 12 meses), quais atividades caracterizam a Fase 1 (Mês 1 — Linha de base) e a Fase 4 (Meses 7 a 12 — Consolidação)?",
    options: [
      "Fase 1: lançar OKRs e expandir Kanban; Fase 4: iniciar pesquisa de clima e calcular CAC",
      "Fase 1: levantar números atuais, pesquisa de clima, NPS, Teste de Ellis, LTV/CAC, custos fixos/variáveis, Matriz GUT e RACI; Fase 4: Help Desk em produção completa, PDCA institucionalizado, plano de carreira com OKRs, reprecificação de contratos com MC < 40%, revisão da SWOT e auditoria final",
      "Fase 1: contratar ERP externo e migrar dados; Fase 4: aplicar oficinas de CNV e pilotos de 1:1",
      "Fase 1: auditar indicadores finais; Fase 4: levantar a linha de base de prazos e suporte"
    ],
    answer: 1,
    rationale: "No Quadro 21: Fase 1 (Mês 1) estabelece diagnóstico e linha de base completa; Fase 2 (Meses 2–3) roda pilotos e MVP; Fase 3 (Meses 4–6) expande; Fase 4 (Meses 7–12) consolida, reprecifica contratos com MC < 40% e audita indicadores."
  },
  {
    id: 69,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "No Quadro 23 (Painel unificado de metas da ConectaTech), como foram harmonizadas as metas de 'Taxa de cancelamento (churn)' e 'Retrabalho' entre a linha de base, 6 meses e 12 meses?",
    options: [
      "Churn: 15,0% a.a. (base) → queda de 30% ou ≈ 10,5% a.a. (6 meses) → 8,0% a.a. (12 meses); Retrabalho: 20,0% das horas (base) → ≤ 10% (6 meses) → ≤ 8% (12 meses)",
      "Churn: 25,0% a.a. (base) → 15,0% (6 meses) → 12,0% (12 meses); Retrabalho: 45,0% (base) → 20% (6 meses) → 15% (12 meses)",
      "Churn: 8,0% a.a. (base) → 5,0% (6 meses) → 2,0% (12 meses); Retrabalho: 10,0% (base) → 5% (6 meses) → 0% (12 meses)",
      "Churn e Retrabalho não possuem metas intermediárias em 6 meses no painel unificado"
    ],
    answer: 0,
    rationale: "No Quadro 23: Churn parte de 15,0% a.a., cai 30% (≈ 10,5% a.a.) em 6 meses e chega a 8,0% a.a. em 12 meses; Retrabalho parte de 20,0% das horas, cai para ≤ 10% em 6 meses e ≤ 8% em 12 meses."
  },
  {
    id: 70,
    pillar: "financas",
    pillarLabel: "5. Pilar Finanças, Resultados e Consolidação",
    question: "De acordo com o Quadro 24 (Riscos apontados pelas equipes e medidas preventivas), qual medida preventiva evita o risco de 'Uso punitivo de feedback' e qual evita o risco de 'Exposição de dados pessoais'?",
    options: [
      "Uso punitivo de feedback: divulgar notas individuais no mural; Exposição de dados pessoais: liberar acesso irrestrito ao banco",
      "Uso punitivo de feedback: suspender o Feedback 360°; Exposição de dados pessoais: coletar respostas apenas verbalmente",
      "Uso punitivo de feedback: definir regras de desenvolvimento e revisão por RH; Exposição de dados pessoais: aplicar perfis de acesso e agregação de resultados",
      "Ambos os riscos são prevenidos exclusivamente pela contratação de um seguro cibernético"
    ],
    answer: 2,
    rationale: "No Quadro 24: 'Uso punitivo de feedback' é prevenido ao definir regras de desenvolvimento e revisão por RH; 'Exposição de dados pessoais' é prevenida aplicando perfis de acesso e agregação de resultados."
  }
];

const LETTERS = ["A", "B", "C", "D"];

let activeQuestions = [];
let currentIndex = 0;
let userAnswers = [];

const setupScreen = document.getElementById("setup-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const pillarFilter = document.getElementById("pillar-filter");
const shuffleToggle = document.getElementById("shuffle-toggle");
const startBtn = document.getElementById("start-btn");

const questionCounter = document.getElementById("question-counter");
const pillarBadge = document.getElementById("pillar-badge");
const scoreLive = document.getElementById("score-live");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackRationale = document.getElementById("feedback-rationale");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const finishBtn = document.getElementById("finish-btn");

const finalScore = document.getElementById("final-score");
const finalDetail = document.getElementById("final-detail");
const finalMessage = document.getElementById("final-message");
const pillarBreakdown = document.getElementById("pillar-breakdown");
const reviewMissedBtn = document.getElementById("review-missed-btn");
const restartBtn = document.getElementById("restart-btn");

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startQuiz(customList = null) {
  if (customList) {
    activeQuestions = customList;
  } else {
    const selectedPillar = pillarFilter.value;
    let filtered = selectedPillar === "all"
      ? [...QUESTIONS]
      : QUESTIONS.filter((q) => q.pillar === selectedPillar);

    if (shuffleToggle.checked) {
      filtered = shuffleArray(filtered);
    }
    activeQuestions = filtered;
  }

  currentIndex = 0;
  userAnswers = new Array(activeQuestions.length).fill(null);

  setupScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
}

function getCorrectCount() {
  return userAnswers.reduce((acc, ans, idx) => {
    if (ans !== null && ans === activeQuestions[idx].answer) {
      return acc + 1;
    }
    return acc;
  }, 0);
}

function renderQuestion() {
  const q = activeQuestions[currentIndex];
  const selected = userAnswers[currentIndex];
  const total = activeQuestions.length;

  questionCounter.textContent = `Questão ${currentIndex + 1} de ${total}`;
  pillarBadge.textContent = q.pillarLabel;
  scoreLive.textContent = `Acertos: ${getCorrectCount()}`;
  progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
  questionText.textContent = q.question;

  optionsContainer.innerHTML = "";
  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = LETTERS[idx];

    const textSpan = document.createElement("span");
    textSpan.textContent = optText;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);

    if (selected !== null) {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("correct");
      } else if (idx === selected) {
        btn.classList.add("incorrect");
      }
    } else {
      btn.addEventListener("click", () => handleSelect(idx));
    }

    optionsContainer.appendChild(btn);
  });

  if (selected !== null) {
    const isRight = selected === q.answer;
    feedbackBox.classList.remove("hidden", "correct", "incorrect");
    feedbackBox.classList.add(isRight ? "correct" : "incorrect");
    feedbackTitle.textContent = isRight ? "Resposta Correta!" : `Incorreta — Alternativa correta: ${LETTERS[q.answer]}`;
    feedbackRationale.textContent = q.rationale;
    nextBtn.disabled = false;
  } else {
    feedbackBox.classList.add("hidden");
    nextBtn.disabled = true;
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.textContent = currentIndex === total - 1 ? "Ver Resultado" : "Próxima";
}

function handleSelect(optionIndex) {
  if (userAnswers[currentIndex] !== null) return;
  userAnswers[currentIndex] = optionIndex;
  renderQuestion();
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = activeQuestions.length;
  const correct = getCorrectCount();
  const percent = Math.round((correct / total) * 100);

  finalScore.textContent = `${percent}%`;
  finalDetail.textContent = `Você acertou ${correct} de ${total} questões.`;

  if (percent >= 80) {
    finalMessage.textContent = "Excelente domínio das ferramentas, métricas e tabelas do relatório ConectaTech!";
  } else if (percent >= 60) {
    finalMessage.textContent = "Bom desempenho! Vale revisar os quadros e indicadores em que houve erro antes da prova.";
  } else {
    finalMessage.textContent = "Continue praticando! Use o botão abaixo para refazer apenas as questões que você errou.";
  }

  const statsByPillar = {};
  activeQuestions.forEach((q, idx) => {
    if (!statsByPillar[q.pillarLabel]) {
      statsByPillar[q.pillarLabel] = { correct: 0, total: 0 };
    }
    statsByPillar[q.pillarLabel].total += 1;
    if (userAnswers[idx] === q.answer) {
      statsByPillar[q.pillarLabel].correct += 1;
    }
  });

  pillarBreakdown.innerHTML = "";
  Object.entries(statsByPillar).forEach(([label, data]) => {
    const row = document.createElement("div");
    row.className = "breakdown-item";

    const nameEl = document.createElement("span");
    nameEl.textContent = label;

    const valEl = document.createElement("strong");
    const p = Math.round((data.correct / data.total) * 100);
    valEl.textContent = `${data.correct}/${data.total} (${p}%)`;

    row.appendChild(nameEl);
    row.appendChild(valEl);
    pillarBreakdown.appendChild(row);
  });

  const missedQuestions = activeQuestions.filter((_, idx) => userAnswers[idx] !== activeQuestions[idx].answer);
  if (missedQuestions.length > 0) {
    reviewMissedBtn.classList.remove("hidden");
    reviewMissedBtn.textContent = `Refazer Apenas as Erradas (${missedQuestions.length})`;
  } else {
    reviewMissedBtn.classList.add("hidden");
  }
}

startBtn.addEventListener("click", () => startQuiz());

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

finishBtn.addEventListener("click", showResults);

reviewMissedBtn.addEventListener("click", () => {
  const missed = activeQuestions.filter((_, idx) => userAnswers[idx] !== activeQuestions[idx].answer);
  if (missed.length > 0) {
    startQuiz(missed);
  }
});

restartBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
