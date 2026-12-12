import type { Locale } from '../types/locale.ts'

export const SUITS = ['wands', 'cups', 'swords', 'pentacles'] as const

export type TarotSuit = (typeof SUITS)[number]

export interface TarotSymbol {
  name: string
  meaning: string
}

export interface TarotAreaReading {
  area: string
  text: string
}

export interface TarotDossier {
  keyword: string
  element: string
  archetype: string
  theme: string
  concept: string
  symbols: readonly TarotSymbol[]
  upright: readonly TarotAreaReading[]
  reversed: readonly TarotAreaReading[]
  message: string
}

export interface TarotCopy {
  name: string
  keywords: readonly [string, string, string]
  support: string
  dossier?: TarotDossier
}

export interface TarotCard {
  id: string
  arcana: 'major' | 'minor'
  suit: TarotSuit | null
  number: number
  image?: string
  pt: TarotCopy
  en: TarotCopy
}

function major(number: number, pt: TarotCopy, en: TarotCopy, image?: string): TarotCard {
  return { id: `major-${number}`, arcana: 'major', suit: null, number, image, pt, en }
}

function minor(suit: TarotSuit, number: number, pt: TarotCopy, en: TarotCopy): TarotCard {
  return { id: `${suit}-${number}`, arcana: 'minor', suit, number, pt, en }
}

const MAJORS: TarotCard[] = [
  major(
    0,
    {
      name: 'O Louco',
      keywords: ['liberdade', 'começo', 'confiança'],
      support:
        'O Louco representa o início de uma jornada. É a coragem de sair do conhecido, experimentar o novo e confiar no próprio caminho, mesmo sem saber exatamente o que encontrará.',
      dossier: {
        keyword: 'Liberdade',
        element: 'Ar',
        archetype: 'O Viajante',
        theme: 'Começos, espontaneidade e confiança.',
        concept:
          'O Louco representa o início de uma jornada. É a coragem de sair do conhecido, experimentar o novo e confiar no próprio caminho, mesmo sem saber exatamente o que encontrará.',
        symbols: [
          { name: 'Viajante', meaning: 'Liberdade e descoberta' },
          { name: 'Rosa branca', meaning: 'Pureza de intenção' },
          { name: 'Cão branco', meaning: 'Instinto, lealdade e proteção' },
          { name: 'Mochila', meaning: 'Experiências que carregamos' },
          { name: 'Penhasco', meaning: 'O desconhecido e os riscos' },
          { name: 'Lua', meaning: 'Intuição e mistério' },
          { name: 'Sol ao fundo', meaning: 'Esperança e novos horizontes' },
        ],
        upright: [
          { area: 'Amor', text: 'Novos encontros, espontaneidade e abertura emocional.' },
          { area: 'Trabalho', text: 'Oportunidades, mudanças e novos projetos.' },
          { area: 'Espiritualidade', text: 'Despertar, curiosidade e busca interior.' },
          { area: 'Vida pessoal', text: 'Liberdade, renovação e coragem para começar.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Imaturidade ou impulsividade.' },
          { area: 'Trabalho', text: 'Falta de planejamento e decisões precipitadas.' },
          { area: 'Espiritualidade', text: 'Dificuldade de ouvir a própria intuição.' },
          { area: 'Vida pessoal', text: 'Imprudência, dispersão ou medo de mudanças.' },
        ],
        message:
          'Toda grande jornada começa quando encontramos coragem para dar o primeiro passo. Nem sempre precisamos conhecer o destino para começar a caminhar.',
      },
    },
    {
      name: 'The Fool',
      keywords: ['freedom', 'beginning', 'trust'],
      support:
        'The Fool stands for the start of a journey. It is the courage to leave what is known, to try what is new, and to trust the path, even without knowing exactly what will be found.',
      dossier: {
        keyword: 'Freedom',
        element: 'Air',
        archetype: 'The Traveler',
        theme: 'Beginnings, spontaneity and trust.',
        concept:
          'The Fool stands for the start of a journey. It is the courage to leave what is known, to try what is new, and to trust the path, even without knowing exactly what will be found.',
        symbols: [
          { name: 'Traveler', meaning: 'Freedom and discovery' },
          { name: 'White rose', meaning: 'Purity of intention' },
          { name: 'White dog', meaning: 'Instinct, loyalty and protection' },
          { name: 'Bundle', meaning: 'Experiences we carry' },
          { name: 'Cliff', meaning: 'The unknown and the risks' },
          { name: 'Moon', meaning: 'Intuition and mystery' },
          { name: 'Sun in the distance', meaning: 'Hope and new horizons' },
        ],
        upright: [
          { area: 'Love', text: 'New meetings, spontaneity and emotional openness.' },
          { area: 'Work', text: 'Opportunities, changes and new projects.' },
          { area: 'Spirituality', text: 'Awakening, curiosity and an inner search.' },
          { area: 'Personal life', text: 'Freedom, renewal and courage to begin.' },
        ],
        reversed: [
          { area: 'Love', text: 'Immaturity or impulsiveness.' },
          { area: 'Work', text: 'Lack of planning and hasty decisions.' },
          { area: 'Spirituality', text: 'Difficulty hearing one’s own intuition.' },
          { area: 'Personal life', text: 'Recklessness, scattering, or fear of change.' },
        ],
        message:
          'Every great journey begins when we find the courage to take the first step. We do not always need to know the destination in order to start walking.',
      },
    },
    '/tarot/o_louco.png',
  ),
  major(
    1,
    {
      name: 'O Mago',
      keywords: ['iniciativa', 'foco', 'manifestação'],
      support:
        'O Mago representa o poder de transformar ideias em realidade por meio da inteligência, habilidade, iniciativa e ação consciente.',
      dossier: {
        keyword: 'Manifestação',
        element: 'Ar',
        archetype: 'O Criador',
        theme: 'Iniciativa, habilidade e realização.',
        concept:
          'O Mago representa o poder de transformar ideias em realidade por meio da inteligência, habilidade, iniciativa e ação consciente.',
        symbols: [
          { name: 'Varinha erguida', meaning: 'Inspiração e conexão espiritual' },
          { name: 'Mão direcionada', meaning: 'Transformar intenção em ação' },
          { name: 'Símbolo do infinito', meaning: 'Potencial e energia contínua' },
          { name: 'Cálice', meaning: 'Emoções e intuição' },
          { name: 'Espada', meaning: 'Intelecto e clareza' },
          { name: 'Pentáculo', meaning: 'Recursos e prosperidade' },
          { name: 'Flores brancas', meaning: 'Pureza de intenção' },
        ],
        upright: [
          { area: 'Amor', text: 'Iniciativa, atração, comunicação e conquista.' },
          { area: 'Trabalho', text: 'Criatividade, liderança e novas oportunidades.' },
          { area: 'Espiritualidade', text: 'Consciência do próprio potencial.' },
          { area: 'Vida pessoal', text: 'Autoconfiança, habilidade e capacidade de realização.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Manipulação, promessas vazias ou falta de sinceridade.' },
          { area: 'Trabalho', text: 'Desperdício de talentos e falta de planejamento.' },
          { area: 'Espiritualidade', text: 'Desconexão entre intenção e ação.' },
          { area: 'Vida pessoal', text: 'Insegurança, dispersão ou uso inadequado das próprias habilidades.' },
        ],
        message: 'Você já possui ferramentas para começar. Transforme sua intenção em atitude e sua ideia em realidade.',
      },
    },
    {
      name: 'The Magician',
      keywords: ['initiative', 'focus', 'manifestation'],
      support:
        'The Magician stands for the power to turn ideas into reality through intelligence, skill, initiative and conscious action.',
      dossier: {
        keyword: 'Manifestation',
        element: 'Air',
        archetype: 'The Creator',
        theme: 'Initiative, skill and accomplishment.',
        concept:
          'The Magician stands for the power to turn ideas into reality through intelligence, skill, initiative and conscious action.',
        symbols: [
          { name: 'Raised wand', meaning: 'Inspiration and spiritual connection' },
          { name: 'Directed hand', meaning: 'Turning intention into action' },
          { name: 'Infinity symbol', meaning: 'Potential and continuous energy' },
          { name: 'Cup', meaning: 'Emotions and intuition' },
          { name: 'Sword', meaning: 'Intellect and clarity' },
          { name: 'Pentacle', meaning: 'Resources and prosperity' },
          { name: 'White flowers', meaning: 'Purity of intention' },
        ],
        upright: [
          { area: 'Love', text: 'Initiative, attraction, communication and pursuit.' },
          { area: 'Work', text: 'Creativity, leadership and new opportunities.' },
          { area: 'Spirituality', text: 'Awareness of one’s own potential.' },
          { area: 'Personal life', text: 'Self-confidence, skill and the capacity to accomplish.' },
        ],
        reversed: [
          { area: 'Love', text: 'Manipulation, empty promises or a lack of sincerity.' },
          { area: 'Work', text: 'Wasted talents and a lack of planning.' },
          { area: 'Spirituality', text: 'A disconnect between intention and action.' },
          { area: 'Personal life', text: 'Insecurity, scattering, or a misuse of one’s own skills.' },
        ],
        message: 'You already have the tools to begin. Turn your intention into action and your idea into reality.',
      },
    },
    '/tarot/o_mago.png',
  ),
  major(
    2,
    {
      name: 'A Sacerdotisa',
      keywords: ['intuição', 'mistério', 'sabedoria'],
      support:
        'A Sacerdotisa representa a sabedoria que chega pela escuta, pela intuição e pelo silêncio diante do que ainda não se revela.',
      dossier: {
        keyword: 'Intuição',
        element: 'Água',
        archetype: 'A Guardiã',
        theme: 'Escuta, mistério e sabedoria interior.',
        concept:
          'A Sacerdotisa representa a sabedoria que chega pela escuta, pela intuição e pelo silêncio diante do que ainda não se revela.',
        symbols: [
          { name: 'Véu estrelado', meaning: 'O limiar entre o visível e o oculto' },
          { name: 'Colunas', meaning: 'O que se mostra e o que se guarda' },
          { name: 'Lua crescente', meaning: 'Intuição e ciclos' },
          { name: 'Livro fechado', meaning: 'Saber que ainda pede silêncio' },
          { name: 'Mão aberta', meaning: 'Escuta antes da ação' },
          { name: 'Espelho d’água', meaning: 'Reflexão e profundidade emocional' },
          { name: 'Romãs', meaning: 'O que amadurece em segredo' },
        ],
        upright: [
          { area: 'Amor', text: 'Escuta, profundidade, atração silenciosa e confiança.' },
          { area: 'Trabalho', text: 'Estudo, observação e decisões amadurecidas.' },
          { area: 'Espiritualidade', text: 'Intuição desperta e respeito ao que ainda é invisível.' },
          { area: 'Vida pessoal', text: 'Autoconhecimento, paciência e vida interior.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Segredos, distância emocional ou recusa de escutar.' },
          { area: 'Trabalho', text: 'Informação retida, indecisão ou isolamento.' },
          { area: 'Espiritualidade', text: 'Intuição ignorada ou confusão entre pressentimento e fantasia.' },
          { area: 'Vida pessoal', text: 'Bloqueio interior, desconfiança ou excesso de reserva.' },
        ],
        message:
          'Nem toda resposta precisa ser imediata. Escute o que o silêncio já sabe e deixe a intuição amadurecer a decisão.',
      },
    },
    {
      name: 'The High Priestess',
      keywords: ['intuition', 'mystery', 'wisdom'],
      support:
        'The High Priestess stands for the wisdom that comes through listening, intuition and silence before what has not yet revealed itself.',
      dossier: {
        keyword: 'Intuition',
        element: 'Water',
        archetype: 'The Guardian',
        theme: 'Listening, mystery and inner wisdom.',
        concept:
          'The High Priestess stands for the wisdom that comes through listening, intuition and silence before what has not yet revealed itself.',
        symbols: [
          { name: 'Starry veil', meaning: 'The threshold between the seen and the hidden' },
          { name: 'Columns', meaning: 'What is shown and what is kept' },
          { name: 'Crescent moon', meaning: 'Intuition and cycles' },
          { name: 'Closed book', meaning: 'Knowledge that still asks for silence' },
          { name: 'Open hand', meaning: 'Listening before action' },
          { name: 'Still water', meaning: 'Reflection and emotional depth' },
          { name: 'Pomegranates', meaning: 'What ripens in secret' },
        ],
        upright: [
          { area: 'Love', text: 'Listening, depth, quiet attraction and trust.' },
          { area: 'Work', text: 'Study, observation and decisions that have had time to ripen.' },
          { area: 'Spirituality', text: 'Awakened intuition and respect for what is still unseen.' },
          { area: 'Personal life', text: 'Self-knowledge, patience and an inner life.' },
        ],
        reversed: [
          { area: 'Love', text: 'Secrets, emotional distance, or a refusal to listen.' },
          { area: 'Work', text: 'Withheld information, indecision or isolation.' },
          { area: 'Spirituality', text: 'Ignored intuition, or mistaking a feeling for a fact.' },
          { area: 'Personal life', text: 'An inner block, distrust, or too much reserve.' },
        ],
        message:
          'Not every answer has to come at once. Listen to what the silence already knows, and let intuition ripen the decision.',
      },
    },
    '/tarot/a_sacerdotisa.png',
  ),
  major(
    3,
    {
      name: 'A Imperatriz',
      keywords: ['cuidado', 'fertilidade', 'abundância'],
      support:
        'A Imperatriz representa o poder de cuidar, gerar e fazer crescer o que recebe atenção, tempo e afeto.',
      dossier: {
        keyword: 'Abundância',
        element: 'Terra',
        archetype: 'A Mãe',
        theme: 'Cuidado, fertilidade e criação.',
        concept:
          'A Imperatriz representa o poder de cuidar, gerar e fazer crescer o que recebe atenção, tempo e afeto.',
        symbols: [
          { name: 'Coroa de trigo', meaning: 'Colheita e cuidado' },
          { name: 'Feixe de trigo', meaning: 'Sustento e o que amadurece' },
          { name: 'Frutos maduros', meaning: 'Abundância do que foi cultivado' },
          { name: 'Jardim florido', meaning: 'Beleza e o que cresce com atenção' },
          { name: 'Manto', meaning: 'Acolhimento e proteção' },
          { name: 'Riacho', meaning: 'A vida que flui e nutre' },
          { name: 'Mãos que oferecem', meaning: 'O gesto de gerar e compartilhar' },
        ],
        upright: [
          { area: 'Amor', text: 'Afeto, atração, cuidado e vínculo que se aprofunda.' },
          { area: 'Trabalho', text: 'Criatividade, projetos que florescem e recursos que se multiplicam.' },
          { area: 'Espiritualidade', text: 'Conexão com o corpo, a natureza e os ciclos da vida.' },
          { area: 'Vida pessoal', text: 'Prazer, fertilidade e capacidade de nutrir a própria vida.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Dependência, ciúme ou cuidado que sufoca.' },
          { area: 'Trabalho', text: 'Bloqueio criativo, excesso ou descuido com o que foi plantado.' },
          { area: 'Espiritualidade', text: 'Desconexão do corpo e dos próprios ritmos.' },
          { area: 'Vida pessoal', text: 'Sensação de escassez, negligência ou dificuldade de receber cuidado.' },
        ],
        message: 'O que você cuida, cresce. Dê tempo, atenção e afeto ao que deseja ver florescer.',
      },
    },
    {
      name: 'The Empress',
      keywords: ['care', 'fertility', 'abundance'],
      support:
        'The Empress stands for the power to care, to bring forth and to grow what receives attention, time and affection.',
      dossier: {
        keyword: 'Abundance',
        element: 'Earth',
        archetype: 'The Mother',
        theme: 'Care, fertility and creation.',
        concept:
          'The Empress stands for the power to care, to bring forth and to grow what receives attention, time and affection.',
        symbols: [
          { name: 'Wheat crown', meaning: 'Harvest and care' },
          { name: 'Sheaf of wheat', meaning: 'Sustenance and what ripens' },
          { name: 'Ripe fruit', meaning: 'The abundance of what was cultivated' },
          { name: 'Flowering garden', meaning: 'Beauty and what grows with attention' },
          { name: 'Cloak', meaning: 'Welcome and protection' },
          { name: 'Stream', meaning: 'Life that flows and nourishes' },
          { name: 'Offering hands', meaning: 'The gesture of creating and sharing' },
        ],
        upright: [
          { area: 'Love', text: 'Affection, attraction, care and a bond that deepens.' },
          { area: 'Work', text: 'Creativity, projects that flourish and resources that multiply.' },
          { area: 'Spirituality', text: 'Connection with the body, nature and the cycles of life.' },
          { area: 'Personal life', text: 'Pleasure, fertility and the capacity to nourish one’s own life.' },
        ],
        reversed: [
          { area: 'Love', text: 'Dependence, jealousy, or care that smothers.' },
          { area: 'Work', text: 'A creative block, excess, or neglect of what was planted.' },
          { area: 'Spirituality', text: 'Disconnection from the body and from one’s own rhythms.' },
          { area: 'Personal life', text: 'A feeling of scarcity, neglect, or difficulty receiving care.' },
        ],
        message: 'What you care for, grows. Give time, attention and affection to what you want to see flourish.',
      },
    },
    '/tarot/a_imperatriz.png',
  ),
  major(
    4,
    {
      name: 'O Imperador',
      keywords: ['ordem', 'autoridade', 'estrutura'],
      support:
        'O Imperador representa a ordem que sustenta uma vida: autoridade consciente, estrutura e a responsabilidade de proteger o que foi construído.',
      dossier: {
        keyword: 'Autoridade',
        element: 'Fogo',
        archetype: 'O Soberano',
        theme: 'Ordem, proteção e estrutura.',
        concept:
          'O Imperador representa a ordem que sustenta uma vida: autoridade consciente, estrutura e a responsabilidade de proteger o que foi construído.',
        symbols: [
          { name: 'Trono de pedra', meaning: 'Estabilidade e base' },
          { name: 'Coroa', meaning: 'Autoridade assumida' },
          { name: 'Cetro', meaning: 'Direção e comando' },
          { name: 'Mão firme', meaning: 'Decisão e constância' },
          { name: 'Manto', meaning: 'Proteção do que está sob cuidado' },
          { name: 'Montanhas', meaning: 'Limites e permanência' },
          { name: 'Fortaleza', meaning: 'Ordem que foi construída' },
        ],
        upright: [
          { area: 'Amor', text: 'Compromisso, proteção e relação com limites claros.' },
          { area: 'Trabalho', text: 'Liderança, organização e decisões firmes.' },
          { area: 'Espiritualidade', text: 'Disciplina interior e responsabilidade pelo próprio caminho.' },
          { area: 'Vida pessoal', text: 'Estabilidade, autoconfiança e capacidade de sustentar o que importa.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Controle excessivo, rigidez ou distância afetiva.' },
          { area: 'Trabalho', text: 'Autoritarismo, teimosia ou falta de estrutura.' },
          { area: 'Espiritualidade', text: 'Poder usado sem consciência, ou dogma.' },
          { area: 'Vida pessoal', text: 'Insegurança disfarçada de controle, ou dificuldade de assumir responsabilidade.' },
        ],
        message: 'Ordem não é rigidez. É a estrutura que protege o que você escolhe construir.',
      },
    },
    {
      name: 'The Emperor',
      keywords: ['order', 'authority', 'structure'],
      support:
        'The Emperor stands for the order that holds a life: conscious authority, structure and the responsibility to protect what has been built.',
      dossier: {
        keyword: 'Authority',
        element: 'Fire',
        archetype: 'The Sovereign',
        theme: 'Order, protection and structure.',
        concept:
          'The Emperor stands for the order that holds a life: conscious authority, structure and the responsibility to protect what has been built.',
        symbols: [
          { name: 'Stone throne', meaning: 'Stability and foundation' },
          { name: 'Crown', meaning: 'Authority that has been assumed' },
          { name: 'Scepter', meaning: 'Direction and command' },
          { name: 'Firm hand', meaning: 'Decision and steadiness' },
          { name: 'Cloak', meaning: 'Protection of what is in one’s care' },
          { name: 'Mountains', meaning: 'Limits and permanence' },
          { name: 'Fortress', meaning: 'Order that was built' },
        ],
        upright: [
          { area: 'Love', text: 'Commitment, protection and a relationship with clear boundaries.' },
          { area: 'Work', text: 'Leadership, organization and firm decisions.' },
          { area: 'Spirituality', text: 'Inner discipline and responsibility for one’s own path.' },
          { area: 'Personal life', text: 'Stability, self-confidence and the capacity to sustain what matters.' },
        ],
        reversed: [
          { area: 'Love', text: 'Excessive control, rigidity or emotional distance.' },
          { area: 'Work', text: 'Authoritarianism, stubbornness or a lack of structure.' },
          { area: 'Spirituality', text: 'Power used without awareness, or dogma.' },
          { area: 'Personal life', text: 'Insecurity disguised as control, or difficulty taking responsibility.' },
        ],
        message: 'Order is not rigidity. It is the structure that protects what you choose to build.',
      },
    },
    '/tarot/o_imperador.png',
  ),
  major(
    5,
    {
      name: 'O Hierofante',
      keywords: ['tradição', 'ensino', 'sabedoria'],
      support:
        'O Hierofante representa a sabedoria que se transmite: a tradição, o ensino e o vínculo com um conhecimento que vem antes de nós.',
      dossier: {
        keyword: 'Tradição',
        element: 'Terra',
        archetype: 'O Mestre',
        theme: 'Tradição, ensino e pertencimento.',
        concept:
          'O Hierofante representa a sabedoria que se transmite: a tradição, o ensino e o vínculo com um conhecimento que vem antes de nós.',
        symbols: [
          { name: 'Mão que ensina', meaning: 'O saber passado de uma pessoa a outra' },
          { name: 'Livro aberto', meaning: 'Conhecimento compartilhado' },
          { name: 'Lamparina', meaning: 'A luz que torna o estudo possível' },
          { name: 'Incenso', meaning: 'Ritual e presença' },
          { name: 'Cajado', meaning: 'Um caminho percorrido com guia' },
          { name: 'Colunas', meaning: 'A tradição que sustenta' },
          { name: 'Coroa', meaning: 'O ofício de quem guarda e ensina' },
        ],
        upright: [
          { area: 'Amor', text: 'Compromisso, valores compartilhados e vínculo que se oficializa.' },
          { area: 'Trabalho', text: 'Aprendizado, mentoria e método que organiza o ofício.' },
          { area: 'Espiritualidade', text: 'Prática, ritual e busca de sentido dentro de uma tradição.' },
          { area: 'Vida pessoal', text: 'Pertencimento, estudo e respeito ao que foi aprendido.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Convenção vazia, pressão externa ou falta de autenticidade.' },
          { area: 'Trabalho', text: 'Dogma, rigidez de método ou autoridade que não ensina.' },
          { area: 'Espiritualidade', text: 'Fé repetida sem escuta, ou recusa de toda orientação.' },
          { area: 'Vida pessoal', text: 'Conformismo, ou isolamento de qualquer tradição.' },
        ],
        message: 'Nem todo caminho precisa ser inventado do zero. Há saber que chega quando você aceita aprender.',
      },
    },
    {
      name: 'The Hierophant',
      keywords: ['tradition', 'teaching', 'wisdom'],
      support:
        'The Hierophant stands for wisdom that is passed on: tradition, teaching and a bond with knowledge that came before us.',
      dossier: {
        keyword: 'Tradition',
        element: 'Earth',
        archetype: 'The Teacher',
        theme: 'Tradition, teaching and belonging.',
        concept:
          'The Hierophant stands for wisdom that is passed on: tradition, teaching and a bond with knowledge that came before us.',
        symbols: [
          { name: 'Teaching hand', meaning: 'Knowledge passed from one person to another' },
          { name: 'Open book', meaning: 'Shared knowledge' },
          { name: 'Oil lamp', meaning: 'The light that makes study possible' },
          { name: 'Incense', meaning: 'Ritual and presence' },
          { name: 'Staff', meaning: 'A path walked with a guide' },
          { name: 'Columns', meaning: 'The tradition that holds' },
          { name: 'Crown', meaning: 'The office of one who keeps and teaches' },
        ],
        upright: [
          { area: 'Love', text: 'Commitment, shared values and a bond that is made formal.' },
          { area: 'Work', text: 'Learning, mentorship and a method that organizes the craft.' },
          { area: 'Spirituality', text: 'Practice, ritual and a search for meaning inside a tradition.' },
          { area: 'Personal life', text: 'Belonging, study and respect for what was learned.' },
        ],
        reversed: [
          { area: 'Love', text: 'Empty convention, outside pressure or a lack of authenticity.' },
          { area: 'Work', text: 'Dogma, a rigid method, or authority that does not teach.' },
          { area: 'Spirituality', text: 'Faith repeated without listening, or the refusal of every guide.' },
          { area: 'Personal life', text: 'Conformity, or cutting oneself off from every tradition.' },
        ],
        message: 'Not every path has to be invented from nothing. Some knowledge arrives when you are willing to learn.',
      },
    },
    '/tarot/o_hierofante.png',
  ),
  major(
    6,
    {
      name: 'Os Enamorados',
      keywords: ['escolha', 'união', 'afinidade'],
      support:
        'Os Enamorados representam a escolha que nasce do encontro: a união de dois caminhos quando há afinidade, clareza e vontade de ambos.',
      dossier: {
        keyword: 'União',
        element: 'Ar',
        archetype: 'O Encontro',
        theme: 'Escolha, união e afinidade.',
        concept:
          'Os Enamorados representam a escolha que nasce do encontro: a união de dois caminhos quando há afinidade, clareza e vontade de ambos.',
        symbols: [
          { name: 'Mãos unidas', meaning: 'O encontro que se escolhe' },
          { name: 'Olhar face a face', meaning: 'Reconhecimento mútuo' },
          { name: 'Lua crescente', meaning: 'O que ilumina a decisão' },
          { name: 'Reflexo na água', meaning: 'Consciência do que se sente' },
          { name: 'Caminho de pedras', meaning: 'O caminho assumido' },
          { name: 'Flores brancas', meaning: 'Pureza de intenção' },
          { name: 'Mantos', meaning: 'O que cada um traz de si' },
        ],
        upright: [
          { area: 'Amor', text: 'Atração, diálogo e escolha consciente de estar junto.' },
          { area: 'Trabalho', text: 'Parceria, alinhamento de valores e decisão compartilhada.' },
          { area: 'Espiritualidade', text: 'Coerência entre o que se sente e o que se escolhe.' },
          { area: 'Vida pessoal', text: 'Clareza de desejo, afinidade e compromisso com o próprio caminho.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Desacordo, hesitação ou vínculo sem verdade.' },
          { area: 'Trabalho', text: 'Parceria desalinhada, escolha adiada ou conflito de valores.' },
          { area: 'Espiritualidade', text: 'Confusão entre desejo e decisão.' },
          { area: 'Vida pessoal', text: 'Indecisão, atração dispersa ou dificuldade de escolher.' },
        ],
        message: 'Uma união verdadeira começa numa escolha clara. Olhe para o que combina com você e decida com o coração acordado.',
      },
    },
    {
      name: 'The Lovers',
      keywords: ['choice', 'union', 'affinity'],
      support:
        'The Lovers stand for the choice born of a meeting: the union of two paths when there is affinity, clarity and the will of both.',
      dossier: {
        keyword: 'Union',
        element: 'Air',
        archetype: 'The Meeting',
        theme: 'Choice, union and affinity.',
        concept:
          'The Lovers stand for the choice born of a meeting: the union of two paths when there is affinity, clarity and the will of both.',
        symbols: [
          { name: 'Joined hands', meaning: 'The meeting that is chosen' },
          { name: 'Face-to-face gaze', meaning: 'Mutual recognition' },
          { name: 'Crescent moon', meaning: 'What illuminates the decision' },
          { name: 'Reflection in the water', meaning: 'Awareness of what is felt' },
          { name: 'Stone path', meaning: 'The way that is taken' },
          { name: 'White flowers', meaning: 'Purity of intention' },
          { name: 'Cloaks', meaning: 'What each person brings of themselves' },
        ],
        upright: [
          { area: 'Love', text: 'Attraction, dialogue and a conscious choice to be together.' },
          { area: 'Work', text: 'Partnership, aligned values and a shared decision.' },
          { area: 'Spirituality', text: 'Coherence between what is felt and what is chosen.' },
          { area: 'Personal life', text: 'Clarity of desire, affinity and commitment to one’s own path.' },
        ],
        reversed: [
          { area: 'Love', text: 'Disagreement, hesitation or a bond without truth.' },
          { area: 'Work', text: 'A misaligned partnership, a delayed choice or a conflict of values.' },
          { area: 'Spirituality', text: 'Confusion between desire and decision.' },
          { area: 'Personal life', text: 'Indecision, scattered attraction or difficulty choosing.' },
        ],
        message: 'A true union begins with a clear choice. Look at what fits you, and decide with your heart awake.',
      },
    },
    '/tarot/os_enamorados.png',
  ),
  major(
    7,
    { name: 'O Carro', keywords: ['direção', 'condução', 'rumo'], support: 'Ajuda a falar de avanço quando duas forças precisam do mesmo rumo.' },
    { name: 'The Chariot', keywords: ['direction', 'conduct', 'course'], support: 'Helps talk about moving forward when two forces need the same course.' },
  ),
  major(
    8,
    { name: 'A Força', keywords: ['firmeza', 'paciência', 'pulso'], support: 'Trata de força quieta: permanecer com o que é difícil sem esmagar.' },
    { name: 'Strength', keywords: ['steadiness', 'patience', 'nerve'], support: 'A lens for quiet strength: staying with what is difficult without crushing it.' },
  ),
  major(
    9,
    { name: 'O Eremita', keywords: ['recolhimento', 'critério', 'estudo'], support: 'Serve para uma pausa de estudo e para a pergunta que se faz melhor a sós.' },
    { name: 'The Hermit', keywords: ['retreat', 'discernment', 'study'], support: 'Fits a pause for study, and the question that is better asked alone.' },
  ),
  major(
    10,
    { name: 'A Roda da Fortuna', keywords: ['ciclo', 'virada', 'tempo'], support: 'Lembra que a cena está em movimento. Não marca a data de uma virada.' },
    { name: 'Wheel of Fortune', keywords: ['cycle', 'turn', 'time'], support: 'Reminds you the scene is in motion. It does not date a turning point.' },
  ),
  major(
    11,
    { name: 'A Justiça', keywords: ['ajuste', 'peso', 'consequência'], support: 'Abre o tema de responsabilidade e do que pede ser colocado na balança.' },
    { name: 'Justice', keywords: ['adjustment', 'weight', 'consequence'], support: 'Opens the theme of responsibility, and of what needs to be placed on the scale.' },
  ),
  major(
    12,
    { name: 'O Enforcado', keywords: ['pausa', 'ângulo', 'espera'], support: 'Nomeia uma pausa que muda o ponto de vista. Não é uma punição.' },
    { name: 'The Hanged Man', keywords: ['pause', 'angle', 'waiting'], support: 'Names a pause that changes the viewpoint. It is not a punishment.' },
  ),
  major(
    13,
    { name: 'A Morte', keywords: ['encerramento', 'muda', 'passagem'], support: 'Fala do que termina para que outra forma exista. Não anuncia uma morte literal.' },
    { name: 'Death', keywords: ['ending', 'change', 'passage'], support: 'Speaks of what ends so another form can exist. It does not announce a literal death.' },
  ),
  major(
    14,
    { name: 'A Temperança', keywords: ['medida', 'mistura', 'paciência'], support: 'Serve para dosar, combinar e não forçar o tempo de um processo.' },
    { name: 'Temperance', keywords: ['measure', 'mixing', 'patience'], support: 'A lens for measure, mixing, and not forcing the timing of a process.' },
  ),
  major(
    15,
    { name: 'O Diabo', keywords: ['vínculo', 'apego', 'contrato'], support: 'Ajuda a olhar um laço que aperta: hábito, medo ou acordo que já não serve.' },
    { name: 'The Devil', keywords: ['bond', 'attachment', 'contract'], support: 'Helps look at a bond that tightens: habit, fear, or an agreement that no longer serves.' },
  ),
  major(
    16,
    { name: 'A Torre', keywords: ['ruptura', 'queda', 'verdade'], support: 'Marca o que não se sustenta. Não pede que se force uma ruína.' },
    { name: 'The Tower', keywords: ['rupture', 'fall', 'truth'], support: 'Marks what does not hold. It does not call for forcing a collapse.' },
  ),
  major(
    17,
    { name: 'A Estrela', keywords: ['orientação', 'reparo', 'horizonte'], support: 'Depois de uma quebra, nomeia um fio fino de orientação e de cuidado.' },
    { name: 'The Star', keywords: ['orientation', 'repair', 'horizon'], support: 'After a break, it names a thin thread of orientation and care.' },
  ),
  major(
    18,
    { name: 'A Lua', keywords: ['névoa', 'medo', 'incerteza'], support: 'Serve para o que está mal iluminado: sonho, medo ou informação incompleta.' },
    { name: 'The Moon', keywords: ['mist', 'fear', 'uncertainty'], support: 'Fits what is poorly lit: dream, fear, or incomplete information.' },
  ),
  major(
    19,
    { name: 'O Sol', keywords: ['clareza', 'vitalidade', 'evidência'], support: 'Ajuda a falar do que já pode ser visto com nitidez, sem drama.' },
    { name: 'The Sun', keywords: ['clarity', 'vitality', 'evidence'], support: 'Helps talk about what can already be seen clearly, without drama.' },
  ),
  major(
    20,
    { name: 'O Julgamento', keywords: ['chamado', 'revisão', 'resposta'], support: 'Convida a rever uma história e a decidir o que ainda merece resposta.' },
    { name: 'Judgement', keywords: ['call', 'review', 'answer'], support: 'Invites a review of a story, and a decision about what still deserves an answer.' },
  ),
  major(
    21,
    { name: 'O Mundo', keywords: ['ciclo', 'integração', 'feito'], support: 'Marca um ciclo que fecha e o que já pode ser reconhecido como feito.' },
    { name: 'The World', keywords: ['cycle', 'integration', 'completion'], support: 'Marks a cycle that closes, and what can already be recognized as done.' },
  ),
]

const WANDS: TarotCard[] = [
  minor( 'wands', 1,
    { name: 'Ás de Paus', keywords: ['faísca', 'vontade', 'começo'], support: 'O primeiro impulso do naipe: uma vontade que ainda precisa de forma.' },
    { name: 'Ace of Wands', keywords: ['spark', 'will', 'start'], support: 'The suit’s first impulse: a will that still needs a form.' },
  ),
  minor( 'wands', 2,
    { name: 'Dois de Paus', keywords: ['plano', 'rumo', 'parceria'], support: 'Um plano encontra outro: parceria ou disputa de rumo.' },
    { name: 'Two of Wands', keywords: ['plan', 'course', 'partnership'], support: 'One plan meets another: partnership, or a dispute of direction.' },
  ),
  minor( 'wands', 3,
    { name: 'Três de Paus', keywords: ['avanço', 'espera', 'horizonte'], support: 'Algo já saiu do papel e espera o próximo passo, não a pressa.' },
    { name: 'Three of Wands', keywords: ['progress', 'waiting', 'horizon'], support: 'Something has already left the page and is waiting for the next step, not for haste.' },
  ),
  minor( 'wands', 4,
    { name: 'Quatro de Paus', keywords: ['pausa', 'base', 'marco'], support: 'Uma pausa estável: o que foi erguido pede manutenção, não um novo incêndio.' },
    { name: 'Four of Wands', keywords: ['pause', 'base', 'milestone'], support: 'A stable pause: what has been raised needs care, not a new fire.' },
  ),
  minor( 'wands', 5,
    { name: 'Cinco de Paus', keywords: ['atrito', 'disputa', 'ensaio'], support: 'Várias vontades no mesmo espaço. Serve para nomear o atrito, não para eleger um vencedor.' },
    { name: 'Five of Wands', keywords: ['friction', 'contest', 'trial'], support: 'Several wills in the same space. It names the friction. It does not elect a winner.' },
  ),
  minor( 'wands', 6,
    { name: 'Seis de Paus', keywords: ['reconhecimento', 'avanço', 'público'], support: 'Olha o que já avançou e o que ainda é só vaidade de reconhecimento.' },
    { name: 'Six of Wands', keywords: ['recognition', 'progress', 'public'], support: 'Looks at what has already moved forward, and at what is still only the vanity of recognition.' },
  ),
  minor( 'wands', 7,
    { name: 'Sete de Paus', keywords: ['defesa', 'posição', 'limite'], support: 'Uma posição que se defende. A pergunta é o que vale a pena sustentar.' },
    { name: 'Seven of Wands', keywords: ['defense', 'position', 'boundary'], support: 'A position being defended. The question is what is worth holding.' },
  ),
  minor( 'wands', 8,
    { name: 'Oito de Paus', keywords: ['rapidez', 'recado', 'movimento'], support: 'Movimento rápido. Útil para falar de recado, viagem ou decisão que não espera.' },
    { name: 'Eight of Wands', keywords: ['speed', 'message', 'movement'], support: 'Swift movement. Useful for a message, a journey, or a decision that will not wait.' },
  ),
  minor( 'wands', 9,
    { name: 'Nove de Paus', keywords: ['cansaço', 'guarda', 'critério'], support: 'Cansaço de uma guarda longa. Pede critério sobre o que ainda é ameaça.' },
    { name: 'Nine of Wands', keywords: ['fatigue', 'guard', 'discernment'], support: 'The fatigue of a long watch. It asks for discernment about what is still a threat.' },
  ),
  minor( 'wands', 10,
    { name: 'Dez de Paus', keywords: ['carga', 'excesso', 'peso'], support: 'Carga demais. Ajuda a ver o que é responsabilidade e o que já pode ser pousado.' },
    { name: 'Ten of Wands', keywords: ['load', 'excess', 'weight'], support: 'Too much to carry. It helps separate what is a responsibility from what can already be set down.' },
  ),
  minor( 'wands', 11,
    { name: 'Pajem de Paus', keywords: ['curiosidade', 'recado', 'ensaio'], support: 'Aprendiz do fogo: curiosidade, um recado, um jeito novo de agir.' },
    { name: 'Page of Wands', keywords: ['curiosity', 'message', 'trial'], support: 'An apprentice of fire: curiosity, a message, a new way of acting.' },
  ),
  minor( 'wands', 12,
    { name: 'Cavaleiro de Paus', keywords: ['marcha', 'pressa', 'avanço'], support: 'Ação em marcha. Olha o ritmo: avanço, pressa ou fuga.' },
    { name: 'Knight of Wands', keywords: ['march', 'haste', 'advance'], support: 'Action on the move. Look at the pace: advance, haste, or flight.' },
  ),
  minor( 'wands', 13,
    { name: 'Rainha de Paus', keywords: ['presença', 'calor', 'firmeza'], support: 'Calor firme no tema da vontade, sem queimar a cena.' },
    { name: 'Queen of Wands', keywords: ['presence', 'warmth', 'steadiness'], support: 'Steady heat in matters of will, without burning the scene.' },
  ),
  minor( 'wands', 14,
    { name: 'Rei de Paus', keywords: ['direção', 'rumo', 'resposta'], support: 'Direção do naipe: escolher o rumo e responder pelo que a ação provoca.' },
    { name: 'King of Wands', keywords: ['direction', 'course', 'answer'], support: 'The suit’s direction: choosing the course and answering for what the action causes.' },
  ),
]

const CUPS: TarotCard[] = [
  minor( 'cups', 1,
    { name: 'Ás de Copas', keywords: ['abertura', 'afeto', 'oferta'], support: 'Abertura afetiva: um começo de sentimento, de oferta ou de imaginação.' },
    { name: 'Ace of Cups', keywords: ['opening', 'feeling', 'offer'], support: 'An emotional opening: a beginning of feeling, of an offer, or of imagination.' },
  ),
  minor( 'cups', 2,
    { name: 'Dois de Copas', keywords: ['encontro', 'troca', 'reciprocidade'], support: 'Descreve uma troca. Não prova um vínculo.' },
    { name: 'Two of Cups', keywords: ['meeting', 'exchange', 'reciprocity'], support: 'It describes an exchange. It does not prove a bond.' },
  ),
  minor( 'cups', 3,
    { name: 'Três de Copas', keywords: ['convívio', 'grupo', 'celebração'], support: 'Convivência em volta de um assunto do coração: grupo, festa ou aliança simples.' },
    { name: 'Three of Cups', keywords: ['company', 'group', 'celebration'], support: 'Company around a matter of the heart: a group, a celebration, or a simple alliance.' },
  ),
  minor( 'cups', 4,
    { name: 'Quatro de Copas', keywords: ['saciação', 'desinteresse', 'oferta'], support: 'Algo é oferecido e ainda não é visto. Pode ser cansaço, não rejeição definitiva.' },
    { name: 'Four of Cups', keywords: ['satiety', 'detachment', 'offer'], support: 'Something is offered and not yet seen. It may be tiredness, not a final refusal.' },
  ),
  minor( 'cups', 5,
    { name: 'Cinco de Copas', keywords: ['perda', 'foco', 'resto'], support: 'A perda ocupa o foco. Também há o que permanece de pé e pode ser olhado depois.' },
    { name: 'Five of Cups', keywords: ['loss', 'focus', 'remainder'], support: 'The loss holds the focus. Something also remains standing and can be looked at later.' },
  ),
  minor( 'cups', 6,
    { name: 'Seis de Copas', keywords: ['memória', 'gesto', 'passado'], support: 'Um afeto que volta como lembrança, como gesto antigo ou como cuidado.' },
    { name: 'Six of Cups', keywords: ['memory', 'gesture', 'past'], support: 'A feeling that returns as memory, as an old gesture, or as care.' },
  ),
  minor( 'cups', 7,
    { name: 'Sete de Copas', keywords: ['fantasia', 'opção', 'névoa'], support: 'Muitas imagens e pouca escolha. Serve para falar de fantasia e do que ainda é ilusão.' },
    { name: 'Seven of Cups', keywords: ['fantasy', 'option', 'mist'], support: 'Many images and little choice. It helps talk about fantasy, and about what is still illusion.' },
  ),
  minor( 'cups', 8,
    { name: 'Oito de Copas', keywords: ['afastamento', 'busca', 'saída'], support: 'Nomeia o afastamento do que já não alimenta.' },
    { name: 'Eight of Cups', keywords: ['withdrawal', 'search', 'leaving'], support: 'Names a withdrawal from what no longer nourishes.' },
  ),
  minor( 'cups', 9,
    { name: 'Nove de Copas', keywords: ['contentamento', 'medida', 'gosto'], support: 'Um contentamento simples, que pede medida para não virar exigência.' },
    { name: 'Nine of Cups', keywords: ['contentment', 'measure', 'pleasure'], support: 'A simple contentment, which needs measure so it does not become a demand.' },
  ),
  minor( 'cups', 10,
    { name: 'Dez de Copas', keywords: ['convívio', 'casa', 'horizonte'], support: 'Harmonia de grupo ou de casa como horizonte. Não é garantia de um lar.' },
    { name: 'Ten of Cups', keywords: ['company', 'home', 'horizon'], support: 'Harmony of a group or a household as a horizon. It is not a guarantee of a home.' },
  ),
  minor( 'cups', 11,
    { name: 'Pajem de Copas', keywords: ['mensagem', 'estudo', 'escuta'], support: 'Mensagem sensível: estudo do sentimento, um convite, um jeito novo de escutar.' },
    { name: 'Page of Cups', keywords: ['message', 'study', 'listening'], support: 'A sensitive message: study of a feeling, an invitation, a new way of listening.' },
  ),
  minor( 'cups', 12,
    { name: 'Cavaleiro de Copas', keywords: ['busca', 'ideal', 'movimento'], support: 'O sentimento em movimento: busca, ideal ou romance que corre na frente dos fatos.' },
    { name: 'Knight of Cups', keywords: ['search', 'ideal', 'movement'], support: 'Feeling in motion: a search, an ideal, or a romance that runs ahead of the facts.' },
  ),
  minor( 'cups', 13,
    { name: 'Rainha de Copas', keywords: ['profundidade', 'continência', 'cuidado'], support: 'Profundidade do sentimento, contida o bastante para não alagar o tema.' },
    { name: 'Queen of Cups', keywords: ['depth', 'containment', 'care'], support: 'Depth of feeling, held so it does not flood the theme.' },
  ),
  minor( 'cups', 14,
    { name: 'Rei de Copas', keywords: ['limite', 'afeto', 'responsabilidade'], support: 'O tema afetivo com responsabilidade e com limite claro.' },
    { name: 'King of Cups', keywords: ['boundary', 'feeling', 'responsibility'], support: 'An emotional theme held with responsibility and a clear boundary.' },
  ),
]

const SWORDS: TarotCard[] = [
  minor( 'swords', 1,
    { name: 'Ás de Espadas', keywords: ['ideia', 'corte', 'clareza'], support: 'Uma ideia cortante. Clareza que ainda pode ferir se for usada sem medida.' },
    { name: 'Ace of Swords', keywords: ['idea', 'cut', 'clarity'], support: 'A cutting idea. Clarity that can still wound if it is used without measure.' },
  ),
  minor( 'swords', 2,
    { name: 'Dois de Espadas', keywords: ['impasse', 'dúvida', 'escolha'], support: 'Impasse: duas razões, e a decisão ainda não foi feita.' },
    { name: 'Two of Swords', keywords: ['impasse', 'doubt', 'choice'], support: 'An impasse: two reasons, and the decision has not been made.' },
  ),
  minor( 'swords', 3,
    { name: 'Três de Espadas', keywords: ['mágoa', 'verdade', 'dor'], support: 'Fala de mágoa e de uma verdade que dói. Não é um castigo.' },
    { name: 'Three of Swords', keywords: ['hurt', 'truth', 'pain'], support: 'It speaks of hurt and of a truth that pains. It is not a punishment.' },
  ),
  minor( 'swords', 4,
    { name: 'Quatro de Espadas', keywords: ['trégua', 'descanso', 'juízo'], support: 'Descanso da mente: uma trégua para recuperar o juízo.' },
    { name: 'Four of Swords', keywords: ['truce', 'rest', 'judgment'], support: 'Rest for the mind: a truce in which judgment can recover.' },
  ),
  minor( 'swords', 5,
    { name: 'Cinco de Espadas', keywords: ['conflito', 'custo', 'vantagem'], support: 'Conflito em que a vantagem tem um custo. Não coroa um vencedor.' },
    { name: 'Five of Swords', keywords: ['conflict', 'cost', 'advantage'], support: 'A conflict in which advantage has a cost. It does not crown a winner.' },
  ),
  minor( 'swords', 6,
    { name: 'Seis de Espadas', keywords: ['travessia', 'afastamento', 'calma'], support: 'Travessia para um lugar mais quieto. Mudança de ambiente mental, não um destino marcado.' },
    { name: 'Six of Swords', keywords: ['crossing', 'distance', 'calm'], support: 'A crossing toward a quieter place. A change of mental weather, not a dated destination.' },
  ),
  minor( 'swords', 7,
    { name: 'Sete de Espadas', keywords: ['estratégia', 'evasão', 'sigilo'], support: 'O que se leva escondido. A pergunta é se isso é recurso ou fuga.' },
    { name: 'Seven of Swords', keywords: ['strategy', 'evasion', 'secrecy'], support: 'What is carried in secret. The question is whether that is a resource or a flight.' },
  ),
  minor( 'swords', 8,
    { name: 'Oito de Espadas', keywords: ['prisão', 'pensamento', 'medo'], support: 'Sensação de prisão feita de pensamentos. Pede checar o que é fato e o que é medo.' },
    { name: 'Eight of Swords', keywords: ['confinement', 'thought', 'fear'], support: 'A sense of confinement made of thoughts. It asks what is fact and what is fear.' },
  ),
  minor( 'swords', 9,
    { name: 'Nove de Espadas', keywords: ['angústia', 'ruminação', 'noite'], support: 'Preocupação que se repete. Não diagnostica. Pede cuidado e chão.' },
    { name: 'Nine of Swords', keywords: ['anguish', 'rumination', 'night'], support: 'A worry that repeats. It does not diagnose. It asks for care and for ground.' },
  ),
  minor( 'swords', 10,
    { name: 'Dez de Espadas', keywords: ['fundo', 'fim', 'versão'], support: 'Um ciclo de ideia que chegou ao fundo. É o fim de uma versão da história, não o fim dela.' },
    { name: 'Ten of Swords', keywords: ['bottom', 'ending', 'version'], support: 'A cycle of thought that has hit the bottom. It is the end of one version of the story, not of the story itself.' },
  ),
  minor( 'swords', 11,
    { name: 'Pajem de Espadas', keywords: ['pergunta', 'observação', 'estudo'], support: 'Estudante do corte: uma pergunta, uma observação, uma verdade ainda em treino.' },
    { name: 'Page of Swords', keywords: ['question', 'observation', 'study'], support: 'A student of the cut: a question, an observation, a truth still in training.' },
  ),
  minor( 'swords', 12,
    { name: 'Cavaleiro de Espadas', keywords: ['debate', 'pressa', 'defesa'], support: 'O pensamento em velocidade: debate, pressa de concluir ou defesa.' },
    { name: 'Knight of Swords', keywords: ['debate', 'haste', 'defense'], support: 'Thought at speed: debate, a rush to conclude, or defense.' },
  ),
  minor( 'swords', 13,
    { name: 'Rainha de Espadas', keywords: ['clareza', 'franqueza', 'limite'], support: 'O problema visto por inteiro, com franqueza que não vira crueldade.' },
    { name: 'Queen of Swords', keywords: ['clarity', 'candor', 'boundary'], support: 'The problem seen whole, with candor that does not turn into cruelty.' },
  ),
  minor( 'swords', 14,
    { name: 'Rei de Espadas', keywords: ['critério', 'decisão', 'juízo'], support: 'Autoridade do juízo: decidir com critério e responder pelo corte que se faz.' },
    { name: 'King of Swords', keywords: ['discernment', 'decision', 'judgment'], support: 'Authority of judgment: deciding with discernment and answering for the cut one makes.' },
  ),
]

const PENTACLES: TarotCard[] = [
  minor( 'pentacles', 1,
    { name: 'Ás de Ouros', keywords: ['semente', 'ofício', 'chance'], support: 'Uma chance material: semente de trabalho, de dinheiro ou de ofício.' },
    { name: 'Ace of Pentacles', keywords: ['seed', 'craft', 'chance'], support: 'A material chance: a seed of work, of money, or of a craft.' },
  ),
  minor( 'pentacles', 2,
    { name: 'Dois de Ouros', keywords: ['recurso', 'equilíbrio', 'jogo'], support: 'Dois compromissos ao mesmo tempo. O equilíbrio ainda é exercício.' },
    { name: 'Two of Pentacles', keywords: ['resource', 'balance', 'juggle'], support: 'Two commitments at once. Balance is still a practice.' },
  ),
  minor( 'pentacles', 3,
    { name: 'Três de Ouros', keywords: ['ofício', 'estudo', 'colaboração'], support: 'Competência em conjunto: o que se constrói com estudo e com outras mãos.' },
    { name: 'Three of Pentacles', keywords: ['craft', 'study', 'collaboration'], support: 'Skill in company: what is built with study and with other hands.' },
  ),
  minor( 'pentacles', 4,
    { name: 'Quatro de Ouros', keywords: ['reter', 'segurança', 'apego'], support: 'Segurança ou apego ao que já se tem. A pergunta é o que precisa circular.' },
    { name: 'Four of Pentacles', keywords: ['holding', 'security', 'attachment'], support: 'Security, or attachment to what is already held. The question is what needs to circulate.' },
  ),
  minor( 'pentacles', 5,
    { name: 'Cinco de Ouros', keywords: ['escassez', 'dificuldade', 'apoio'], support: 'Escassez sentida. Também aponta a ajuda que pode estar fora do foco.' },
    { name: 'Five of Pentacles', keywords: ['scarcity', 'hardship', 'support'], support: 'A felt scarcity. It also points to help that may sit outside the focus.' },
  ),
  minor( 'pentacles', 6,
    { name: 'Seis de Ouros', keywords: ['troca', 'apoio', 'medida'], support: 'Dar e receber, com atenção à dívida e à medida da troca.' },
    { name: 'Six of Pentacles', keywords: ['exchange', 'support', 'measure'], support: 'Giving and receiving, with attention to debt and to the measure of the exchange.' },
  ),
  minor( 'pentacles', 7,
    { name: 'Sete de Ouros', keywords: ['espera', 'plantio', 'paciência'], support: 'Espera do que foi plantado. Paciência de colheita, sem data prometida.' },
    { name: 'Seven of Pentacles', keywords: ['waiting', 'planting', 'patience'], support: 'Waiting on what was planted. The patience of a harvest, with no promised date.' },
  ),
  minor( 'pentacles', 8,
    { name: 'Oito de Ouros', keywords: ['ofício', 'repetição', 'dedicação'], support: 'Trabalho repetido que apura o ofício. Dedicação visível, não talento mágico.' },
    { name: 'Eight of Pentacles', keywords: ['craft', 'repetition', 'dedication'], support: 'Repeated work that refines a craft. Visible dedication, not magic talent.' },
  ),
  minor( 'pentacles', 9,
    { name: 'Nove de Ouros', keywords: ['autonomia', 'conforto', 'cuidado'], support: 'Um conforto conquistado, que ainda depende de cuidado para se manter.' },
    { name: 'Nine of Pentacles', keywords: ['autonomy', 'comfort', 'care'], support: 'A comfort that was earned, and that still depends on care if it is to last.' },
  ),
  minor( 'pentacles', 10,
    { name: 'Dez de Ouros', keywords: ['estrutura', 'legado', 'tempo'], support: 'Estrutura de longo prazo: casa, legado ou trabalho que atravessa o tempo. É horizonte, não contrato.' },
    { name: 'Ten of Pentacles', keywords: ['structure', 'legacy', 'time'], support: 'A long structure: household, legacy, or work that crosses time. It is a horizon, not a contract.' },
  ),
  minor( 'pentacles', 11,
    { name: 'Pajem de Ouros', keywords: ['estudo', 'ofício', 'começo'], support: 'Aprendiz da matéria: estudo, uma oportunidade pequena, um ofício em começo.' },
    { name: 'Page of Pentacles', keywords: ['study', 'craft', 'beginning'], support: 'An apprentice of matter: study, a small opportunity, a craft at its beginning.' },
  ),
  minor( 'pentacles', 12,
    { name: 'Cavaleiro de Ouros', keywords: ['rotina', 'persistência', 'método'], support: 'Método em marcha: rotina e persistência, mesmo quando o passo é lento.' },
    { name: 'Knight of Pentacles', keywords: ['routine', 'persistence', 'method'], support: 'Method on the move: routine and persistence, even when the step is slow.' },
  ),
  minor( 'pentacles', 13,
    { name: 'Rainha de Ouros', keywords: ['bom senso', 'cuidado', 'concreto'], support: 'O concreto administrado com bom senso.' },
    { name: 'Queen of Pentacles', keywords: ['sense', 'care', 'matter'], support: 'Practical matters handled with good sense.' },
  ),
  minor( 'pentacles', 14,
    { name: 'Rei de Ouros', keywords: ['recurso', 'regra', 'responsabilidade'], support: 'O recurso sob uma regra: trabalho, patrimônio ou a ordem da matéria.' },
    { name: 'King of Pentacles', keywords: ['resource', 'rule', 'responsibility'], support: 'A resource under a rule: work, holdings, or the order of practical matters.' },
  ),
]

export const tarotDeck: TarotCard[] = [...MAJORS, ...WANDS, ...CUPS, ...SWORDS, ...PENTACLES]

const byId = new Map(tarotDeck.map((card) => [card.id, card]))

export function tarotCard(id: string | undefined): TarotCard | undefined {
  if (!id) return undefined
  return byId.get(id)
}

export function tarotCopy(card: TarotCard, locale: Locale): TarotCopy {
  return locale === 'en' ? card.en : card.pt
}

export function tarotNeighbors(id: string): { previous: TarotCard | null; next: TarotCard | null } {
  const index = tarotDeck.findIndex((card) => card.id === id)
  if (index < 0) return { previous: null, next: null }
  return {
    previous: index > 0 ? (tarotDeck[index - 1] ?? null) : null,
    next: index < tarotDeck.length - 1 ? (tarotDeck[index + 1] ?? null) : null,
  }
}

export function drawTarotCards(count: number): TarotCard[] {
  const pool = [...tarotDeck]
  const drawn: TarotCard[] = []
  const buffer = new Uint32Array(1)
  while (drawn.length < count && pool.length > 0) {
    crypto.getRandomValues(buffer)
    const index = (buffer[0] ?? 0) % pool.length
    const card = pool.splice(index, 1)[0]
    if (card) drawn.push(card)
  }
  return drawn
}
