const pt = {
  meta: {
    title: 'Lucas Pereira, engenheiro de software',
    description:
      'Portfólio de Lucas Pereira (lucaspdp): sistemas web de ponta a ponta com Node.js, React, Go e Rust, feitos em São José do Rio Preto.',
  },

  nav: {
    label: 'Seções',
    language: 'Idioma',
    about: 'Sobre',
    work: 'Trabalho',
    contact: 'Contato',
    menu: 'Menu',
    close: 'Fechar',
    skip: 'Pular para o conteúdo',
    languages: { pt: 'Português', en: 'English', es: 'Español' },
  },

  hero: {
    role: 'Engenheiro de software em São José do Rio Preto',
    roleShort: 'Engenheiro de software · Rio Preto, SP',
    lead: 'Construo sistemas web de ponta a ponta: a API, o banco, o tempo real e a interface que alguém vai usar o dia inteiro.',
    logTitle: 'Linha aberta',
    hint: 'Clique no fundo para mandar uma onda.',
    hintTouch: 'Toque no fundo para mandar uma onda.',
    tapHere: 'Toque aqui',
    clickHere: 'Clique aqui',
    cta: 'Ver trabalho',
    contact: 'Contato',
    next: 'Sobre',
    status: {
      connect: 'você entrou',
      wave: 'onda enviada',
      copy: 'saudação copiada',
      at: 'você está em',
      places: { topo: 'início', sobre: 'sobre', trabalho: 'trabalho', zoeirometro: 'zoeirômetro', contato: 'contato' },
    },
  },

  about: {
    statement: 'JavaScript quase sempre. Go, Rust, Python e C# quando o problema pede.',
    body: [
      'Desenvolvo de São José do Rio Preto: Node.js no back-end, React no front-end e interfaces que dê gosto de usar.',
      'Hoje passo a maior parte do tempo em um CRM multi-tenant, com NestJS, Next.js, Postgres e bastante Socket.IO. Go e Rust entraram do jeito de sempre: primeiro apanhando, depois em produção.',
    ],
    facts: [
      {
        label: 'Pode me perguntar sobre',
        text: 'Socket.IO. É o que mais gosto de usar nos meus projetos, então é bem provável que eu consiga ajudar.',
      },
      {
        label: 'IA nos projetos',
        text: 'Uso sem cerimônia. Virou um parça de trabalho, daqueles que não tem mais como sair do meu lado.',
      },
      {
        label: 'Onde aceito ajuda',
        text: 'Machine learning. Ainda estou aprendendo, e as máquinas já devem saber mais do que eu.',
      },
      {
        label: 'Como puxar conversa',
        text: 'Comece com “OI MEU CHAPA!” e já ganhou meu coração.',
      },
    ],
    stack: [
      { label: 'Linguagens', items: ['JavaScript', 'C#', 'Go', 'Rust', 'Python'] },
      { label: 'Frameworks', items: ['Node.js', 'React', 'Next.js', 'NestJS', 'SolidJS'] },
    ],
  },

  work: {
    title: 'Trabalho',
    intro:
      'O que eu mais mexo fica em repositório privado. Então vai sem nome e sem print: o que cada sistema faz e com o que foi feito.',
    stackLabel: 'Tecnologias',
    more: 'Ver mais',
    less: 'Ver menos',
    cases: [
      {
        name: 'CRM e ERP multi-tenant',
        what: 'SaaS que cobre negócios em kanban, chamados, propostas, contratos, cobrança e financeiro. O isolamento entre clientes é feito no banco: uma extensão do Prisma injeta o tenant em toda consulta e falha fechada se ele faltar, e um gatilho barra chave estrangeira que cruze tenants.',
        stack: ['NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Valkey'],
      },
      {
        name: 'Chat, presença e reuniões em tempo real',
        what: 'A parte do CRM onde as pessoas conversam. Chat com presença em Socket.IO atrás de um adapter Redis, reuniões de vídeo em LiveKit auto-hospedado e transcrição separada por participante.',
        stack: ['Socket.IO', 'LiveKit', 'Valkey', 'faster-whisper'],
      },
      {
        name: 'Agente de vendas com IA no WhatsApp',
        what: 'Atende leads pelo WhatsApp, busca na base de conhecimento por vetor e por texto e respeita um piso de margem por segmento antes de falar em preço.',
        stack: ['Claude API', 'pgvector', 'Fastify', 'Baileys'],
      },
      {
        name: 'Provedor de identidade em Go',
        what: 'Login único para todos os produtos da casa: OpenID Connect, multi-tenant com row-level security, MFA com TOTP e passkeys, SAML e SCIM. Passa na suíte de conformidade da OpenID sem falhas. O console de administração é em SolidJS.',
        stack: ['Go', 'PostgreSQL', 'WebAuthn', 'SolidJS'],
      },
      {
        name: 'Calculadora de preços de cloud',
        what: 'O comercial monta computação, storage, rede, backup e segurança, compara provedores e sai com a proposta em PDF. O mesmo motor de preços responde como servidor MCP, então um assistente de IA também consegue estimar e gerar proposta.',
        stack: ['Next.js', 'Prisma', 'PostgreSQL', 'MCP', 'OAuth 2.1'],
      },
      {
        name: 'ERP de orçamentos, reescrito em Rust',
        what: 'Orçamentos, pedidos, comissões e contratos em Express e React desde 2023. Em 2026 a API inteira foi portada para Rust com Axum e SQLx, com o Socket.IO funcionando igual do outro lado.',
        stack: ['Rust', 'Axum', 'SQLx', 'Express', 'React'],
      },
      {
        name: 'Espelho do HubSpot em Postgres',
        what: 'ETL em Python que roda a cada 30 minutos e copia empresas, contatos, negócios e propostas do HubSpot para um Postgres que alimenta os relatórios.',
        stack: ['Python', 'PostgreSQL', 'HubSpot API'],
      },
    ],
  },

  zoeirometro: {
    kind: 'Projeto aberto',
    tagline: 'O cartório que reconhece a firma do seu GitHub.',
    shotAlt: 'Tela inicial do Zoeirômetro, com o campo para digitar um usuário do GitHub',
    body: [
      'Você digita um usuário e recebe um laudo: nota de 0 a 100, um título, um carimbo e uma frase atravessada para cada um dos oito exames. Embaixo vem o que fazer para melhorar, em ordem de quanto cada item rende.',
      'Nada é sorteado. O mesmo perfil com os mesmos dados gera sempre o mesmo laudo, e a conta inteira fica à mostra. HTML, CSS e JS sem build, em português, inglês e espanhol.',
    ],
    stars: (n: number) => `${n} ${n === 1 ? 'estrela' : 'estrelas'} no GitHub`,
    open: 'Abrir o Zoeirômetro',
    code: 'Ver o código',
    examsTitle: 'Os oito exames e o peso de cada um',
    weightLabel: 'peso',
    points: 'pts',
    exams: [
      { name: 'Vitrine', weight: 15, what: 'Nome, bio, local, site, contato e README de perfil' },
      { name: 'Capricho', weight: 15, what: 'Descrição, licença, tópicos e site dos repositórios' },
      { name: 'Pulso', weight: 15, what: 'Último push e quantos projetos se mexeram no ano' },
      { name: 'Fama', weight: 15, what: 'Estrelas e seguidores, em escala logarítmica' },
      { name: 'Zeladoria', weight: 10, what: 'Repositórios parados há mais de 2 anos sem arquivar' },
      { name: 'Autoria', weight: 10, what: 'Projetos próprios contra forks' },
      { name: 'Repertório', weight: 10, what: 'Quantidade de linguagens diferentes' },
      { name: 'Tração', weight: 10, what: 'Índice h de estrelas e forks recebidos' },
    ],
    cardAlt: 'Carteirinha do Zoeirômetro com a nota do perfil lucaspdp',
    cardCaption:
      'Este é o meu próprio laudo. Uma GitHub Action refaz a carteirinha toda segunda, então a nota aí é a de agora.',
  },

  contact: {
    title: 'Vamos fazer um projeto juntos? É só chamar.',
    body: 'O botão copia a saudação. Depois é colar na mensagem e mandar.',
    copy: 'Copiar “OI MEU CHAPA!”',
    copied: 'Copiado',
    copyFailed: 'Não deu para copiar. Digita aí: OI MEU CHAPA!',
    place: 'São José do Rio Preto, SP',
    built: 'Feito com Next.js e three.js',
  },
}

export default pt
