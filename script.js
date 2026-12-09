const QUESTIONS = [
  {
    id: 1,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Qual departamento da ConectaTech concentra a maior parcela dos 100 colaboradores e é apontado pela equipe de Estratégia como o principal gargalo de atrasos?",
    options: [
      "Atendimento e Suporte ",
      "Tecnologia e Desenvolvimento ",
      "Comercial e Marketing ",
      "Gestão e Recursos Humanos "
    ],
    answer: 1,
    rationale: "Tecnologia e Desenvolvimento concentra 35 colaboradores (35% do quadro) e é o gargalo de onde saem os atrasos nos projetos."
  },
  {
    id: 2,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Segundo a convergência dos diagnósticos das cinco equipes de consultoria, qual é a causa-raiz dos seis problemas relatados pela diretoria da ConectaTech?",
    options: [
      "Falta de capital de giro para contratar novos vendedores",
      "Obsolescência da linguagem de programação utilizada nos sistemas",
      "Operação em silos departamentais, sem objetivos comuns nem gestão por indicadores",
      "Excesso de burocracia imposta pelas auditorias externas"
    ],
    answer: 2,
    rationale: "As cinco equipes convergem no diagnóstico de que a ConectaTech opera em silos, sem objetivos compartilhados, processos padronizados ou gestão orientada por indicadores."
  },
  {
    id: 3,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "No Ciclo de Problemas mapeado pela equipe de Crescimento e Eficiência, por que se afirma que a ConectaTech 'paga duas vezes'?",
    options: [
      "Porque paga impostos estaduais e federais em duplicidade",
      "Porque paga para conquistar o cliente e depois gasta novamente em marketing para substituí-lo quando ele cancela",
      "Porque remunera desenvolvedores e analistas de suporte pelo mesmo chamado",
      "Porque contrata duas licenças de ERP para cada departamento"
    ],
    answer: 1,
    rationale: "Falhas e atrasos sobrecarregam o suporte, geram cancelamentos e obrigam a empresa a gastar mais em marketing para repor os clientes perdidos."
  },
  {
    id: 4,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "No Diagrama de Ishikawa (6M) aplicado pela equipe de Finanças e Resultados, o uso disperso de planilhas, e-mails e WhatsApp no lugar de sistemas integrados pertence a qual dimensão?",
    options: [
      "Método",
      "Meio ambiente",
      "Máquina (Tecnologia)",
      "Mão de obra"
    ],
    answer: 2,
    rationale: "A dimensão Máquina (Tecnologia) abrange ferramentas dispersas (planilhas, e-mails, WhatsApp) e a ausência de sistema de Help Desk com SLA."
  },
  {
    id: 5,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "No Diagrama de Ishikawa (6M) da ConectaTech, a ausência de separação contábil entre custos fixos e variáveis e a falta de KPIs pertencem à dimensão:",
    options: [
      "Material (Informação)",
      "Medida",
      "Método",
      "Meio ambiente"
    ],
    answer: 1,
    rationale: "A dimensão Medida trata da falta de acompanhamento de KPIs financeiros/operacionais e da ausência de separação entre custos fixos e variáveis."
  },
  {
    id: 6,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Na técnica dos 5 Porquês aplicada ao descontrole financeiro da ConectaTech, qual é o primeiro elo imediato identificado para o aumento dos custos?",
    options: [
      "Aumento da carga tributária sobre serviços de TI",
      "Excesso de horas extras e retrabalho",
      "Reajuste acima da inflação nos contratos de nuvem",
      "Queda na taxa de câmbio do dólar"
    ],
    answer: 1,
    rationale: "No 1º Porquê, os custos sobem devido ao excesso de horas extras e retrabalho causados por atrasos e mudanças descontroladas de escopo."
  },
  {
    id: 7,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Qual é a postura metodológica da equipe de Pessoas e Cultura quanto às causas dos problemas organizacionais antes da fase de linha de base?",
    options: [
      "Atribui a culpa exclusivamente à falta de comprometimento individual dos desenvolvedores",
      "Trata a fragilidade de escuta, feedback e desenvolvimento como hipóteses a serem verificadas",
      "Considera o clima organizacional irrelevante para os atrasos técnicos",
      "Propõe a demissão imediata de 20% da equipe técnica"
    ],
    answer: 1,
    rationale: "Pessoas e Cultura trata essas causas como hipóteses diagnósticas a validar por entrevistas, 1:1 e pesquisa de clima, evitando culpar apenas o indivíduo."
  },
  {
    id: 8,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Quais são as três raízes de execução identificadas pela equipe de Execução na ConectaTech?",
    options: [
      "Falta de orçamento, equipamentos antigos e excesso de reuniões",
      "Trabalho simultâneo demais, papéis indefinidos e falta de acompanhamento",
      "Ausência de vendedores, preços altos e baixa qualidade visual",
      "Turnos noturnos, falta de férias e metas agressivas"
    ],
    answer: 1,
    rationale: "A equipe de Execução identifica três raízes: trabalho simultâneo demais (sem limite de WIP), papéis indefinidos (falta de RACI) e falta de acompanhamento (sem PDCA)."
  },
  {
    id: 9,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Sobre a metodologia e os limites do relatório consolidado da ConectaTech, é correto afirmar que:",
    options: [
      "Os balanços contábeis reais dos últimos 5 anos foram auditados pela Receita Federal",
      "Os valores apresentados são projeções e simulações a serem substituídas por dados reais na fase de linha de base",
      "Houve vendas reais realizadas pelos alunos durante o semestre",
      "A empresa possui 500 funcionários distribuídos em dez filiais"
    ],
    answer: 1,
    rationale: "Como a ConectaTech é fictícia e não houve vendas reais, os valores são simulações/premissas que devem ser substituídas por dados reais na Fase 1 (Linha de base)."
  },
  {
    id: 10,
    pillar: "diagnostico",
    pillarLabel: "1. Diagnóstico e Caso ConectaTech",
    question: "Por que a proporção de 35 desenvolvedores para 20 profissionais de Atendimento e Suporte agrava a crise na ConectaTech?",
    options: [
      "Porque os 20 atendentes ganham salários maiores que os desenvolvedores",
      "Porque cada novo sistema entregue pelos 35 desenvolvedores aumenta o volume de chamados sem que o suporte cresça no mesmo ritmo",
      "Porque o suporte é terceirizado fora do país",
      "Porque os desenvolvedores não têm acesso à internet"
    ],
    answer: 1,
    rationale: "Cada sistema entregue aumenta a base atendida e o volume de chamados, sobrecarregando a equipe fixa de 20 pessoas no suporte."
  },
  {
    id: 11,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Na proposta da equipe de Estratégia, qual é a sequência lógica que conecta as cinco ferramentas utilizadas?",
    options: [
      "ROI → KPI → OKR → GUT → SWOT",
      "SWOT mostra onde está → GUT decide o que atacar primeiro → OKR define aonde chegar → KPI mede o caminho → ROI comprova se valeu a pena",
      "OKR → SWOT → ROI → GUT → KPI",
      "GUT → ROI → SWOT → KPI → OKR"
    ],
    answer: 1,
    rationale: "As cinco ferramentas formam um ciclo lógico: SWOT (diagnóstico), GUT (priorização), OKR (objetivos com prazo), KPI (medição contínua) e ROI (retorno financeiro)."
  },
  {
    id: 12,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Na Matriz SWOT da ConectaTech, qual dos itens abaixo é classificado como uma OPORTUNIDADE (fator externo positivo)?",
    options: [
      "Equipe técnica grande com 35 desenvolvedores",
      "Pequenas e médias empresas digitalizando a gestão",
      "Áreas trabalhando em silos departamentais",
      "Concorrentes com entrega mais rápida"
    ],
    answer: 1,
    rationale: "PMEs digitalizando a gestão e demanda por suporte de qualidade são fatores externos favoráveis (Oportunidades). Equipe grande é Força; silos são Fraqueza; concorrentes são Ameaça."
  },
  {
    id: 13,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Qual é a principal recomendação estratégica extraída da leitura cruzada da Matriz SWOT da ConectaTech?",
    options: [
      "Vender a carteira de clientes para os concorrentes mais rápidos",
      "Usar a força da equipe técnica interna para construir uma ferramenta de gestão e corrigir as fraquezas de dados e foco",
      "Encerrar o departamento de suporte técnico e focar apenas em hardware",
      "Reduzir o portfólio para apenas um produto simples"
    ],
    answer: 1,
    rationale: "A recomendação é aproveitar a Força (equipe técnica capaz) para eliminar as Fraquezas (falta de indicadores e silos), desenvolvendo internamente o sistema de gestão."
  },
  {
    id: 14,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Na Matriz GUT elaborada pela equipe de Estratégia, qual problema ficou em 1º lugar em prioridade, atingindo a pontuação máxima de 125 pontos?",
    options: [
      "Custos operacionais subindo",
      "Clientes insatisfeitos com o suporte",
      "Colaboradores desmotivados",
      "Falhas de comunicação entre departamentos"
    ],
    answer: 1,
    rationale: "Clientes insatisfeitos com o suporte recebeu G=5, U=5 e T=5 (5 × 5 × 5 = 125 pontos), pois gera cancelamento imediato e dano reputacional."
  },
  {
    id: 15,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Na Matriz GUT da ConectaTech, por que 'Custos operacionais subindo' ficou na última posição (6º lugar, 48 pontos)?",
    options: [
      "Porque a empresa tem recursos financeiros ilimitados",
      "Porque boa parte do aumento de custos decorre de atrasos e retrabalho; ao atacá-los primeiro, os custos caem junto",
      "Porque os custos operacionais estão caindo naturalmente",
      "Porque a equipe de Estratégia não analisa indicadores financeiros"
    ],
    answer: 1,
    rationale: "Os custos elevados são consequência direta dos atrasos e do retrabalho. Atacar suporte, prazos e indicadores primeiro reduz os custos na origem."
  },
  {
    id: 16,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Qual é a diferença conceitual entre KPI e OKR apresentada no relatório?",
    options: [
      "KPI é exclusivo do RH e OKR é exclusivo do Financeiro",
      "KPI é um termômetro permanente de monitoramento; OKR é uma meta de mudança com prazo definido",
      "KPI não usa números e OKR usa apenas metas qualitativas",
      "KPI é anual e OKR é diário"
    ],
    answer: 1,
    rationale: "O KPI mede continuamente a saúde de um processo (ex.: tempo médio de resposta), enquanto o OKR estabelece um salto/meta de transformação com prazo (ex.: reduzir para 4h no trimestre)."
  },
  {
    id: 17,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Qual dos seguintes Resultados-Chave (KR) pertence ao Objetivo 1 dos OKRs ('Transformar o suporte em diferencial da ConectaTech')?",
    options: [
      "Aumentar para 80% a parcela de projetos entregues no prazo",
      "Reduzir o tempo de primeira resposta para até 4 horas úteis",
      "Calcular o ROI de 100% dos investimentos acima de R$ 20 mil",
      "Reduzir em 15% o custo operacional por projeto"
    ],
    answer: 1,
    rationale: "O Objetivo 1 trata do suporte e possui três KRs: CSAT >= 85%, tempo de primeira resposta <= 4h úteis e 70% de resolução no primeiro contato."
  },
  {
    id: 18,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "No desdobramento dos OKRs por departamento, qual é o papel específico do setor Comercial e Marketing para evitar atrasos nos projetos?",
    options: [
      "Programar os módulos de banco de dados em PostgreSQL",
      "Só fechar prazos com o cliente após cronograma validado por Tecnologia e coletar a satisfação pós-venda",
      "Aprovar o Orçamento Base Zero de todos os setores",
      "Conduzir as oficinas de Comunicação Não Violenta"
    ],
    answer: 1,
    rationale: "Para evitar promessas irreais, Comercial e Marketing só fecha prazos com cronograma validado por Tecnologia, além de coletar a satisfação pós-venda."
  },
  {
    id: 19,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Na proposta da equipe de Estratégia, um investimento de R$ 75.000 gera um retorno esperado de R$ 180.000 em 12 meses. Qual é o ROI calculado e o tempo de payback?",
    options: [
      "ROI de 240% e payback de 3 meses",
      "ROI de 140% e payback de 5 meses",
      "ROI de 105% e payback de 8 meses",
      "ROI de 75% e payback de 12 meses"
    ],
    answer: 1,
    rationale: "ROI = (180.000 - 75.000) / 75.000 × 100 = 140%. Com retorno médio de R$ 15.000/mês, os R$ 75.000 se pagam em 5 meses."
  },
  {
    id: 20,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Nos rituais de gestão definidos pela equipe de Estratégia, qual é a periodicidade prevista para a revisão da Matriz SWOT?",
    options: [
      "Semanal",
      "Mensal",
      "Trimestral",
      "Semestral"
    ],
    answer: 3,
    rationale: "Os rituais são: Semanal (check-in de KRs), Mensal (painel de KPIs e GUT), Trimestral (fechamento de OKRs) e Semestral (revisão da SWOT)."
  },
  {
    id: 21,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "Segundo a equipe de Estratégia, qual é o critério de sucesso para os OKRs ao final de 6 meses e como funciona o semáforo de resultados?",
    options: [
      "100% dos KRs com nota 1,0; resultado amarelo encerra o projeto",
      "Pelo menos 70% dos KRs com nota >= 0,7; resultado vermelho (fora da meta e piorando) leva o problema para a Matriz GUT",
      "50% dos KRs atingidos; resultado verde exige revisão imediata de escopo",
      "Apenas o Objetivo 3 precisa ser atingido"
    ],
    answer: 1,
    rationale: "Considera-se sucesso quando >= 70% dos KRs atingem nota >= 0,7. No semáforo, verde está na meta, amarelo melhora fora da meta e vermelho piora fora da meta (vai para a GUT)."
  },
  {
    id: 22,
    pillar: "estrategia",
    pillarLabel: "2. Pilar Estratégia",
    question: "No retorno esperado da proposta de Estratégia (R$ 180 mil em 12 meses), qual item representa a maior fatia do ganho financeiro?",
    options: [
      "Redução de horas extras (R$ 30.000)",
      "Clientes retidos: evitar o cancelamento de 3 contratos de suporte de R$ 2.500/mês (R$ 90.000)",
      "Menos retrabalho e multas contratuais (R$ 60.000)",
      "Venda de equipamentos usados (R$ 45.000)"
    ],
    answer: 1,
    rationale: "Evitar o cancelamento de 3 contratos de R$ 2.500/mês durante 12 meses gera R$ 90.000, representando metade de todo o retorno esperado."
  },
  {
    id: 23,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "No programa 'Pessoas Conectadas', qual é a periodicidade e a pauta mínima recomendada para as reuniões 1:1?",
    options: [
      "Anual, de 2 horas, focada apenas em reajuste salarial",
      "Quinzenal, de 20 a 30 minutos, cobrindo conquistas, obstáculos, necessidades de apoio e compromissos",
      "Diária, de 5 minutos, apenas para cobrar horas extras",
      "Semestral, de 1 hora, aplicada somente a gerentes"
    ],
    answer: 1,
    rationale: "As reuniões 1:1 são encontros quinzenais de 20 a 30 minutos entre líder e liderado com pauta mínima: conquistas, obstáculos, apoio e compromissos."
  },
  {
    id: 24,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Quais são os quatro componentes que estruturam o diálogo na Comunicação Não Violenta (CNV), proposta por Marshall Rosenberg?",
    options: [
      "Planejar, Executar, Verificar e Agir",
      "Observação, Sentimentos, Necessidades e Pedido",
      "Forças, Fraquezas, Oportunidades e Ameaças",
      "Gravidade, Urgência, Tendência e Impacto"
    ],
    answer: 1,
    rationale: "A CNV estrutura-se em: Observação (fatos sem julgamento), Sentimentos, Necessidades e Pedido (ação concreta e viável)."
  },
  {
    id: 25,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Qual limite importante o relatório estabelece sobre o uso da Comunicação Não Violenta (CNV) na ConectaTech?",
    options: [
      "Só pode ser usada por diretores",
      "Não substitui processos formais para apuração de assédio, discriminação ou infrações",
      "Proíbe o registro escrito de acordos entre departamentos",
      "Deve ser aplicada apenas no atendimento telefônico externo"
    ],
    answer: 1,
    rationale: "O relatório ressalta expressamente que a CNV melhora o diálogo cotidiano, mas não substitui canais e processos formais de apuração de assédio, discriminação ou infrações."
  },
  {
    id: 26,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Qual é o objetivo central do Feedback 360° proposto para a ConectaTech e qual risco deve ser evitado?",
    options: [
      "Criar um ranking público para demitir os piores colocados",
      "Reunir percepções de múltiplos avaliadores para orientar o desenvolvimento, evitando uso como exposição ou punição",
      "Substituir as reuniões 1:1 e os PDIs",
      "Avaliar exclusivamente o desempenho financeiro dos vendedores"
    ],
    answer: 1,
    rationale: "O Feedback 360° combina autoavaliação, gestores, colegas e liderados para orientar o desenvolvimento profissional, nunca devendo ser usado de forma punitiva."
  },
  {
    id: 27,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "No Plano de Desenvolvimento Individual (PDI), as metas construídas entre colaborador e liderança devem seguir o critério SMART. O que significa a sigla SMART?",
    options: [
      "Simples, Modernas, Ágeis, Rápidas e Técnicas",
      "Específicas, Mensuráveis, Atingíveis, Relevantes e com Prazo definido (Temporais)",
      "Sistêmicas, Mensais, Auditáveis, Reais e Totais",
      "Sociais, Motivacionais, Analíticas, Racionais e Táticas"
    ],
    answer: 1,
    rationale: "SMART (Doran, 1981) significa Specific (Específica), Measurable (Mensurável), Achievable (Atingível), Relevant (Relevante) e Time-bound (Temporal/com prazo)."
  },
  {
    id: 28,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Segundo Jacob Morgan (2017), citado no relatório, a Experiência do Colaborador (EX) resulta da interação entre quais três ambientes?",
    options: [
      "Financeiro, Comercial e Jurídico",
      "Cultural, Tecnológico e Físico",
      "Interno, Externo e Concorrencial",
      "Operacional, Tático e Estratégico"
    ],
    answer: 1,
    rationale: "Para Jacob Morgan (2017), a Experiência do Colaborador resulta da interação entre os ambientes cultural, tecnológico e físico."
  },
  {
    id: 29,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Na pesquisa de clima proposta no Apêndice A (Experiência do Colaborador), qual regra protege o anonimato dos respondentes na divulgação dos resultados?",
    options: [
      "Os nomes são divulgados apenas para os gerentes de área",
      "Os resultados são apresentados de forma agregada por departamento e não são divulgados recortes com menos de cinco respondentes",
      "A pesquisa é respondida em papel sem identificação do setor",
      "Apenas colaboradores com mais de 2 anos de empresa respondem"
    ],
    answer: 1,
    rationale: "Para preservar o sigilo e a LGPD, os dados são apresentados de forma agregada por departamento e recortes com menos de 5 respondentes não são divulgados."
  },
  {
    id: 30,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "De acordo com o Quadro 10 (relação entre problemas e ferramentas de Pessoas e Cultura), qual dupla de ferramentas atua diretamente sobre a insatisfação dos clientes com o suporte?",
    options: [
      "Feedback 360° e Pesquisa de Clima",
      "PDI e CNV",
      "1:1 e eNPS",
      "OBZ e RACI"
    ],
    answer: 1,
    rationale: "O PDI capacita tecnicamente o atendimento (ex.: documentação de chamados) e a CNV qualifica a comunicação com o cliente e com o Desenvolvimento."
  },
  {
    id: 31,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Além das cinco ferramentas principais, qual rito específico a equipe de Pessoas e Cultura propõe para reduzir falhas de repasse entre áreas técnicas?",
    options: [
      "Um encontro mensal entre representantes de Suporte e Desenvolvimento para revisar incidentes recorrentes",
      "Uma festa trimestral de confraternização",
      "Um rodízio diário de recepcionistas",
      "Uma auditoria contábil semanal"
    ],
    answer: 0,
    rationale: "Propõe-se um encontro mensal entre Suporte e Desenvolvimento para revisar incidentes recorrentes, identificar falhas de repasse e definir responsáveis."
  },
  {
    id: 32,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Qual das metas abaixo foi estabelecida pela equipe de Pessoas e Cultura para acompanhar o programa 'Pessoas Conectadas'?",
    options: [
      "Cumprimento de 1:1 >= 90% e cobertura de PDIs >= 90%",
      "Participação no Feedback 360° de 100% obrigatória",
      "Aumento de 10% nos conflitos formais",
      "Redução da carga horária de treinamento para 2h/ano"
    ],
    answer: 0,
    rationale: "As metas de Pessoas e Cultura incluem cumprimento de 1:1 >= 90%, cobertura de PDIs >= 90%, participação no Feedback 360° >= 85% e queda de 30% nos conflitos formais."
  },
  {
    id: 33,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "No questionário de clima (Apêndice A), a afirmação 'Conflitos de trabalho são tratados com diálogo, sem exposição ou punição' avalia qual dimensão?",
    options: [
      "Desenvolvimento (PDI)",
      "Comunicação (CNV)",
      "Experiência (EX)",
      "Reuniões 1:1"
    ],
    answer: 1,
    rationale: "No Quadro A.1 do Apêndice A, as afirmações 3, 4 e 5 avaliam a dimensão Comunicação (CNV)."
  },
  {
    id: 34,
    pillar: "pessoas",
    pillarLabel: "3. Pilar Pessoas e Cultura",
    question: "Segundo o CIPD (2026), citado na seção de Experiência do Colaborador, o que a organização precisa fazer após aplicar uma pesquisa de clima?",
    options: [
      "Arquivar os dados por cinco anos sem divulgar",
      "Comunicar os achados aos colaboradores e executar ações concretas sobre eles",
      "Aplicar advertências aos departamentos com notas baixas",
      "Substituir todos os líderes que receberam críticas"
    ],
    answer: 1,
    rationale: "Dar voz ao colaborador exige que a empresa dê retorno transparente sobre os achados da pesquisa e execute planos de ação concretos."
  },
  {
    id: 35,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Como a filosofia Kaizen é operacionalizada na rotina da ConectaTech pela equipe de Crescimento e Eficiência?",
    options: [
      "Por meio de consultorias externas semestrais de alto custo",
      "Por meio de reuniões semanais de até 15 minutos por departamento, atacando um desperdício por vez via PDCA",
      "Por meio de relatórios mensais de 50 páginas escritos pela diretoria",
      "Por meio de bonificações individuais sem registro de processos"
    ],
    answer: 1,
    rationale: "Cada departamento realiza uma reunião semanal de no máximo 15 minutos, com facilitador em rodízio, escolhendo um desperdício para testar melhoria via PDCA."
  },
  {
    id: 36,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Qual exemplo de melhoria Kaizen foi proposto especificamente para o departamento Comercial evitar falhas na passagem de informações ao time técnico?",
    options: [
      "Base de conhecimento com respostas prontas de suporte",
      "Formulário padrão de passagem do cliente do Comercial para o Desenvolvimento",
      "Checklist de código em Python",
      "Mural físico de aniversariantes"
    ],
    answer: 1,
    rationale: "No Quadro 12, o desperdício 'informações do cliente que não chegam ao time técnico' é atacado com um formulário padrão de passagem Comercial -> Desenvolvimento."
  },
  {
    id: 37,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Qual é a fórmula utilizada no relatório para calcular o LTV (Lifetime Value) de um cliente da ConectaTech?",
    options: [
      "LTV = Gasto total em marketing / Número de novos clientes",
      "LTV = Ticket médio mensal × Margem × Tempo médio de permanência",
      "LTV = Receita bruta - Despesas fixas operacionais",
      "LTV = Lucro líquido / Patrimônio líquido médio"
    ],
    answer: 1,
    rationale: "O LTV mede o valor gerado pelo cliente durante toda a relação: Ticket médio mensal × Margem × Tempo médio de permanência (em meses)."
  },
  {
    id: 38,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Considerando um ticket médio mensal de R$ 2.000 e margem de 40%, qual é o LTV no cenário de 'suporte melhorado' (30 meses) comparado ao de 'suporte ruim' (12 meses)?",
    options: [
      "R$ 60.000 contra R$ 24.000",
      "R$ 24.000 no suporte melhorado contra R$ 9.600 no suporte ruim",
      "R$ 19.200 contra R$ 12.000",
      "R$ 30.000 contra R$ 12.000"
    ],
    answer: 1,
    rationale: "Suporte melhorado: 2.000 × 0,40 × 30 = R$ 24.000. Suporte ruim: 2.000 × 0,40 × 12 = R$ 9.600."
  },
  {
    id: 39,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "No exemplo ilustrativo de CAC (R$ 6.000 por cliente), ticket médio de R$ 2.000 e margem de 40%, em quantos meses a ConectaTech recupera o custo de aquisição?",
    options: [
      "3 meses",
      "7,5 meses",
      "12 meses",
      "15 meses"
    ],
    answer: 1,
    rationale: "A margem mensal por cliente é R$ 2.000 × 40% = R$ 800/mês. Dividindo R$ 6.000 por R$ 800/mês, o payback do CAC é de 7,5 meses."
  },
  {
    id: 40,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Qual é o parâmetro de saúde financeira adotado no relatório para a relação LTV/CAC?",
    options: [
      "LTV/CAC igual ou inferior a 1",
      "LTV/CAC igual ou superior a 3",
      "LTV/CAC exatamente igual a 1,6",
      "LTV/CAC menor que 0,5"
    ],
    answer: 1,
    rationale: "A relação LTV/CAC deve ser >= 3. No cenário de referência (R$ 19.200 / R$ 6.000 = 3,2), a relação é saudável; se cair para 1,6, o crescimento gera pouco lucro."
  },
  {
    id: 41,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Qual solução de remanejamento de pessoas a equipe de Crescimento e Eficiência propõe para aliviar o suporte sem realizar demissões?",
    options: [
      "Transferir definitivamente 15 desenvolvedores para o atendimento telefônico",
      "Criar um sistema de rodízio em que desenvolvedores apoiam o suporte técnico de segundo nível nos sistemas que criaram",
      "Contratar estagiários para substituir os analistas sêniores",
      "Fechar o atendimento ao cliente às sextas-feiras"
    ],
    answer: 1,
    rationale: "Desenvolvedores atuam em rodízio apoiando o suporte de 2º nível nos sistemas que criaram, acelerando soluções e aproximando desenvolvimento e suporte."
  },
  {
    id: 42,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Na estimativa de tamanho de mercado acrescentada na 2ª versão do relatório, o que representa o TAM (Total Addressable Market)?",
    options: [
      "A receita projetada da ConectaTech para o Ano 1 (R$ 13,2 milhões)",
      "O mercado brasileiro total de software e serviços em 2025 (US$ 35,4 bilhões, segundo a ABES)",
      "Apenas as empresas localizadas no estado do Pará",
      "O total de microempreendedores individuais (MEIs) do Brasil"
    ],
    answer: 1,
    rationale: "O TAM representa o mercado total endereçável: o setor brasileiro de software e serviços, que movimentou US$ 35,4 bilhões segundo a ABES."
  },
  {
    id: 43,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "O que indica o fato de o SOM da ConectaTech (R$ 13,2 milhões/ano) corresponder a aproximadamente 0,51% do SAM (R$ 2,58 bilhões/ano)?",
    options: [
      "Que o mercado está saturado e não há espaço para crescer",
      "Que a meta de receita do plano é factível, com amplo espaço para crescimento sem precisar dominar o mercado",
      "Que a empresa sofrerá prejuízo operacional certo",
      "Que o ticket médio deve ser reduzido pela metade"
    ],
    answer: 1,
    rationale: "Conquistar cerca de meio por cento (0,51%) do mercado endereçável disponível (SAM) demonstra que a meta de R$ 13,2 milhões no Ano 1 é realista."
  },
  {
    id: 44,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Como o Teste de Ellis (Ellis e Brown, 2017) avalia se uma empresa atingiu o PMF (Product-Market Fit)?",
    options: [
      "Medindo o lucro líquido dividido pelo ativo total",
      "Perguntando aos clientes como se sentiriam se não pudessem mais usar o produto; há sinal de ajuste quando >= 40% respondem 'muito decepcionados'",
      "Verificando se o site tem mais de 1 milhão de acessos por dia",
      "Calculando o custo de aquisição dividido pelo número de vendedores"
    ],
    answer: 1,
    rationale: "No Teste de Ellis, atingir 40% ou mais de clientes respondendo que ficariam 'muito decepcionados' sem o produto indica forte adequação produto-mercado (PMF)."
  },
  {
    id: 45,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Na análise de PMF da ConectaTech, o que os indicadores atuais (NPS de 15, churn de 15% a.a. e SLA de 60%) revelam?",
    options: [
      "Que não existe demanda no mercado para sistemas de gestão",
      "Que o produto tem mercado, mas o ajuste está enfraquecido pela experiência ruim de suporte e pelos atrasos",
      "Que a empresa já atingiu o nível máximo de excelência operacional",
      "Que os preços cobrados são baixos demais"
    ],
    answer: 1,
    rationale: "A relação LTV/CAC de 3,2 mostra que há mercado, mas o NPS baixo (15), churn alto (15%) e SLA de 60% mostram que o suporte e os atrasos enfraquecem o PMF."
  },
  {
    id: 46,
    pillar: "crescimento",
    pillarLabel: "4. Pilar Crescimento e Eficiência",
    question: "Qual ação estratégica é proposta ao cruzar o resultado do Teste de Ellis (PMF) com o LTV por perfil de cliente?",
    options: [
      "Encerrar o atendimento aos clientes mais antigos",
      "Concentrar esforços de Comercial e Marketing no segmento com maior proporção de 'muito decepcionados' e maior LTV",
      "Distribuir o orçamento de marketing igualmente entre todos os perfis",
      "Eliminar a pesquisa de satisfação do pós-venda"
    ],
    answer: 1,
    rationale: "O perfil com maior proporção de 'muito decepcionados' e maior LTV revela onde o produto entrega mais valor, orientando o investimento de aquisição (CAC)."
  },
  {
    id: 47,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Na proposta da equipe de Execução, qual é o fluxo integrado que conecta as cinco ferramentas operacionais?",
    options: [
      "PDCA → WIP → Kanban → 5W2H → RACI",
      "RACI (quem) → 5W2H (plano) → Kanban (fluxo) → WIP (ritmo) → PDCA (aprendizado)",
      "Kanban → RACI → PDCA → 5W2H → WIP",
      "5W2H → PDCA → RACI → WIP → Kanban"
    ],
    answer: 1,
    rationale: "A sequência é: RACI define o dono, 5W2H estrutura o plano, Kanban dá visibilidade ao fluxo, WIP limita a sobrecarga e PDCA mede e corrige continuamente."
  },
  {
    id: 48,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Qual problema específico o Limite de WIP (Work in Progress) combate no quadro Kanban da ConectaTech?",
    options: [
      "A falta de computadores no escritório",
      "O hábito de 'começar tudo e terminar pouco', que gera sobrecarga, troca de contexto e atrasos",
      "O excesso de documentação técnica nos projetos",
      "A baixa rotatividade de clientes no comercial"
    ],
    answer: 1,
    rationale: "O limite de WIP impede que a equipe abra tarefas simultâneas demais, reduzindo a troca de contexto e acelerando a conclusão das entregas."
  },
  {
    id: 49,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "No exemplo ilustrativo da equipe de Execução, um Squad Financeiro possui 3 desenvolvedores e 1 QA. Com a coluna 'Em andamento' limitada a 3 tarefas, o que acontece quando surge uma 4ª tarefa?",
    options: [
      "Ela é iniciada imediatamente pelo QA",
      "Ela só entra na coluna 'Em andamento' quando uma das 3 tarefas atuais sair",
      "Ela é descartada automaticamente do sistema",
      "O limite de WIP é dobrado sem aviso"
    ],
    answer: 1,
    rationale: "Regra do sistema puxado com limite de WIP: nenhuma nova tarefa entra na etapa enquanto uma tarefa em andamento não for concluída ou avançar."
  },
  {
    id: 50,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Quais são as cinco colunas propostas para o quadro Kanban da ConectaTech?",
    options: [
      "Ideias, Orçamento, Venda, Faturamento e Pós-venda",
      "Backlog, A fazer, Em andamento, Em revisão e Concluído",
      "Planejar, Executar, Verificar, Agir e Arquivar",
      "Urgente, Importante, Médio, Baixo e Descartado"
    ],
    answer: 1,
    rationale: "O quadro Kanban proposto organiza o fluxo nas colunas: Backlog, A fazer, Em andamento, Em revisão e Concluído."
  },
  {
    id: 51,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Na ferramenta 5W2H, o que representam os dois 'H' (How e How much)?",
    options: [
      "Hora e Histórico",
      "Como (método/procedimento) e Quanto custa (orçamento/recursos)",
      "Hierarquia e Habilidade",
      "Homologação e Hardware"
    ],
    answer: 1,
    rationale: "Os 5W são What, Why, Where, When, Who; os 2H são How (como será executado) e How much (quanto vai custar)."
  },
  {
    id: 52,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Quais são as duas 'regras de ouro' da Matriz RACI destacadas no relatório?",
    options: [
      "Todos devem ser A e ninguém pode ser I",
      "Apenas um A (Accountable) por atividade e nenhuma atividade sem R (Responsible)",
      "Pelo menos três A por tarefa e no máximo um C",
      "O diretor sempre deve ser R em todas as linhas"
    ],
    answer: 1,
    rationale: "Para evitar conflito de autoridade e tarefas sem dono, cada atividade deve ter exatamente um A (aprovador/dono) e pelo menos um R (executor)."
  },
  {
    id: 53,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Na Matriz RACI de exemplo da ConectaTech (Quadro 17), na atividade 'Levantar requisitos com o cliente', qual é o papel de Tecnologia e qual é o papel de Comercial e Marketing?",
    options: [
      "Tecnologia é A e Comercial/Marketing é I",
      "Tecnologia é R (executa) e Comercial/Marketing é A (responde)",
      "Ambos são apenas C (consultados)",
      "Tecnologia é I e Comercial/Marketing é R"
    ],
    answer: 1,
    rationale: "No Quadro 17, para 'Levantar requisitos com o cliente', Tecnologia executa (R), Comercial/Marketing responde (A) e Suporte é consultado (C)."
  },
  {
    id: 54,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "No plano de ação 5W2H da equipe de Execução, onde começa o piloto do Kanban + WIP e qual é o pedido feito à diretoria?",
    options: [
      "Começa no Financeiro por 12 meses sem patrocinador",
      "Começa na Tecnologia (piloto de 8 semanas), pedindo à diretoria a aprovação do piloto e a nomeação de um patrocinador",
      "Começa no RH com duração de 1 dia",
      "Começa simultaneamente em todos os setores sem treinamento"
    ],
    answer: 1,
    rationale: "A equipe pede à diretoria a aprovação de um piloto de 8 semanas na Tecnologia e a nomeação de um patrocinador executivo para garantir adesão."
  },
  {
    id: 55,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "No ciclo PDCA mensal proposto pela equipe de Execução, o que é verificado especificamente na etapa 'Check' (Verificar)?",
    options: [
      "Apenas o saldo bancário da empresa",
      "Se o lead time caiu, se as ações do 5W2H estão no prazo e se há alguma tarefa sem dono",
      "A folha de pagamento e os benefícios do RH",
      "O layout visual das redes sociais"
    ],
    answer: 1,
    rationale: "Na etapa Check mensal, verifica-se a queda do lead time, o cumprimento dos prazos do 5W2H e a existência de tarefas sem responsável (RACI)."
  },
  {
    id: 56,
    pillar: "execucao",
    pillarLabel: "5. Pilar Execução",
    question: "Quais indicadores de fluxo a equipe de Execução utiliza para medir a eficácia do Kanban + WIP?",
    options: [
      "ROE, ROA, EBITDA e TCO",
      "Lead time, vazão semanal, itens bloqueados e vezes em que o limite de WIP estourou",
      "CSAT, NPS, eNPS e Turnover",
      "TAM, SAM, SOM e Teste de Ellis"
    ],
    answer: 1,
    rationale: "O fluxo Kanban + WIP é monitorado por lead time, vazão semanal (throughput), itens bloqueados e violações do limite de WIP."
  },
  {
    id: 57,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Como funciona o Orçamento Base Zero (OBZ) integrado ao PDCA na governança financeira da ConectaTech?",
    options: [
      "Repete o orçamento do ano anterior acrescido de 10% automaticamente",
      "Cada gestor justifica suas despesas a partir da estaca zero, com acompanhamento mensal (orçado × realizado) e alertas para desvios acima de 5%",
      "Elimina todos os custos fixos da empresa no primeiro mês",
      "Permite gastos livres desde que aprovados verbalmente"
    ],
    answer: 1,
    rationale: "No OBZ + PDCA, nenhuma despesa é herdada automaticamente: cada gestor justifica do zero e os desvios > 5% entre orçado e realizado geram ação corretiva."
  },
  {
    id: 58,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "O que representa a Margem de Contribuição (MC) e qual é a projeção para a ConectaTech no Ano 1?",
    options: [
      "É o lucro líquido após impostos; cai de 20% para 15%",
      "É a parcela da receita líquida que sobra após deduzir custos e despesas variáveis para cobrir custos fixos e gerar lucro; sobe de 50,0% para 55,0%",
      "É o total de ativos dividido pelo passivo; mantém-se em 10%",
      "É o imposto sobre vendas; sobe de 12% para 18%"
    ],
    answer: 1,
    rationale: "MC = Receita Líquida - Custos/Despesas Variáveis. Com menos retrabalho e horas extras, os custos variáveis caem de 50% para 45%, elevando a MC de 50,0% para 55,0%."
  },
  {
    id: 59,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "O que o EBITDA mensura e qual é a variação projetada para a ConectaTech entre o Ano 0 e o Ano 1?",
    options: [
      "Mensura o caixa livre após dividendos; cai 15%",
      "Mensura a capacidade de geração operacional de caixa (antes de juros, impostos, depreciação e amortização); cresce 88,3%, indo de 10,0% para 17,1% da receita líquida",
      "Mensura o patrimônio líquido dos sócios; sobe de 5% para 8%",
      "Mensura o custo de aquisição de clientes; cai de R$ 6.000 para R$ 3.000"
    ],
    answer: 1,
    rationale: "O EBITDA reflete o resultado operacional de caixa e salta de R$ 1.056.000 (10,0%) para R$ 1.988.800 (17,1%), um aumento de 88,3%."
  },
  {
    id: 60,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Qual é a diferença entre ROA e ROE na análise financeira da ConectaTech?",
    options: [
      "ROA mede o lucro sobre vendas e ROE mede o custo de software",
      "ROA mede a eficiência na geração de lucros sobre o Ativo Total (3,7% → 9,2%); ROE mede a rentabilidade sobre o Patrimônio Líquido (6,7% → 16,1%)",
      "ROA é usado apenas em bancos e ROE apenas em indústrias",
      "ROA representa despesas fixas e ROE representa despesas variáveis"
    ],
    answer: 1,
    rationale: "ROA (Return on Assets) divide o Lucro Líquido pelo Ativo Total Médio; ROE (Return on Equity) divide o Lucro Líquido pelo Patrimônio Líquido Médio."
  },
  {
    id: 61,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Quais são as três alavancas financeiras que sustentam a projeção do Ano 1 na DRE Gerencial da ConectaTech?",
    options: [
      "Empréstimo bancário, venda de imóveis e corte de 50% dos salários",
      "Expansão de 10% na receita bruta, redução dos custos variáveis de 50% para 45% da receita líquida e economia bruta de R$ 88 mil nas despesas fixas via OBZ",
      "Aumento de impostos, terceirização total e redução do portfólio",
      "Fusão com concorrente, abertura de capital e demissão do suporte"
    ],
    answer: 1,
    rationale: "A DRE projetada apoia-se em: +10% na receita bruta (menor churn e reprecificação), custos variáveis caindo de 50% para 45% e economia de R$ 88 mil via OBZ."
  },
  {
    id: 62,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "O que é o TCO (Total Cost of Ownership) e qual é o valor consolidado em 3 anos para a plataforma ConectaGestão proposta pela equipe de Finanças?",
    options: [
      "É apenas o preço inicial de licença; totaliza R$ 180.000",
      "É a soma de todos os custos diretos e indiretos ao longo do ciclo de vida do ativo tecnológico (CAPEX + OPEX); totaliza R$ 1.122.000 em 3 anos",
      "É a receita bruta acumulada em 3 anos; totaliza R$ 36.000.000",
      "É o valor de revenda dos servidores; totaliza R$ 50.000"
    ],
    answer: 1,
    rationale: "O TCO (Ellram, 1995) considera CAPEX inicial (R$ 330 mil) e OPEX recorrente em 36 meses (R$ 792 mil), totalizando R$ 1.122.000 (média de R$ 374 mil/ano)."
  },
  {
    id: 63,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Na análise de TCO da plataforma ConectaGestão, a inclusão do custo indireto de curva de aprendizado na transição (R$ 50.000) demonstra que o TCO:",
    options: [
      "Ignora custos ocultos de implantação",
      "Adota uma visão sistêmica que inclui impactos indiretos de adaptação das equipes, não apenas o preço de licenciamento",
      "Considera apenas despesas tributárias",
      "Serve exclusivamente para compras de hardware"
    ],
    answer: 1,
    rationale: "O diferencial do TCO é justamente capturar custos indiretos e ocultos (como treinamento e curva de aprendizado) além das licenças e infraestrutura."
  },
  {
    id: 64,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Qual é o tempo de retorno (payback simples) estimado para o investimento inicial de R$ 330.000 da plataforma ConectaGestão (equipe de Finanças)?",
    options: [
      "3 meses",
      "Cerca de 14 meses (13,4 meses)",
      "36 meses",
      "60 meses"
    ],
    answer: 1,
    rationale: "Com fluxo de caixa líquido incremental de R$ 295.680/ano, o investimento inicial de R$ 330.000 retorna em 13,4 meses (arredondado para 14 meses)."
  },
  {
    id: 65,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Quais são as quatro perspectivas do Balanced Scorecard (BSC) de Kaplan e Norton (1997) usadas pela equipe de Finanças para organizar os indicadores?",
    options: [
      "Produto, Preço, Praça e Promoção",
      "Financeira, Clientes, Processos Internos e Aprendizado e Crescimento",
      "Estratégia, Pessoas, Execução e Tecnologia",
      "Planejar, Executar, Verificar e Agir"
    ],
    answer: 1,
    rationale: "O BSC equilibra resultados financeiros e vetores futuros em quatro perspectivas: Financeira, Clientes, Processos Internos e Aprendizado e Crescimento."
  },
  {
    id: 66,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Na Fase 4 do cronograma de Finanças (meses 9 a 12), qual ação corretiva específica é prevista para contratos deficitários?",
    options: [
      "Cancelar todos os contratos antigos sem aviso",
      "Reprecificar contratos com Margem de Contribuição inferior a 40%",
      "Conceder desconto de 50% para clientes inadimplentes",
      "Transferir os contratos para outra empresa"
    ],
    answer: 1,
    rationale: "Na etapa Act financeira (meses 9 a 12), contratos deficitários com Margem de Contribuição inferior a 40% passam por reprecificação."
  },
  {
    id: 67,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Na 2ª versão do relatório, como foi resolvido o problema de haver cinco sistemas distintos (dois deles com o mesmo nome 'ConectaGestão')?",
    options: [
      "Descartando todas as soluções tecnológicas propostas pelos alunos",
      "Reunindo as funções em uma plataforma única modular chamada ConectaGestão 360, com banco de dados único (PostgreSQL) e conformidade com a LGPD",
      "Mantendo cinco bancos de dados separados sem integração",
      "Adotando apenas planilhas compartilhadas"
    ],
    answer: 1,
    rationale: "As cinco propostas foram consolidadas nos módulos da plataforma ConectaGestão 360 (React, Node.js, PostgreSQL e Power BI), com cadastro único e conformidade LGPD."
  },
  {
    id: 68,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "Qual é a sequência correta das quatro fases do Cronograma Único de Implantação (12 meses) da ConectaTech?",
    options: [
      "1 — Pilotos; 2 — Consolidação; 3 — Linha de base; 4 — Expansão",
      "1 — Linha de base (Mês 1); 2 — Pilotos (Meses 2–3); 3 — Expansão (Meses 4–6); 4 — Consolidação (Meses 7–12)",
      "1 — Expansão; 2 — Linha de base; 3 — Consolidação; 4 — Pilotos",
      "1 — Auditoria final; 2 — Pilotos; 3 — Linha de base; 4 — Encerramento"
    ],
    answer: 1,
    rationale: "O cronograma único organiza-se em: Fase 1 Linha de base (Mês 1), Fase 2 Pilotos (Meses 2–3), Fase 3 Expansão (Meses 4–6) e Fase 4 Consolidação (Meses 7–12)."
  },
  {
    id: 69,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "No Painel Unificado de Metas (Quadro 23), como foram harmonizadas as metas divergentes das equipes para 'Projetos entregues no prazo' (linha de base de 45%)?",
    options: [
      "Mantendo apenas a meta mais baixa de 50%",
      "Escalando em horizontes: >= 80% em 6 meses, >= 85% em 12 meses e >= 95% no longo prazo",
      "Exigindo 100% de entrega no prazo já no primeiro mês",
      "Eliminando o indicador do painel"
    ],
    answer: 1,
    rationale: "As metas divergentes foram harmonizadas em horizontes progressivos: >= 80% em 6 meses (Estratégia/Finanças), >= 85% em 12 meses (Execução) e >= 95% no longo prazo (Crescimento)."
  },
  {
    id: 70,
    pillar: "financas",
    pillarLabel: "6. Pilar Finanças e Consolidação",
    question: "No Quadro 24 (Riscos e medidas preventivas), qual medida preventiva é recomendada para evitar que as 'Metas fiquem desconectadas da realidade'?",
    options: [
      "Copiar as metas de multinacionais americanas",
      "Estabelecer a linha de base com dados reais antes de fixar metas definitivas",
      "Não divulgar as metas para os colaboradores",
      "Alterar as metas toda semana conforme o humor da diretoria"
    ],
    answer: 1,
    rationale: "Como o caso partiu de simulações, levantar a linha de base real no Mês 1 é a medida preventiva essencial para calibrar metas realistas."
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
    finalMessage.textContent = "Excelente domínio do estudo de caso e das ferramentas da Gestão 360°!";
  } else if (percent >= 60) {
    finalMessage.textContent = "Bom desempenho! Vale revisar os pontos em que houve erro antes da prova.";
  } else {
    finalMessage.textContent = "Continue praticando! Use o botão abaixo para refazer as questões que você errou.";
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
