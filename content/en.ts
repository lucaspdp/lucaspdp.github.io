import type { Content } from '.'

const en: Content = {
  meta: {
    title: 'Lucas Pereira, software engineer',
    description:
      'Portfolio of Lucas Pereira (lucaspdp): end-to-end web systems with Node.js, React, Go and Rust, built in São José do Rio Preto, Brazil.',
  },

  nav: {
    label: 'Sections',
    language: 'Language',
    about: 'About',
    work: 'Work',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    languages: { pt: 'Português', en: 'English', es: 'Español' },
  },

  hero: {
    role: 'Software engineer in São José do Rio Preto, Brazil',
    roleShort: 'Software engineer · Rio Preto, Brazil',
    lead: 'I build web systems end to end: the API, the database, the realtime layer and the interface someone will use all day.',
    logTitle: 'Open line',
    hint: 'Click the background to send a wave.',
    hintTouch: 'Tap the background to send a wave.',
    tapHere: 'Tap here',
    clickHere: 'Click here',
    cta: 'See the work',
    contact: 'Contact',
    next: 'About',
    status: {
      connect: 'you’re in',
      wave: 'wave sent',
      copy: 'greeting copied',
      at: 'you’re at',
      places: { topo: 'the top', sobre: 'about', trabalho: 'work', zoeirometro: 'zoeirômetro', contato: 'contact' },
    },
  },

  about: {
    statement: 'JavaScript most of the time. Go, Rust, Python and C# when the problem asks for it.',
    body: [
      'I work from São José do Rio Preto: Node.js on the back end, React on the front end, and interfaces that feel good to use.',
      'These days most of my time goes into a multi-tenant CRM, with NestJS, Next.js, Postgres and a lot of Socket.IO. Go and Rust came in the usual way: struggling first, in production later.',
    ],
    facts: [
      {
        label: 'Ask me about',
        text: 'Socket.IO. It is my favorite thing to use in a project, so chances are I can help.',
      },
      {
        label: 'AI in my projects',
        text: 'I use it without ceremony. It became a work buddy, the kind that is not leaving my side anymore.',
      },
      {
        label: 'Where I take help',
        text: 'Machine learning. I am still learning, and the machines probably know more than I do by now.',
      },
      {
        label: 'How to start a chat',
        text: 'Open with “OI MEU CHAPA!” (roughly “hey, buddy!”) and you have won me over.',
      },
    ],
    stack: [
      { label: 'Languages', items: ['JavaScript', 'C#', 'Go', 'Rust', 'Python'] },
      { label: 'Frameworks', items: ['Node.js', 'React', 'Next.js', 'NestJS', 'SolidJS'] },
    ],
  },

  work: {
    title: 'Work',
    intro:
      'Most of what I work on lives in private repositories. So no names and no screenshots: what each system does and what it is made of.',
    stackLabel: 'Technologies',
    more: 'Read more',
    less: 'Read less',
    cases: [
      {
        name: 'Multi-tenant CRM and ERP',
        what: 'A SaaS covering kanban deals, tickets, quotes, contracts, billing and finance. Tenants are isolated in the database: a Prisma extension injects the tenant into every query and fails closed when it is missing, and a trigger blocks foreign keys that cross tenants.',
        stack: ['NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Valkey'],
      },
      {
        name: 'Realtime chat, presence and meetings',
        what: 'The part of the CRM where people talk. Chat with presence on Socket.IO behind a Redis adapter, video meetings on self-hosted LiveKit, and a separate transcript per participant.',
        stack: ['Socket.IO', 'LiveKit', 'Valkey', 'faster-whisper'],
      },
      {
        name: 'AI sales agent on WhatsApp',
        what: 'Talks to leads on WhatsApp, searches the knowledge base by vector and by text, and respects a margin floor per segment before it mentions a price.',
        stack: ['Claude API', 'pgvector', 'Fastify', 'Baileys'],
      },
      {
        name: 'Identity provider in Go',
        what: 'Single sign-on for every product in the house: OpenID Connect, multi-tenant with row-level security, MFA with TOTP and passkeys, SAML and SCIM. It passes the OpenID conformance suite with no failures. The admin console is written in SolidJS.',
        stack: ['Go', 'PostgreSQL', 'WebAuthn', 'SolidJS'],
      },
      {
        name: 'Cloud pricing calculator',
        what: 'Sales people configure compute, storage, networking, backup and security, compare providers and leave with a PDF proposal. The same pricing engine answers as an MCP server, so an AI assistant can estimate and create proposals too.',
        stack: ['Next.js', 'Prisma', 'PostgreSQL', 'MCP', 'OAuth 2.1'],
      },
      {
        name: 'Quoting ERP, rewritten in Rust',
        what: 'Quotes, orders, commissions and contracts on Express and React since 2023. In 2026 the whole API was ported to Rust with Axum and SQLx, with Socket.IO working the same on the other side.',
        stack: ['Rust', 'Axum', 'SQLx', 'Express', 'React'],
      },
      {
        name: 'HubSpot mirror in Postgres',
        what: 'A Python ETL that runs every 30 minutes and copies companies, contacts, deals and quotes from HubSpot into a Postgres database that feeds the reports.',
        stack: ['Python', 'PostgreSQL', 'HubSpot API'],
      },
    ],
  },

  zoeirometro: {
    kind: 'Open source project',
    tagline: 'The notary office that certifies your GitHub signature. With jokes.',
    shotAlt: 'Zoeirômetro home screen, with a field to type a GitHub username',
    body: [
      'You type a username and get a report: a score from 0 to 100, a title, a stamp and a cheeky line for each of the eight exams. Below it comes what to fix, ordered by how much each item is worth.',
      'Nothing is random. The same profile with the same data always gets the same report, and the whole calculation is on display. HTML, CSS and JS with no build step, in Portuguese, English and Spanish.',
    ],
    stars: (n: number) => `${n} ${n === 1 ? 'star' : 'stars'} on GitHub`,
    open: 'Open Zoeirômetro',
    code: 'View the code',
    examsTitle: 'The eight exams and how much each one weighs',
    weightLabel: 'weight',
    points: 'pts',
    exams: [
      { name: 'Vitrine', weight: 15, what: 'Name, bio, location, site, contact and profile README' },
      { name: 'Capricho', weight: 15, what: 'Description, license, topics and homepage of the repositories' },
      { name: 'Pulso', weight: 15, what: 'Latest push and how many projects moved this year' },
      { name: 'Fama', weight: 15, what: 'Stars and followers, on a logarithmic scale' },
      { name: 'Zeladoria', weight: 10, what: 'Repositories idle for over 2 years and not archived' },
      { name: 'Autoria', weight: 10, what: 'Own projects versus forks' },
      { name: 'Repertório', weight: 10, what: 'Number of different languages' },
      { name: 'Tração', weight: 10, what: 'h-index of stars and forks received' },
    ],
    cardAlt: 'Zoeirômetro card showing the score of the lucaspdp profile',
    cardCaption:
      'This is my own report. A GitHub Action redraws the card every Monday, so the score you see is the current one.',
  },

  contact: {
    title: 'Want to build something together? Just call.',
    body: 'The button copies the greeting. Then paste it into a message and send.',
    copy: 'Copy “OI MEU CHAPA!”',
    copied: 'Copied',
    copyFailed: 'Could not copy. Just type it: OI MEU CHAPA!',
    place: 'São José do Rio Preto, Brazil',
    built: 'Built with Next.js and three.js',
  },
}

export default en
