module.exports = [
  {
    id: "fotuni",
    name: "Fotuni",
    category: "Pesquisa",
    tech: ["Python", "Streamlit", "InsightFace / ArcFace", "ResNet50"],
    summary: "Busca de fotografias por pessoa e semelhança visual.",
    problem:
      "Encontrar fotografias relevantes em um álbum sem depender apenas de uma revisão manual de todos os arquivos.",
    contribution:
      "Código individual da aplicação e da pesquisa em recuperação de imagens. O repositório reúne interface, indexação, ranking e testes.",
    decision:
      "O processamento e os índices ficam no computador. A aplicação oferece busca facial e visual; o código de ranking separa as regras de busca dos adaptadores de modelos e armazenamento.",
    limit:
      "A pontuação representa semelhança, não certeza de identidade. A fusão facial + global é experimental. Uma demonstração pública deve usar imagens autorizadas, sem fotografias de crianças.",
    repo: "Fotuni",
    kind: "Pesquisa individual",
  },
  {
    id: "caderneta",
    name: "Caderneta",
    category: "Web",
    tech: ["Flutter Web", "Dart", "REST", "Scrum"],
    summary: "Interface para gestão de vendas a prazo, clientes e pagamentos.",
    problem:
      "Organizar o acompanhamento de vendas a prazo e pagamentos, com acessos diferentes para operação e consulta pelo cliente.",
    contribution:
      "Desenvolvimento do frontend Flutter Web e contribuições registradas na API Java/Spring Boot e no repositório integrador, em colaboração com a equipe.",
    decision:
      "O frontend Flutter Web consome a API REST; o backend Java/Spring Boot concentra regras de negócio e persistência. O repositório integrador reúne execução, testes e documentação operacional.",
    limit:
      "É um projeto em equipe. As contribuições são apresentadas por componente e não como autoria integral do sistema. A execução depende da API, do banco e das configurações externas.",
    repo: "Caderneta",
    repoLabel: "Frontend Flutter Web",
    links: [
      { label: "API Java / Spring Boot", url: "https://github.com/EduardoBR2003/api-caderneta" },
      { label: "Projeto integrador oficial", url: "https://github.com/LuisHRodrigues/Projeto_Final_Caderneta" },
    ],
    kind: "Projeto em equipe",
  },
  {
    id: "academico",
    name: "Sistema Acadêmico Distribuído",
    category: "Backend",
    tech: ["Java", "Spring Boot", "gRPC", "RabbitMQ", "Eureka", "Docker"],
    summary: "Microsserviços para matrículas, vagas e eventos acadêmicos.",
    problem:
      "Coordenar operações de matrícula entre serviços independentes, com comunicação síncrona e eventos assíncronos.",
    contribution:
      "Atuação compartilhada nas frentes de RPC, Eureka, Aluno e Matrícula. O sistema foi desenvolvido em equipe.",
    decision:
      "gRPC no fluxo de reserva de vagas, Feign em consultas e RabbitMQ para eventos. O serviço de matrícula tenta compensar a reserva se a gravação local falhar.",
    limit:
      "Projeto acadêmico em equipe. Os serviços continuam em repositórios Git separados e são reunidos pelo repositório centralizador com submódulos; a migração para monorepo permanece pendente. A publicação de eventos é best-effort.",
    repo: "Micro-Servicos-de-Sistema-academico",
    links: [
      { label: "Repositório central", url: "https://github.com/Artur-Duarte17/Micro-Servicos-de-Sistema-academico" },
      { label: "Documentação e execução", url: "https://github.com/Artur-Duarte17/sd_academico_docs" },
    ],
    kind: "Projeto em equipe",
  },
  {
    id: "movel",
    name: "MovelControl",
    category: "Backend",
    tech: ["Java", "Spring Boot", "JPA", "REST"],
    summary: "API de gestão para marcenaria, com pedidos e orçamentos.",
    problem:
      "Representar os processos de uma marcenaria por meio de uma API com entidades e regras de negócio.",
    contribution:
      "Contribuições nos módulos de Pedido e Orçamento. O repositório registra outros colaboradores responsáveis por outras partes do sistema.",
    decision:
      "Separação em controller, service, repository e DTO. O código de Pedido relaciona o pedido a um orçamento e constrói respostas com links HATEOAS.",
    limit:
      "O projeto tem escopo acadêmico. A presença de testes no repositório não equivale a validação de produção; os testes da API não foram executados na preparação deste portfólio.",
    repo: "MovelControl",
    repoUrl: "https://github.com/jorgearaujor/MovelControl",
    repoLabel: "Repositório original da equipe",
    kind: "Projeto em equipe",
  },
  {
    id: "vizinhos",
    name: "Entre Vizinhos",
    category: "Mobile",
    tech: ["Flutter", "Dart", "Java", "Spring Boot", "PostgreSQL"],
    summary: "Aplicação comunitária com frontend Flutter e API Java.",
    problem:
      "Reunir produtos, imóveis e promoções da comunidade em uma aplicação, em vez de manter as ofertas dispersas em grupos de mensagens.",
    contribution:
      "Desenvolvimento da versão atual do produto, com frontend Flutter e API Java/Spring Boot. Esta implementação é distinta do protótipo Android anterior.",
    decision:
      "A API centraliza regras de negócio, permissões, anúncios, imagens e persistência; o aplicativo Flutter apresenta o catálogo, a publicação e a interação.",
    limit:
      "Projeto em desenvolvimento, com frontend e backend em repositórios privados. A autenticação Google e a publicação pública dependem de configuração externa.",
    repo: "entre-vizinhos-app",
    repoLabel: "Frontend Flutter (privado)",
    links: [
      { label: "Backend Java / Spring Boot (privado)", url: "https://github.com/Artur-Duarte17/entre-vizinhos-backend" },
    ],
    kind: "Projeto individual em desenvolvimento",
  },
  {
    id: "macauba",
    name: "Sementes de macaúba",
    category: "Pesquisa",
    tech: ["Python", "PyTorch", "YOLO", "Machine learning"],
    summary: "Estimativa de risco de contaminação posterior em sementes.",
    problem:
      "Investigar associações entre imagens iniciais, metadados experimentais e contaminação observada posteriormente.",
    contribution:
      "Pesquisa aplicada com pipeline de preparação, classificação, avaliação e triagem.",
    decision:
      "Comparação de modelos e cenários usando imagens, recortes e metadados. O enquadramento do problema distingue predição de risco de observação direta de infecção.",
    limit:
      "Não é uma IA que detecta infecção visível nas imagens iniciais. Resultados e limites precisam acompanhar qualquer conclusão científica.",
    repo: "classificacao-sementes-macauba",
    kind: "Pesquisa aplicada",
  },
  {
    id: "credito",
    name: "Credit Default Prediction",
    category: "Pesquisa",
    tech: ["R", "Machine learning", "Validação cruzada"],
    summary: "Pipeline de comparação de modelos para risco de inadimplência.",
    problem:
      "Comparar modelos de classificação com atenção à sensibilidade, especificidade e seleção de limiar.",
    contribution: "Projeto individual de aprendizado de máquina tabular em R.",
    decision:
      "O protocolo documentado separa exploração e confirmação. O teste final fica reservado para avaliação; balanceamento e calibração são realizados no treinamento.",
    limit:
      "Experimento com uma base de dados, sem alegação de uso em concessão real de crédito. Métricas dependem do cenário de avaliação.",
    repo: "credit-default-prediction-r",
    kind: "Projeto individual",
  },
  {
    id: "drug",
    name: "Drug Consumption Project",
    category: "Pesquisa",
    tech: ["R", "caret", "Classificação"],
    summary: "Experimentos de classificação e comparação com um artigo.",
    problem:
      "Reproduzir e investigar resultados de classificação binária em uma base de consumo de drogas.",
    contribution:
      "Projeto individual em R com organização da pipeline, experimentos e avaliação.",
    decision:
      "Scripts separados para pré-processamento, balanceamento, métricas, treino e geração de tabelas e gráficos.",
    limit:
      "Projeto de pesquisa e aprendizado. Os resultados não representam diagnóstico individual nem uma aplicação clínica.",
    repo: "drug_consumption_project",
    kind: "Projeto individual",
  },
  {
    id: "web",
    name: "Portfólio pessoal",
    category: "Web",
    tech: ["HTML", "CSS", "JavaScript", "GSAP"],
    summary: "Site estático com apresentação profissional e catálogo de projetos.",
    problem:
      "Apresentar experiência, pesquisa e projetos em um único endereço, permitindo explorar tecnologias e participação individual.",
    contribution:
      "Organização da apresentação profissional e dos projetos, com contexto, decisões e limites de cada trabalho.",
    decision:
      "Conteúdo estático com detalhes nativos, busca no navegador e animações como melhoria progressiva. Publicação preparada para GitHub Pages.",
    limit:
      "As ilustrações são conceituais. O site apresenta os projetos; as aplicações completas e suas dependências ficam nos respectivos repositórios.",
    repo: "Artur-Duarte17.github.io",
    kind: "Portfólio profissional",
  },
  {
    id: "quarkus",
    name: "Mensagens com Quarkus",
    category: "Backend",
    tech: ["Java", "Quarkus", "HTTP"],
    summary: "API simples para estudar comunicação request/reply.",
    problem:
      "Relacionar comunicação HTTP com passagem de mensagens entre processos.",
    contribution:
      "Atividade acadêmica de implementação de uma API de mensagens.",
    decision:
      "Endpoints para criar, consultar e remover mensagens, com armazenamento em memória.",
    limit:
      "Exercício sem banco de dados ou autenticação, com foco no mecanismo de comunicação.",
    repo: "http-quarkus-mensagens",
    kind: "Atividade acadêmica",
  },
  {
    id: "relogio",
    name: "Relógio mundial TCP / UDP",
    category: "Fundamentos",
    tech: ["Java", "Sockets", "Concorrência"],
    summary:
      "Três versões para comparar comunicação e atendimento concorrente.",
    problem:
      "Consultar horários de diferentes fusos por comunicação cliente-servidor.",
    contribution:
      "Atividade acadêmica com versões UDP, TCP sequencial e TCP com múltiplas threads.",
    decision:
      "Comparação prática de DatagramSocket, conexão TCP e concorrência no atendimento.",
    limit:
      "Exercício de redes e sistemas distribuídos, com execução local documentada.",
    repo: "Sistema-Distribuido-de-Relogio-Mundial-TCP-UDP-",
    kind: "Atividade acadêmica",
  },
  {
    id: "atividades",
    name: "Atividades acadêmicas",
    category: "Fundamentos",
    tech: ["Flutter", "Dart", "Kotlin", "Android", "HTML", "Bootstrap", "Publish / Subscribe"],
    summary: "Coleção de exercícios de desenvolvimento mobile, web e comunicação.",
    problem:
      "Reunir pequenos exercícios de diferentes disciplinas em uma única entrada do portfólio, sem apresentá-los como produtos completos.",
    contribution:
      "Atividades acadêmicas em Flutter, Kotlin/Android, HTML/Bootstrap e no padrão Publish/Subscribe. Cada repositório mantém seu código original.",
    decision:
      "Os exercícios são agrupados para facilitar a navegação do portfólio, preservando os repositórios de origem e seus históricos independentes.",
    limit:
      "São atividades de aprendizagem com escopo e documentação variados, não aplicações prontas para produção.",
    repo: "calculadora_em_flutter",
    links: [
      { label: "Calculadora Flutter", url: "https://github.com/Artur-Duarte17/calculadora_em_flutter" },
      { label: "Atividade Android — PDM", url: "https://github.com/Artur-Duarte17/ProvaPDM_ADM" },
      { label: "Atividade Android — bandeiras", url: "https://github.com/Artur-Duarte17/Estadoscombandeira" },
      { label: "Estudos de Bootstrap", url: "https://github.com/Artur-Duarte17/Curso-Bootstrap" },
      { label: "Publish / Subscribe", url: "https://github.com/Artur-Duarte17/PublishSubscirbe" },
    ],
    kind: "Grupo de atividades acadêmicas",
  },
  {
    id: "vizinhos-prototipo",
    name: "Protótipo Entre Vizinhos",
    category: "Mobile",
    tech: ["Figma", "Kotlin", "Android", "Firebase"],
    summary: "Concepção visual e implementação Android inicial do marketplace local.",
    problem:
      "Explorar uma solução local para divulgar produtos e serviços da comunidade e centralizar ofertas que ficavam dispersas em grupos de mensagens.",
    contribution:
      "Participação na concepção do protótipo visual e na implementação Android em Kotlin, em trabalho de equipe.",
    decision:
      "O Figma documenta a proposta visual; a implementação Android utiliza Kotlin, arquitetura MVVM e serviços Firebase. Esta é a versão inicial, anterior à aplicação atual em Flutter e Java.",
    limit:
      "Protótipo acadêmico em equipe. Não deve ser confundido com a versão atual do Entre Vizinhos, que está em desenvolvimento em repositórios privados.",
    repo: "Entre_Vizinhos",
    repoUrl: "https://github.com/guilhex/Entre_Vizinhos",
    repoLabel: "Implementação Android / Kotlin",
    links: [
      { label: "Protótipo Figma", url: "https://www.figma.com/design/Q9qeYTDcrH4RfiEUpSijve/Prototipo-Mobile-Entre-Vizinhos" },
    ],
    kind: "Protótipo acadêmico em equipe",
  },
];
