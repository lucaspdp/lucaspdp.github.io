import type { Content } from '.'

const es: Content = {
  meta: {
    title: 'Lucas Pereira, ingeniero de software',
    description:
      'Portafolio de Lucas Pereira (lucaspdp): sistemas web de punta a punta con Node.js, React, Go y Rust, hechos en São José do Rio Preto, Brasil.',
  },

  nav: {
    label: 'Secciones',
    language: 'Idioma',
    about: 'Sobre mí',
    work: 'Trabajo',
    contact: 'Contacto',
    menu: 'Menú',
    close: 'Cerrar',
    skip: 'Saltar al contenido',
    languages: { pt: 'Português', en: 'English', es: 'Español' },
  },

  hero: {
    role: 'Ingeniero de software en São José do Rio Preto, Brasil',
    roleShort: 'Ingeniero de software · Rio Preto, Brasil',
    lead: 'Construyo sistemas web de punta a punta: la API, la base de datos, el tiempo real y la interfaz que alguien va a usar todo el día.',
    logTitle: 'Línea abierta',
    hint: 'Haz clic en el fondo para mandar una onda.',
    hintTouch: 'Toca el fondo para mandar una onda.',
    tapHere: 'Toca aquí',
    clickHere: 'Haz clic aquí',
    cta: 'Ver trabajo',
    contact: 'Contacto',
    next: 'Sobre mí',
    status: {
      connect: 'ya entraste',
      wave: 'onda enviada',
      copy: 'saludo copiado',
      at: 'estás en',
      places: { topo: 'el inicio', sobre: 'sobre mí', trabalho: 'trabajo', zoeirometro: 'zoeirômetro', contato: 'contacto' },
    },
  },

  about: {
    statement: 'JavaScript casi siempre. Go, Rust, Python y C# cuando el problema lo pide.',
    body: [
      'Desarrollo desde São José do Rio Preto: Node.js en el back-end, React en el front-end e interfaces que da gusto usar.',
      'Hoy paso la mayor parte del tiempo en un CRM multi-tenant, con NestJS, Next.js, Postgres y bastante Socket.IO. Go y Rust llegaron como siempre: primero sufriendo, después en producción.',
    ],
    facts: [
      {
        label: 'Pregúntame sobre',
        text: 'Socket.IO. Es lo que más me gusta usar en mis proyectos, así que es muy probable que pueda ayudar.',
      },
      {
        label: 'IA en los proyectos',
        text: 'La uso sin ceremonia. Se volvió un compañero de trabajo, de esos que ya no se van de mi lado.',
      },
      {
        label: 'Dónde acepto ayuda',
        text: 'Machine learning. Todavía estoy aprendiendo, y las máquinas ya deben saber más que yo.',
      },
      {
        label: 'Cómo iniciar la charla',
        text: 'Empieza con “OI MEU CHAPA!” (algo así como “¡hola, compa!”) y ya me ganaste.',
      },
    ],
    stack: [
      { label: 'Lenguajes', items: ['JavaScript', 'C#', 'Go', 'Rust', 'Python'] },
      { label: 'Frameworks', items: ['Node.js', 'React', 'Next.js', 'NestJS', 'SolidJS'] },
    ],
  },

  work: {
    title: 'Trabajo',
    intro:
      'Lo que más toco vive en repositorios privados. Así que va sin nombres y sin capturas: qué hace cada sistema y con qué está hecho.',
    stackLabel: 'Tecnologías',
    more: 'Ver más',
    less: 'Ver menos',
    cases: [
      {
        name: 'CRM y ERP multi-tenant',
        what: 'SaaS que cubre negocios en kanban, tickets, cotizaciones, contratos, cobranza y finanzas. El aislamiento entre clientes se hace en la base de datos: una extensión de Prisma inyecta el tenant en cada consulta y falla cerrada si falta, y un trigger bloquea claves foráneas que crucen tenants.',
        stack: ['NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Valkey'],
      },
      {
        name: 'Chat, presencia y reuniones en tiempo real',
        what: 'La parte del CRM donde la gente conversa. Chat con presencia sobre Socket.IO detrás de un adapter de Redis, reuniones de video en LiveKit autoalojado y transcripción separada por participante.',
        stack: ['Socket.IO', 'LiveKit', 'Valkey', 'faster-whisper'],
      },
      {
        name: 'Agente de ventas con IA en WhatsApp',
        what: 'Atiende leads por WhatsApp, busca en la base de conocimiento por vector y por texto, y respeta un piso de margen por segmento antes de hablar de precio.',
        stack: ['Claude API', 'pgvector', 'Fastify', 'Baileys'],
      },
      {
        name: 'Proveedor de identidad en Go',
        what: 'Inicio de sesión único para todos los productos de la casa: OpenID Connect, multi-tenant con row-level security, MFA con TOTP y passkeys, SAML y SCIM. Pasa la suite de conformidad de OpenID sin fallos. La consola de administración está hecha en SolidJS.',
        stack: ['Go', 'PostgreSQL', 'WebAuthn', 'SolidJS'],
      },
      {
        name: 'Calculadora de precios de cloud',
        what: 'El equipo comercial arma cómputo, storage, red, backup y seguridad, compara proveedores y sale con la propuesta en PDF. El mismo motor de precios responde como servidor MCP, así que un asistente de IA también puede estimar y generar propuestas.',
        stack: ['Next.js', 'Prisma', 'PostgreSQL', 'MCP', 'OAuth 2.1'],
      },
      {
        name: 'ERP de cotizaciones, reescrito en Rust',
        what: 'Cotizaciones, pedidos, comisiones y contratos en Express y React desde 2023. En 2026 la API entera se portó a Rust con Axum y SQLx, con Socket.IO funcionando igual del otro lado.',
        stack: ['Rust', 'Axum', 'SQLx', 'Express', 'React'],
      },
      {
        name: 'Espejo de HubSpot en Postgres',
        what: 'ETL en Python que corre cada 30 minutos y copia empresas, contactos, negocios y cotizaciones de HubSpot a un Postgres que alimenta los reportes.',
        stack: ['Python', 'PostgreSQL', 'HubSpot API'],
      },
    ],
  },

  zoeirometro: {
    kind: 'Proyecto abierto',
    tagline: 'La notaría que certifica la firma de tu GitHub. Con humor.',
    shotAlt: 'Pantalla inicial del Zoeirômetro, con el campo para escribir un usuario de GitHub',
    body: [
      'Escribes un usuario y recibes un informe: nota de 0 a 100, un título, un sello y una frase atrevida para cada uno de los ocho exámenes. Abajo viene qué hacer para mejorar, ordenado por cuánto rinde cada punto.',
      'Nada es al azar. El mismo perfil con los mismos datos genera siempre el mismo informe, y la cuenta entera queda a la vista. HTML, CSS y JS sin build, en portugués, inglés y español.',
    ],
    stars: (n: number) => `${n} ${n === 1 ? 'estrella' : 'estrellas'} en GitHub`,
    open: 'Abrir el Zoeirômetro',
    code: 'Ver el código',
    examsTitle: 'Los ocho exámenes y el peso de cada uno',
    weightLabel: 'peso',
    points: 'pts',
    exams: [
      { name: 'Vitrine', weight: 15, what: 'Nombre, bio, lugar, sitio, contacto y README de perfil' },
      { name: 'Capricho', weight: 15, what: 'Descripción, licencia, temas y sitio de los repositorios' },
      { name: 'Pulso', weight: 15, what: 'Último push y cuántos proyectos se movieron en el año' },
      { name: 'Fama', weight: 15, what: 'Estrellas y seguidores, en escala logarítmica' },
      { name: 'Zeladoria', weight: 10, what: 'Repositorios parados hace más de 2 años sin archivar' },
      { name: 'Autoria', weight: 10, what: 'Proyectos propios contra forks' },
      { name: 'Repertório', weight: 10, what: 'Cantidad de lenguajes distintos' },
      { name: 'Tração', weight: 10, what: 'Índice h de estrellas y forks recibidos' },
    ],
    cardAlt: 'Carné del Zoeirômetro con la nota del perfil lucaspdp',
    cardCaption:
      'Este es mi propio informe. Una GitHub Action rehace el carné cada lunes, así que la nota que ves es la de ahora.',
  },

  contact: {
    title: '¿Hacemos un proyecto juntos? Solo llama.',
    body: 'El botón copia el saludo. Después es pegarlo en el mensaje y enviar.',
    copy: 'Copiar “OI MEU CHAPA!”',
    copied: 'Copiado',
    copyFailed: 'No se pudo copiar. Escríbelo: OI MEU CHAPA!',
    place: 'São José do Rio Preto, Brasil',
    built: 'Hecho con Next.js y three.js',
  },
}

export default es
