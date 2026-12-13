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
    {
      name: 'O Carro',
      keywords: ['vontade', 'direção', 'conquista'],
      support:
        'O Carro representa a vontade que coloca forças diferentes no mesmo rumo e transforma intenção em avanço.',
      dossier: {
        keyword: 'Direção',
        element: 'Água',
        archetype: 'O Condutor',
        theme: 'Vontade, direção e conquista.',
        concept:
          'O Carro representa a vontade que coloca forças diferentes no mesmo rumo e transforma intenção em avanço.',
        symbols: [
          { name: 'Carro', meaning: 'Avanço com estrutura' },
          { name: 'Rédeas', meaning: 'A vontade que conduz' },
          { name: 'Dois cavalos', meaning: 'Forças diferentes no mesmo rumo' },
          { name: 'Coroa', meaning: 'A decisão de quem segue' },
          { name: 'Estrada', meaning: 'O caminho assumido' },
          { name: 'Montanha', meaning: 'O destino à frente' },
          { name: 'Lua crescente', meaning: 'A luz que orienta a viagem' },
        ],
        upright: [
          { area: 'Amor', text: 'Iniciativa, compromisso e avanço de um vínculo.' },
          { area: 'Trabalho', text: 'Foco, liderança e progresso com direção clara.' },
          { area: 'Espiritualidade', text: 'Disciplina da vontade e coerência entre desejo e caminho.' },
          { area: 'Vida pessoal', text: 'Determinação, autoconfiança e capacidade de seguir em frente.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Controle, pressa ou caminhos que não combinam.' },
          { area: 'Trabalho', text: 'Dispersão, obstinação ou avanço sem plano.' },
          { area: 'Espiritualidade', text: 'Vontade que atropela a escuta.' },
          { area: 'Vida pessoal', text: 'Falta de rumo, impulso sem direção ou força dividida.' },
        ],
        message: 'Você já sabe o rumo. Segure as rédeas e faça as forças da sua vida andarem juntas.',
      },
    },
    {
      name: 'The Chariot',
      keywords: ['will', 'direction', 'victory'],
      support:
        'The Chariot stands for the will that sets different forces on the same course and turns intention into forward movement.',
      dossier: {
        keyword: 'Direction',
        element: 'Water',
        archetype: 'The Driver',
        theme: 'Will, direction and victory.',
        concept:
          'The Chariot stands for the will that sets different forces on the same course and turns intention into forward movement.',
        symbols: [
          { name: 'Chariot', meaning: 'Forward movement with structure' },
          { name: 'Reins', meaning: 'The will that steers' },
          { name: 'Two horses', meaning: 'Different forces on one course' },
          { name: 'Crown', meaning: 'The decision of the one who goes on' },
          { name: 'Road', meaning: 'The path that is taken' },
          { name: 'Mountain', meaning: 'The destination ahead' },
          { name: 'Crescent moon', meaning: 'The light that orients the journey' },
        ],
        upright: [
          { area: 'Love', text: 'Initiative, commitment and a bond that moves forward.' },
          { area: 'Work', text: 'Focus, leadership and progress with a clear direction.' },
          { area: 'Spirituality', text: 'A disciplined will and coherence between desire and path.' },
          { area: 'Personal life', text: 'Determination, self-confidence and the capacity to go on.' },
        ],
        reversed: [
          { area: 'Love', text: 'Control, haste, or paths that do not fit together.' },
          { area: 'Work', text: 'Scattering, stubbornness, or movement without a plan.' },
          { area: 'Spirituality', text: 'A will that overrides listening.' },
          { area: 'Personal life', text: 'A lack of course, impulse without direction, or a divided force.' },
        ],
        message: 'You already know the course. Hold the reins and let the forces of your life move together.',
      },
    },
    '/tarot/o_carro.png',
  ),
  major(
    8,
    {
      name: 'A Força',
      keywords: ['coragem', 'calma', 'firmeza'],
      support:
        'A Força representa a coragem quieta: a firmeza que conduz o instinto com calma, sem esmagar o que é difícil.',
      dossier: {
        keyword: 'Coragem',
        element: 'Fogo',
        archetype: 'A Corajosa',
        theme: 'Coragem, calma e firmeza.',
        concept:
          'A Força representa a coragem quieta: a firmeza que conduz o instinto com calma, sem esmagar o que é difícil.',
        symbols: [
          { name: 'Mão sobre o leão', meaning: 'Firmeza sem violência' },
          { name: 'Leão calmo', meaning: 'O instinto que aceita a calma' },
          { name: 'Serenidade', meaning: 'Coragem que não precisa gritar' },
          { name: 'Coroa de flores', meaning: 'Delicadeza que sustenta' },
          { name: 'Manto', meaning: 'Proteção sem agressão' },
          { name: 'Jardim', meaning: 'O que permanece vivo com cuidado' },
          { name: 'Lua na água', meaning: 'A luz quieta que orienta' },
        ],
        upright: [
          { area: 'Amor', text: 'Paciência, ternura firme e confiança que acalma.' },
          { area: 'Trabalho', text: 'Persistência, pulso sereno e liderança sem imposição.' },
          { area: 'Espiritualidade', text: 'Domínio interior e coragem de permanecer com o que dói.' },
          { area: 'Vida pessoal', text: 'Autocontrole, compaixão e força que não humilha.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Ciúme, insegurança ou dureza disfarçada de cuidado.' },
          { area: 'Trabalho', text: 'Desânimo, força usada para pressionar, ou falta de pulso.' },
          { area: 'Espiritualidade', text: 'Medo que vence a calma, ou repressão do que se sente.' },
          { area: 'Vida pessoal', text: 'Impaciência, autocrítica ou coragem que se esgota.' },
        ],
        message: 'A força que dura não grita. Permaneça com o que é difícil e conduza com calma.',
      },
    },
    {
      name: 'Strength',
      keywords: ['courage', 'calm', 'steadiness'],
      support:
        'Strength stands for quiet courage: the steadiness that guides instinct with calm, without crushing what is difficult.',
      dossier: {
        keyword: 'Courage',
        element: 'Fire',
        archetype: 'The Courageous',
        theme: 'Courage, calm and steadiness.',
        concept:
          'Strength stands for quiet courage: the steadiness that guides instinct with calm, without crushing what is difficult.',
        symbols: [
          { name: 'Hand on the lion', meaning: 'Steadiness without violence' },
          { name: 'Calm lion', meaning: 'Instinct that accepts calm' },
          { name: 'Serenity', meaning: 'Courage that does not need to shout' },
          { name: 'Flower crown', meaning: 'Gentleness that holds' },
          { name: 'Cloak', meaning: 'Protection without aggression' },
          { name: 'Garden', meaning: 'What stays alive through care' },
          { name: 'Moon in the water', meaning: 'The quiet light that guides' },
        ],
        upright: [
          { area: 'Love', text: 'Patience, firm tenderness and a trust that calms.' },
          { area: 'Work', text: 'Persistence, a steady hand and leadership without imposition.' },
          { area: 'Spirituality', text: 'Inner mastery and the courage to stay with what hurts.' },
          { area: 'Personal life', text: 'Self-control, compassion and a strength that does not humiliate.' },
        ],
        reversed: [
          { area: 'Love', text: 'Jealousy, insecurity, or harshness disguised as care.' },
          { area: 'Work', text: 'Discouragement, force used to pressure, or a lack of nerve.' },
          { area: 'Spirituality', text: 'Fear that overcomes calm, or the repression of what is felt.' },
          { area: 'Personal life', text: 'Impatience, self-criticism, or courage that runs out.' },
        ],
        message: 'Strength that lasts does not shout. Stay with what is difficult, and guide it with calm.',
      },
    },
    '/tarot/a_forca.png',
  ),
  major(
    9,
    {
      name: 'O Eremita',
      keywords: ['silêncio', 'busca', 'sabedoria'],
      support:
        'O Eremita representa a busca que se faz no silêncio: a sabedoria que chega quando a pessoa se retira para escutar a própria luz.',
      dossier: {
        keyword: 'Busca',
        element: 'Terra',
        archetype: 'O Sábio',
        theme: 'Silêncio, busca e sabedoria.',
        concept:
          'O Eremita representa a busca que se faz no silêncio: a sabedoria que chega quando a pessoa se retira para escutar a própria luz.',
        symbols: [
          { name: 'Lanterna', meaning: 'A luz que mostra o próximo passo' },
          { name: 'Cajado', meaning: 'Apoio no caminho' },
          { name: 'Capuz', meaning: 'O recolhimento' },
          { name: 'Trilha', meaning: 'A busca que continua' },
          { name: 'Montanhas', meaning: 'Distância do ruído' },
          { name: 'Lua crescente', meaning: 'A orientação do silêncio' },
          { name: 'Passo', meaning: 'Um trecho de cada vez' },
        ],
        upright: [
          { area: 'Amor', text: 'Espaço, escuta e um vínculo que amadurece com tempo.' },
          { area: 'Trabalho', text: 'Estudo, critério e uma pausa antes da decisão.' },
          { area: 'Espiritualidade', text: 'Recolhimento, oração interior e busca de sentido.' },
          { area: 'Vida pessoal', text: 'Solitude fértil, clareza e confiança no próprio passo.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Isolamento, distância que esfria ou recusa de se aproximar.' },
          { area: 'Trabalho', text: 'Atraso, excesso de análise ou fuga da decisão.' },
          { area: 'Espiritualidade', text: 'Solidão que fecha, ou busca sem direção.' },
          { area: 'Vida pessoal', text: 'Retraimento, solidão estéril ou medo de voltar ao caminho.' },
        ],
        message: 'A resposta que você procura pede silêncio. Acenda a sua luz e caminhe um passo de cada vez.',
      },
    },
    {
      name: 'The Hermit',
      keywords: ['silence', 'search', 'wisdom'],
      support:
        'The Hermit stands for the search made in silence: the wisdom that arrives when a person withdraws to listen to their own light.',
      dossier: {
        keyword: 'Search',
        element: 'Earth',
        archetype: 'The Sage',
        theme: 'Silence, search and wisdom.',
        concept:
          'The Hermit stands for the search made in silence: the wisdom that arrives when a person withdraws to listen to their own light.',
        symbols: [
          { name: 'Lantern', meaning: 'The light that shows the next step' },
          { name: 'Staff', meaning: 'Support on the path' },
          { name: 'Hood', meaning: 'Withdrawal' },
          { name: 'Trail', meaning: 'The search that continues' },
          { name: 'Mountains', meaning: 'Distance from the noise' },
          { name: 'Crescent moon', meaning: 'Guidance that comes from silence' },
          { name: 'Step', meaning: 'One stretch at a time' },
        ],
        upright: [
          { area: 'Love', text: 'Space, listening and a bond that ripens with time.' },
          { area: 'Work', text: 'Study, discernment and a pause before the decision.' },
          { area: 'Spirituality', text: 'Withdrawal, inner prayer and a search for meaning.' },
          { area: 'Personal life', text: 'Fruitful solitude, clarity and trust in one’s own step.' },
        ],
        reversed: [
          { area: 'Love', text: 'Isolation, a distance that cools, or a refusal to come closer.' },
          { area: 'Work', text: 'Delay, too much analysis, or flight from the decision.' },
          { area: 'Spirituality', text: 'A solitude that closes, or a search without direction.' },
          { area: 'Personal life', text: 'Withdrawal, barren loneliness, or fear of returning to the path.' },
        ],
        message: 'The answer you are looking for asks for silence. Light your own lamp and walk one step at a time.',
      },
    },
    '/tarot/o_eremita.png',
  ),
  major(
    10,
    {
      name: 'A Roda da Fortuna',
      keywords: ['ciclo', 'virada', 'tempo'],
      support:
        'A Roda da Fortuna representa o movimento do tempo: ciclos que sobem e descem, e a virada que chega sem pedir licença.',
      dossier: {
        keyword: 'Ciclo',
        element: 'Fogo',
        archetype: 'O Ciclo',
        theme: 'Ciclo, virada e tempo.',
        concept:
          'A Roda da Fortuna representa o movimento do tempo: ciclos que sobem e descem, e a virada que chega sem pedir licença.',
        symbols: [
          { name: 'Roda', meaning: 'O ciclo que gira' },
          { name: 'Centro luminoso', meaning: 'O ponto que permanece enquanto tudo vira' },
          { name: 'Raios', meaning: 'O que liga o centro à borda' },
          { name: 'Lado que sobe', meaning: 'O que chega' },
          { name: 'Lado que desce', meaning: 'O que passa' },
          { name: 'Caminho', meaning: 'A vida que continua no meio da virada' },
          { name: 'Lua crescente', meaning: 'O tempo, que também gira' },
        ],
        upright: [
          { area: 'Amor', text: 'Reencontro, mudança de fase e um vínculo que entra em outro tempo.' },
          { area: 'Trabalho', text: 'Oportunidade, mudança de rumo e um ciclo que se abre.' },
          { area: 'Espiritualidade', text: 'Confiança no movimento da vida e leitura dos próprios ciclos.' },
          { area: 'Vida pessoal', text: 'Virada, sorte que se move e aceitação de que a cena muda.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Repetição de um padrão, atraso ou instabilidade.' },
          { area: 'Trabalho', text: 'Revés, resistência à mudança ou um ciclo que se fecha sem plano.' },
          { area: 'Espiritualidade', text: 'Sensação de destino fechado, ou recusa de aprender com o giro.' },
          { area: 'Vida pessoal', text: 'Estagnação, azar sentido como permanente, ou dificuldade de soltar o que já passou.' },
        ],
        message: 'O que gira, passa. Fique no centro enquanto a cena muda, e reconheça o tempo da virada.',
      },
    },
    {
      name: 'Wheel of Fortune',
      keywords: ['cycle', 'turn', 'time'],
      support:
        'The Wheel of Fortune stands for the movement of time: cycles that rise and fall, and the turn that arrives without asking leave.',
      dossier: {
        keyword: 'Cycle',
        element: 'Fire',
        archetype: 'The Cycle',
        theme: 'Cycle, turn and time.',
        concept:
          'The Wheel of Fortune stands for the movement of time: cycles that rise and fall, and the turn that arrives without asking leave.',
        symbols: [
          { name: 'Wheel', meaning: 'The cycle that turns' },
          { name: 'Luminous center', meaning: 'The point that stays while everything turns' },
          { name: 'Spokes', meaning: 'What joins the center to the rim' },
          { name: 'Rising side', meaning: 'What arrives' },
          { name: 'Descending side', meaning: 'What passes' },
          { name: 'Path', meaning: 'Life that continues through the turn' },
          { name: 'Crescent moon', meaning: 'Time, which also turns' },
        ],
        upright: [
          { area: 'Love', text: 'A reunion, a change of phase and a bond that enters another time.' },
          { area: 'Work', text: 'An opportunity, a change of course and a cycle that opens.' },
          { area: 'Spirituality', text: 'Trust in life’s movement and a reading of one’s own cycles.' },
          { area: 'Personal life', text: 'A turn, luck that moves, and acceptance that the scene changes.' },
        ],
        reversed: [
          { area: 'Love', text: 'Repetition of a pattern, delay or instability.' },
          { area: 'Work', text: 'A setback, resistance to change, or a cycle that closes without a plan.' },
          { area: 'Spirituality', text: 'A sense of closed fate, or a refusal to learn from the turn.' },
          { area: 'Personal life', text: 'Stagnation, misfortune felt as if it will last, or difficulty letting go of what has already passed.' },
        ],
        message: 'What turns, passes. Stay at the center while the scene changes, and recognize the time of the turn.',
      },
    },
    '/tarot/a_roda_da_fortuna.png',
  ),
  major(
    11,
    {
      name: 'A Justiça',
      keywords: ['verdade', 'equilíbrio', 'consequência'],
      support:
        'A Justiça representa o equilíbrio que pesa os dois lados e a responsabilidade de aceitar a consequência do que foi escolhido.',
      dossier: {
        keyword: 'Equilíbrio',
        element: 'Ar',
        archetype: 'A Juíza',
        theme: 'Verdade, equilíbrio e consequência.',
        concept:
          'A Justiça representa o equilíbrio que pesa os dois lados e a responsabilidade de aceitar a consequência do que foi escolhido.',
        symbols: [
          { name: 'Balança', meaning: 'O peso dos dois lados' },
          { name: 'Espada', meaning: 'A clareza que corta o que está confuso' },
          { name: 'Coroa', meaning: 'A responsabilidade assumida' },
          { name: 'Colunas', meaning: 'O que sustenta uma decisão justa' },
          { name: 'Manto', meaning: 'O peso do ofício' },
          { name: 'Olhar firme', meaning: 'Ver sem desviar' },
          { name: 'Lua crescente', meaning: 'A luz que revela' },
        ],
        upright: [
          { area: 'Amor', text: 'Clareza, acordo honesto e um vínculo que pede verdade.' },
          { area: 'Trabalho', text: 'Decisão justa, contrato e consequência alinhada ao que foi feito.' },
          { area: 'Espiritualidade', text: 'Exame de consciência e coerência entre intenção e ato.' },
          { area: 'Vida pessoal', text: 'Responsabilidade, ajuste e a coragem de ver o que pesa.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Injustiça, meia verdade ou cobrança desproporcional.' },
          { area: 'Trabalho', text: 'Parcialidade, decisão adiada ou consequência negada.' },
          { area: 'Espiritualidade', text: 'Culpa que não corrige, ou recusa de olhar o próprio peso.' },
          { area: 'Vida pessoal', text: 'Desequilíbrio, autoengano ou dificuldade de assumir o que se fez.' },
        ],
        message: 'Coloque os dois lados na balança. A verdade pesa, e a consequência também faz parte do equilíbrio.',
      },
    },
    {
      name: 'Justice',
      keywords: ['truth', 'balance', 'consequence'],
      support:
        'Justice stands for the balance that weighs both sides, and the responsibility of accepting the consequence of what was chosen.',
      dossier: {
        keyword: 'Balance',
        element: 'Air',
        archetype: 'The Judge',
        theme: 'Truth, balance and consequence.',
        concept:
          'Justice stands for the balance that weighs both sides, and the responsibility of accepting the consequence of what was chosen.',
        symbols: [
          { name: 'Scales', meaning: 'The weight of both sides' },
          { name: 'Sword', meaning: 'The clarity that cuts through confusion' },
          { name: 'Crown', meaning: 'Responsibility that has been assumed' },
          { name: 'Columns', meaning: 'What holds a fair decision' },
          { name: 'Cloak', meaning: 'The weight of the office' },
          { name: 'Steady gaze', meaning: 'Seeing without turning away' },
          { name: 'Crescent moon', meaning: 'The light that reveals' },
        ],
        upright: [
          { area: 'Love', text: 'Clarity, an honest agreement and a bond that asks for truth.' },
          { area: 'Work', text: 'A fair decision, a contract and a consequence aligned with what was done.' },
          { area: 'Spirituality', text: 'An examination of conscience and coherence between intention and act.' },
          { area: 'Personal life', text: 'Responsibility, adjustment and the courage to see what weighs.' },
        ],
        reversed: [
          { area: 'Love', text: 'Unfairness, a half-truth, or a demand out of proportion.' },
          { area: 'Work', text: 'Partiality, a delayed decision, or a denied consequence.' },
          { area: 'Spirituality', text: 'Guilt that does not correct, or a refusal to look at one’s own weight.' },
          { area: 'Personal life', text: 'Imbalance, self-deception, or difficulty owning what one has done.' },
        ],
        message: 'Put both sides on the scale. Truth has weight, and consequence is part of the balance too.',
      },
    },
    '/tarot/a_justica.png',
  ),
  major(
    12,
    {
      name: 'O Enforcado',
      keywords: ['pausa', 'olhar', 'entrega'],
      support:
        'O Enforcado representa a pausa que muda o ponto de vista. Não é punição: é a entrega de ficar suspenso até o olhar se inverter.',
      dossier: {
        keyword: 'Pausa',
        element: 'Água',
        archetype: 'O Contemplativo',
        theme: 'Pausa, novo olhar e entrega.',
        concept:
          'O Enforcado representa a pausa que muda o ponto de vista. Não é punição: é a entrega de ficar suspenso até o olhar se inverter.',
        symbols: [
          { name: 'Árvore', meaning: 'O que sustenta a pausa' },
          { name: 'Pé suspenso', meaning: 'A espera escolhida' },
          { name: 'Perna dobrada', meaning: 'O outro ângulo ainda aberto' },
          { name: 'Auréola', meaning: 'A luz de um novo olhar' },
          { name: 'Olhar sereno', meaning: 'Ver o mundo de outro lado' },
          { name: 'Manto', meaning: 'O que se deixa pender' },
          { name: 'Lua crescente', meaning: 'O tempo da espera' },
        ],
        upright: [
          { area: 'Amor', text: 'Espera, escuta e um vínculo que pede outro ângulo.' },
          { area: 'Trabalho', text: 'Pausa fértil, revisão e uma decisão que ainda não cabe.' },
          { area: 'Espiritualidade', text: 'Entrega, contemplação e a inversão do olhar.' },
          { area: 'Vida pessoal', text: 'Paciência, rendição voluntária e clareza que chega no silêncio.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Estagnação, espera que vira recusa ou martírio.' },
          { area: 'Trabalho', text: 'Atraso sem propósito, ou resistência a mudar de ângulo.' },
          { area: 'Espiritualidade', text: 'Sacrifício vazio, ou pausa que não ensina.' },
          { area: 'Vida pessoal', text: 'Teimosia, vitimização ou dificuldade de soltar o controle.' },
        ],
        message: 'Pare. O próximo passo pede outro olhar. Entregue a pressa e deixe a cena se inverter.',
      },
    },
    {
      name: 'The Hanged Man',
      keywords: ['pause', 'gaze', 'surrender'],
      support:
        'The Hanged Man stands for the pause that changes the viewpoint. It is not a punishment: it is the surrender of staying suspended until the gaze turns over.',
      dossier: {
        keyword: 'Pause',
        element: 'Water',
        archetype: 'The Contemplative',
        theme: 'Pause, a new gaze and surrender.',
        concept:
          'The Hanged Man stands for the pause that changes the viewpoint. It is not a punishment: it is the surrender of staying suspended until the gaze turns over.',
        symbols: [
          { name: 'Tree', meaning: 'What holds the pause' },
          { name: 'Suspended foot', meaning: 'The chosen wait' },
          { name: 'Bent leg', meaning: 'The other angle still open' },
          { name: 'Halo', meaning: 'The light of a new gaze' },
          { name: 'Serene gaze', meaning: 'Seeing the world from the other side' },
          { name: 'Cloak', meaning: 'What is allowed to hang' },
          { name: 'Crescent moon', meaning: 'The time of waiting' },
        ],
        upright: [
          { area: 'Love', text: 'Waiting, listening and a bond that asks for another angle.' },
          { area: 'Work', text: 'A fruitful pause, a review and a decision that is not ready yet.' },
          { area: 'Spirituality', text: 'Surrender, contemplation and the turning of the gaze.' },
          { area: 'Personal life', text: 'Patience, voluntary yielding and clarity that arrives in silence.' },
        ],
        reversed: [
          { area: 'Love', text: 'Stagnation, a wait that becomes refusal, or martyrdom.' },
          { area: 'Work', text: 'Delay without purpose, or resistance to changing the angle.' },
          { area: 'Spirituality', text: 'An empty sacrifice, or a pause that teaches nothing.' },
          { area: 'Personal life', text: 'Stubbornness, self-pity, or difficulty letting go of control.' },
        ],
        message: 'Stop. The next step asks for another way of seeing. Give up the hurry and let the scene turn over.',
      },
    },
    '/tarot/o_enforcado.png',
  ),
  major(
    13,
    {
      name: 'A Morte',
      keywords: ['encerramento', 'passagem', 'renovo'],
      support:
        'A Morte representa o que termina para que outra forma exista. Não anuncia uma morte literal: marca uma passagem, um encerramento e o renovo que vem depois.',
      dossier: {
        keyword: 'Passagem',
        element: 'Água',
        archetype: 'O Limiar',
        theme: 'Encerramento, passagem e renovo.',
        concept:
          'A Morte representa o que termina para que outra forma exista. Não anuncia uma morte literal: marca uma passagem, um encerramento e o renovo que vem depois.',
        symbols: [
          { name: 'Portal', meaning: 'A passagem entre o que acaba e o que começa' },
          { name: 'Rosa branca', meaning: 'O que permanece limpo depois do fim' },
          { name: 'Coroa caída', meaning: 'Um papel que se encerra' },
          { name: 'Sol nascente', meaning: 'A forma nova que já aponta' },
          { name: 'Capuz', meaning: 'O encerramento visto com recolhimento' },
          { name: 'Caminho', meaning: 'A vida que segue depois do limiar' },
          { name: 'Lua crescente', meaning: 'O ciclo que inclui o fim' },
        ],
        upright: [
          { area: 'Amor', text: 'Fim de uma fase, transformação de um vínculo ou despedida necessária.' },
          { area: 'Trabalho', text: 'Encerramento de um ciclo, mudança de forma e espaço para o novo.' },
          { area: 'Espiritualidade', text: 'Desapego, fim simbólico de um hábito e renascimento interior.' },
          { area: 'Vida pessoal', text: 'Deixar ir, aceitar o fim e abrir caminho para outra forma.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Apego ao que já acabou, ou recusa de uma despedida.' },
          { area: 'Trabalho', text: 'Estagnação, medo de encerrar ou mudança adiada.' },
          { area: 'Espiritualidade', text: 'Resistência ao desapego, ou luto que não se move.' },
          { area: 'Vida pessoal', text: 'Apego, repetição do que já terminou ou medo do recomeço.' },
        ],
        message: 'Algo chegou ao fim. Deixe a coroa no chão e atravesse o portal: outra forma já espera do outro lado.',
      },
    },
    {
      name: 'Death',
      keywords: ['ending', 'passage', 'renewal'],
      support:
        'Death stands for what ends so another form can exist. It does not announce a literal death: it marks a passage, an ending and the renewal that follows.',
      dossier: {
        keyword: 'Passage',
        element: 'Water',
        archetype: 'The Threshold',
        theme: 'Ending, passage and renewal.',
        concept:
          'Death stands for what ends so another form can exist. It does not announce a literal death: it marks a passage, an ending and the renewal that follows.',
        symbols: [
          { name: 'Gateway', meaning: 'The passage between what ends and what begins' },
          { name: 'White rose', meaning: 'What stays clean after the ending' },
          { name: 'Fallen crown', meaning: 'A role that closes' },
          { name: 'Rising sun', meaning: 'The new form already pointing ahead' },
          { name: 'Hood', meaning: 'An ending met with quiet' },
          { name: 'Path', meaning: 'Life that continues past the threshold' },
          { name: 'Crescent moon', meaning: 'The cycle that includes the end' },
        ],
        upright: [
          { area: 'Love', text: 'The end of a phase, the transformation of a bond, or a necessary farewell.' },
          { area: 'Work', text: 'The close of a cycle, a change of form and room for what is new.' },
          { area: 'Spirituality', text: 'Letting go, the symbolic end of a habit and an inner rebirth.' },
          { area: 'Personal life', text: 'Letting go, accepting an ending and opening the way for another form.' },
        ],
        reversed: [
          { area: 'Love', text: 'Clinging to what has already ended, or refusing a farewell.' },
          { area: 'Work', text: 'Stagnation, fear of closing, or a delayed change.' },
          { area: 'Spirituality', text: 'Resistance to letting go, or a grief that does not move.' },
          { area: 'Personal life', text: 'Attachment, repetition of what has already ended, or fear of beginning again.' },
        ],
        message: 'Something has reached its end. Leave the crown on the ground and cross the gateway: another form is already waiting on the other side.',
      },
    },
    '/tarot/a_morte.png',
  ),
  major(
    14,
    {
      name: 'A Temperança',
      keywords: ['medida', 'mistura', 'paciência'],
      support:
        'A Temperança representa a arte de dosar e misturar sem forçar o tempo: a paciência que une o que parecia separado.',
      dossier: {
        keyword: 'Medida',
        element: 'Água',
        archetype: 'A Mediadora',
        theme: 'Medida, mistura e paciência.',
        concept:
          'A Temperança representa a arte de dosar e misturar sem forçar o tempo: a paciência que une o que parecia separado.',
        symbols: [
          { name: 'Dois cálices', meaning: 'O que se combina com medida' },
          { name: 'Água em arco', meaning: 'A mistura que pede tempo' },
          { name: 'Pé na água', meaning: 'Contato com o que flui' },
          { name: 'Pé na pedra', meaning: 'O chão que segura' },
          { name: 'Coroa', meaning: 'A consciência que dosa' },
          { name: 'Lírio', meaning: 'Pureza do processo' },
          { name: 'Sol e lua', meaning: 'Dois tempos no mesmo céu' },
        ],
        upright: [
          { area: 'Amor', text: 'Equilíbrio, combinação de ritmos e paciência com o outro.' },
          { area: 'Trabalho', text: 'Dosagem, cooperação e um processo que não se força.' },
          { area: 'Espiritualidade', text: 'Integração do que estava separado e confiança no tempo.' },
          { area: 'Vida pessoal', text: 'Moderação, cura lenta e mistura sábia dos próprios lados.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Excesso, impaciência ou ritmos que não se encontram.' },
          { area: 'Trabalho', text: 'Pressa, mistura mal dosada ou falta de medida.' },
          { area: 'Espiritualidade', text: 'Desequilíbrio interior ou pressa de um resultado.' },
          { area: 'Vida pessoal', text: 'Exagero, conflito interno ou dificuldade de esperar.' },
        ],
        message: 'Não force o ponto. Misture com medida e deixe o tempo terminar a obra.',
      },
    },
    {
      name: 'Temperance',
      keywords: ['measure', 'mixing', 'patience'],
      support:
        'Temperance stands for the art of measuring and mixing without forcing time: the patience that joins what seemed separate.',
      dossier: {
        keyword: 'Measure',
        element: 'Water',
        archetype: 'The Mediator',
        theme: 'Measure, mixing and patience.',
        concept:
          'Temperance stands for the art of measuring and mixing without forcing time: the patience that joins what seemed separate.',
        symbols: [
          { name: 'Two cups', meaning: 'What is combined with measure' },
          { name: 'Arc of water', meaning: 'The mixing that asks for time' },
          { name: 'Foot in the water', meaning: 'Contact with what flows' },
          { name: 'Foot on the stone', meaning: 'The ground that holds' },
          { name: 'Crown', meaning: 'The awareness that measures' },
          { name: 'Lily', meaning: 'Purity of the process' },
          { name: 'Sun and moon', meaning: 'Two times in the same sky' },
        ],
        upright: [
          { area: 'Love', text: 'Balance, a blending of rhythms and patience with the other.' },
          { area: 'Work', text: 'Measure, cooperation and a process that is not forced.' },
          { area: 'Spirituality', text: 'Integration of what was separate and trust in time.' },
          { area: 'Personal life', text: 'Moderation, slow healing and a wise mixing of one’s own sides.' },
        ],
        reversed: [
          { area: 'Love', text: 'Excess, impatience, or rhythms that do not meet.' },
          { area: 'Work', text: 'Haste, a poorly measured mix, or a lack of measure.' },
          { area: 'Spirituality', text: 'Inner imbalance, or haste for a result.' },
          { area: 'Personal life', text: 'Excess, inner conflict, or difficulty waiting.' },
        ],
        message: 'Do not force the point. Mix with measure, and let time finish the work.',
      },
    },
    '/tarot/a_temperanca.png',
  ),
  major(
    15,
    {
      name: 'O Diabo',
      keywords: ['vínculo', 'apego', 'sombra'],
      support:
        'O Diabo representa um laço que aperta: hábito, medo ou acordo que já não serve, e que ainda está nas próprias mãos.',
      dossier: {
        keyword: 'Apego',
        element: 'Terra',
        archetype: 'A Sombra',
        theme: 'Vínculo, apego e sombra.',
        concept:
          'O Diabo representa um laço que aperta: hábito, medo ou acordo que já não serve, e que ainda está nas próprias mãos.',
        symbols: [
          { name: 'Correntes nas mãos', meaning: 'O laço que ainda se segura' },
          { name: 'Tocha', meaning: 'A luz que mostra o apego sem dissolvê-lo' },
          { name: 'Figura de chifres', meaning: 'A sombra sentada no centro' },
          { name: 'Pedestal', meaning: 'O hábito elevado a trono' },
          { name: 'Duas figuras', meaning: 'O vínculo entre dois' },
          { name: 'Colunas', meaning: 'O cenário que parece fechado' },
          { name: 'Lua', meaning: 'A noite em que o apego se vê melhor' },
        ],
        upright: [
          { area: 'Amor', text: 'Apego, ciúme ou um vínculo que aperta e ainda é escolhido.' },
          { area: 'Trabalho', text: 'Hábito, contrato que já não serve ou ambição que prende.' },
          { area: 'Espiritualidade', text: 'Sombra reconhecida e o medo que se senta no centro.' },
          { area: 'Vida pessoal', text: 'Dependência, repetição e a chance de soltar o que se segura.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Um laço que se afrouxa, ou a recusa de ver o apego.' },
          { area: 'Trabalho', text: 'Saída de um contrato ruim, ou negação do hábito.' },
          { area: 'Espiritualidade', text: 'A sombra exposta, ou a fuga de olhar para ela.' },
          { area: 'Vida pessoal', text: 'Libertação em curso, ou vergonha que ainda prende.' },
        ],
        message: 'O laço está nas suas mãos. Olhe o que você ainda segura e decida se esse vínculo ainda serve.',
      },
    },
    {
      name: 'The Devil',
      keywords: ['bond', 'attachment', 'shadow'],
      support:
        'The Devil stands for a bond that tightens: a habit, a fear or an agreement that no longer serves, and that is still in one’s own hands.',
      dossier: {
        keyword: 'Attachment',
        element: 'Earth',
        archetype: 'The Shadow',
        theme: 'Bond, attachment and shadow.',
        concept:
          'The Devil stands for a bond that tightens: a habit, a fear or an agreement that no longer serves, and that is still in one’s own hands.',
        symbols: [
          { name: 'Chains in the hands', meaning: 'The bond that is still held' },
          { name: 'Torch', meaning: 'The light that shows the attachment without dissolving it' },
          { name: 'Horned figure', meaning: 'The shadow seated at the center' },
          { name: 'Pedestal', meaning: 'A habit raised to a throne' },
          { name: 'Two figures', meaning: 'The bond between two' },
          { name: 'Columns', meaning: 'A setting that seems closed' },
          { name: 'Moon', meaning: 'The night in which attachment is easier to see' },
        ],
        upright: [
          { area: 'Love', text: 'Attachment, jealousy, or a bond that tightens and is still chosen.' },
          { area: 'Work', text: 'A habit, a contract that no longer serves, or an ambition that binds.' },
          { area: 'Spirituality', text: 'A recognized shadow and the fear seated at the center.' },
          { area: 'Personal life', text: 'Dependence, repetition and the chance to release what is held.' },
        ],
        reversed: [
          { area: 'Love', text: 'A bond that loosens, or a refusal to see the attachment.' },
          { area: 'Work', text: 'Leaving a bad contract, or denying the habit.' },
          { area: 'Spirituality', text: 'The shadow brought into the open, or flight from looking at it.' },
          { area: 'Personal life', text: 'A release underway, or a shame that still binds.' },
        ],
        message: 'The bond is in your hands. Look at what you still hold, and decide whether that tie still serves.',
      },
    },
    '/tarot/o_diabo.png',
  ),
  major(
    16,
    {
      name: 'A Torre',
      keywords: ['ruptura', 'queda', 'verdade'],
      support:
        'A Torre marca o que não se sustenta. Não pede que se force uma ruína: mostra a ruptura quando a estrutura falsa já não aguenta.',
      dossier: {
        keyword: 'Ruptura',
        element: 'Fogo',
        archetype: 'A Queda',
        theme: 'Ruptura, queda e verdade.',
        concept:
          'A Torre marca o que não se sustenta. Não pede que se force uma ruína: mostra a ruptura quando a estrutura falsa já não aguenta.',
        symbols: [
          { name: 'Raio', meaning: 'A verdade que rompe o que era falso' },
          { name: 'Torre rachada', meaning: 'A estrutura que não se sustenta' },
          { name: 'Coroa caindo', meaning: 'Um poder que se solta' },
          { name: 'Pedras', meaning: 'O que desmorona' },
          { name: 'Duas figuras', meaning: 'Quem sai do que caiu' },
          { name: 'Caminho', meaning: 'O chão que resta' },
          { name: 'Lua', meaning: 'A noite em que a ruptura se vê' },
        ],
        upright: [
          { area: 'Amor', text: 'Verdade súbita, fim de uma ilusão ou abalo que libera.' },
          { area: 'Trabalho', text: 'Ruptura de uma estrutura falsa e queda do que era aparência.' },
          { area: 'Espiritualidade', text: 'Despertar brusco e a verdade que não cabe mais no antigo.' },
          { area: 'Vida pessoal', text: 'Abalo, liberação e o chão que sobra depois da queda.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Medo da verdade, crise adiada ou ruína forçada.' },
          { area: 'Trabalho', text: 'Resistência ao que já rachou, ou colapso provocado.' },
          { area: 'Espiritualidade', text: 'Recusa do despertar, ou drama que aumenta a queda.' },
          { area: 'Vida pessoal', text: 'Negação do abalo, ou tentativa de segurar o que já caiu.' },
        ],
        message: 'O que era falso não se segura. Deixe cair o que rachou e saia pelo chão que restou.',
      },
    },
    {
      name: 'The Tower',
      keywords: ['rupture', 'fall', 'truth'],
      support:
        'The Tower marks what does not hold. It does not call for forcing a collapse: it shows the rupture when a false structure can no longer stand.',
      dossier: {
        keyword: 'Rupture',
        element: 'Fire',
        archetype: 'The Fall',
        theme: 'Rupture, fall and truth.',
        concept:
          'The Tower marks what does not hold. It does not call for forcing a collapse: it shows the rupture when a false structure can no longer stand.',
        symbols: [
          { name: 'Lightning', meaning: 'The truth that breaks what was false' },
          { name: 'Cracked tower', meaning: 'The structure that does not hold' },
          { name: 'Falling crown', meaning: 'A power that comes loose' },
          { name: 'Stones', meaning: 'What crumbles' },
          { name: 'Two figures', meaning: 'Those who leave what has fallen' },
          { name: 'Path', meaning: 'The ground that remains' },
          { name: 'Moon', meaning: 'The night in which the rupture is seen' },
        ],
        upright: [
          { area: 'Love', text: 'A sudden truth, the end of an illusion, or a shock that frees.' },
          { area: 'Work', text: 'The rupture of a false structure and the fall of what was appearance.' },
          { area: 'Spirituality', text: 'A sharp awakening and a truth that no longer fits the old form.' },
          { area: 'Personal life', text: 'A shock, a release and the ground left after the fall.' },
        ],
        reversed: [
          { area: 'Love', text: 'Fear of the truth, a delayed crisis, or a forced ruin.' },
          { area: 'Work', text: 'Resistance to what has already cracked, or a provoked collapse.' },
          { area: 'Spirituality', text: 'Refusal of the awakening, or drama that enlarges the fall.' },
          { area: 'Personal life', text: 'Denial of the shock, or an attempt to hold what has already fallen.' },
        ],
        message: 'What was false does not hold. Let what cracked fall, and leave by the ground that remains.',
      },
    },
    '/tarot/a_torre.png',
  ),
  major(
    17,
    {
      name: 'A Estrela',
      keywords: ['orientação', 'cuidado', 'horizonte'],
      support:
        'A Estrela representa, depois de uma quebra, um fio de orientação e de cuidado. A água volta à terra e o horizonte continua aberto.',
      dossier: {
        keyword: 'Orientação',
        element: 'Ar',
        archetype: 'A Guia',
        theme: 'Orientação, cuidado e horizonte.',
        concept:
          'A Estrela representa, depois de uma quebra, um fio de orientação e de cuidado. A água volta à terra e o horizonte continua aberto.',
        symbols: [
          { name: 'Grande estrela', meaning: 'A orientação depois da ruptura' },
          { name: 'Jarro', meaning: 'O cuidado que se derrama' },
          { name: 'Água no lago', meaning: 'O que se devolve à fonte' },
          { name: 'Água nas flores', meaning: 'O que se oferece à vida ao redor' },
          { name: 'Flores', meaning: 'O reparo que floresce' },
          { name: 'Coroa de flores', meaning: 'A delicadeza do recomeço' },
          { name: 'Horizonte', meaning: 'O caminho que continua aberto' },
        ],
        upright: [
          { area: 'Amor', text: 'Esperança, cuidado renovado e um vínculo que se repara.' },
          { area: 'Trabalho', text: 'Orientação depois da crise e um horizonte que volta a aparecer.' },
          { area: 'Espiritualidade', text: 'Fé quieta, cura e confiança num fio de luz.' },
          { area: 'Vida pessoal', text: 'Alívio, cuidado consigo e recomeço sem pressa.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Desânimo, cuidado que seca ou esperança adiada.' },
          { area: 'Trabalho', text: 'Falta de norte, ou reparo que ainda não começa.' },
          { area: 'Espiritualidade', text: 'Fé abalada ou dificuldade de receber cuidado.' },
          { area: 'Vida pessoal', text: 'Cansaço, desesperança ou negligência do que restou.' },
        ],
        message: 'A ruptura já passou. Cuide do que restou e siga a estrela que ainda aponta o horizonte.',
      },
    },
    {
      name: 'The Star',
      keywords: ['orientation', 'care', 'horizon'],
      support:
        'The Star stands, after a break, for a thread of orientation and care. The water returns to the earth, and the horizon stays open.',
      dossier: {
        keyword: 'Orientation',
        element: 'Air',
        archetype: 'The Guide',
        theme: 'Orientation, care and horizon.',
        concept:
          'The Star stands, after a break, for a thread of orientation and care. The water returns to the earth, and the horizon stays open.',
        symbols: [
          { name: 'Great star', meaning: 'Orientation after the rupture' },
          { name: 'Pitcher', meaning: 'The care that is poured out' },
          { name: 'Water in the pool', meaning: 'What is returned to the source' },
          { name: 'Water on the flowers', meaning: 'What is offered to the life around' },
          { name: 'Flowers', meaning: 'The repair that blooms' },
          { name: 'Flower crown', meaning: 'The gentleness of beginning again' },
          { name: 'Horizon', meaning: 'The way that stays open' },
        ],
        upright: [
          { area: 'Love', text: 'Hope, renewed care and a bond that is repaired.' },
          { area: 'Work', text: 'Orientation after the crisis and a horizon that appears again.' },
          { area: 'Spirituality', text: 'Quiet faith, healing and trust in a thread of light.' },
          { area: 'Personal life', text: 'Relief, care for oneself and a beginning without hurry.' },
        ],
        reversed: [
          { area: 'Love', text: 'Discouragement, care that dries up, or delayed hope.' },
          { area: 'Work', text: 'A lack of direction, or a repair that has not yet begun.' },
          { area: 'Spirituality', text: 'Shaken faith, or difficulty receiving care.' },
          { area: 'Personal life', text: 'Weariness, hopelessness, or neglect of what remains.' },
        ],
        message: 'The rupture has passed. Care for what remains, and follow the star that still points to the horizon.',
      },
    },
    '/tarot/a_estrela.png',
  ),
  major(
    18,
    {
      name: 'A Lua',
      keywords: ['névoa', 'medo', 'incerteza'],
      support:
        'A Lua representa o que está mal iluminado: sonho, medo ou informação incompleta. O caminho existe, mas a névoa ainda esconde o fim dele.',
      dossier: {
        keyword: 'Névoa',
        element: 'Água',
        archetype: 'A Névoa',
        theme: 'Névoa, medo e incerteza.',
        concept:
          'A Lua representa o que está mal iluminado: sonho, medo ou informação incompleta. O caminho existe, mas a névoa ainda esconde o fim dele.',
        symbols: [
          { name: 'Lua grande', meaning: 'A luz que não é plena' },
          { name: 'Névoa', meaning: 'O que ainda não se vê por inteiro' },
          { name: 'Caminho', meaning: 'A rota que continua mesmo na incerteza' },
          { name: 'Duas colunas', meaning: 'Os limites entre os quais se caminha' },
          { name: 'Lobo', meaning: 'O instinto e o medo antigo' },
          { name: 'Cão', meaning: 'O conhecido que também olha para a noite' },
          { name: 'Água ao fundo', meaning: 'O que a névoa ainda cobre' },
        ],
        upright: [
          { area: 'Amor', text: 'Intuição, sonho e um vínculo que ainda não está claro.' },
          { area: 'Trabalho', text: 'Informação incompleta, rumor ou decisão que pede mais luz.' },
          { area: 'Espiritualidade', text: 'Mundo onírico, medo nomeado e escuta do que não é nítido.' },
          { area: 'Vida pessoal', text: 'Incerteza, imaginação e o cuidado de não tratar névoa como fato.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Confusão, projeção ou medo que inventa o que não está.' },
          { area: 'Trabalho', text: 'Boato, engano ou recusa de esperar a clareza.' },
          { area: 'Espiritualidade', text: 'Ilusão tomada por visão, ou medo que paralisa.' },
          { area: 'Vida pessoal', text: 'Ansiedade, autoengano ou névoa que se recusa a dissipar.' },
        ],
        message: 'O caminho está aí, mas o fim dele ainda está coberto. Caminhe devagar e não transforme o medo em certeza.',
      },
    },
    {
      name: 'The Moon',
      keywords: ['mist', 'fear', 'uncertainty'],
      support:
        'The Moon stands for what is poorly lit: a dream, a fear or incomplete information. The path is there, but the mist still hides its end.',
      dossier: {
        keyword: 'Mist',
        element: 'Water',
        archetype: 'The Mist',
        theme: 'Mist, fear and uncertainty.',
        concept:
          'The Moon stands for what is poorly lit: a dream, a fear or incomplete information. The path is there, but the mist still hides its end.',
        symbols: [
          { name: 'Great moon', meaning: 'A light that is not full' },
          { name: 'Mist', meaning: 'What cannot yet be seen whole' },
          { name: 'Path', meaning: 'The way that continues even in uncertainty' },
          { name: 'Two columns', meaning: 'The limits between which one walks' },
          { name: 'Wolf', meaning: 'Instinct and an old fear' },
          { name: 'Dog', meaning: 'The familiar, also looking into the night' },
          { name: 'Water beyond', meaning: 'What the mist still covers' },
        ],
        upright: [
          { area: 'Love', text: 'Intuition, dream and a bond that is not yet clear.' },
          { area: 'Work', text: 'Incomplete information, rumor, or a decision that needs more light.' },
          { area: 'Spirituality', text: 'The dream world, a named fear and listening to what is not sharp.' },
          { area: 'Personal life', text: 'Uncertainty, imagination and care not to treat mist as fact.' },
        ],
        reversed: [
          { area: 'Love', text: 'Confusion, projection, or a fear that invents what is not there.' },
          { area: 'Work', text: 'Rumor, deception, or a refusal to wait for clarity.' },
          { area: 'Spirituality', text: 'Illusion taken for vision, or a fear that paralyzes.' },
          { area: 'Personal life', text: 'Anxiety, self-deception, or a mist one refuses to let lift.' },
        ],
        message: 'The path is there, but its end is still covered. Walk slowly, and do not turn fear into certainty.',
      },
    },
    '/tarot/a_lua.png',
  ),
  major(
    19,
    {
      name: 'O Sol',
      keywords: ['clareza', 'vitalidade', 'evidência'],
      support:
        'O Sol representa o que já pode ser visto com nitidez: clareza, vitalidade e uma evidência que não pede drama.',
      dossier: {
        keyword: 'Clareza',
        element: 'Fogo',
        archetype: 'A Clareza',
        theme: 'Clareza, vitalidade e evidência.',
        concept:
          'O Sol representa o que já pode ser visto com nitidez: clareza, vitalidade e uma evidência que não pede drama.',
        symbols: [
          { name: 'Sol radiante', meaning: 'A luz que torna tudo visível' },
          { name: 'Braços abertos', meaning: 'Recepção do que está claro' },
          { name: 'Girassóis', meaning: 'Vitalidade e o que cresce à luz' },
          { name: 'Caminho', meaning: 'A rota que se vê sem névoa' },
          { name: 'Manto aberto', meaning: 'O que não precisa mais se esconder' },
          { name: 'Céu limpo', meaning: 'Evidência sem drama' },
          { name: 'Jardim', meaning: 'A vida que responde à clareza' },
        ],
        upright: [
          { area: 'Amor', text: 'Alegria, verdade à vista e um vínculo que se mostra.' },
          { area: 'Trabalho', text: 'Sucesso visível, reconhecimento e um caminho claro.' },
          { area: 'Espiritualidade', text: 'Luz interior, simplicidade e o que já pode ser afirmado.' },
          { area: 'Vida pessoal', text: 'Vitalidade, confiança e evidência do próprio valor.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Alegria adiada, vaidade ou uma verdade que ainda se evita.' },
          { area: 'Trabalho', text: 'Reconhecimento tardio, ou clareza ofuscada pelo excesso.' },
          { area: 'Espiritualidade', text: 'Luz que cega, ou dificuldade de receber o que é simples.' },
          { area: 'Vida pessoal', text: 'Cansaço, baixa vitalidade ou dúvida diante do que já está à vista.' },
        ],
        message: 'Já há luz bastante. Olhe o que está na sua frente e caminhe pelo que se vê.',
      },
    },
    {
      name: 'The Sun',
      keywords: ['clarity', 'vitality', 'evidence'],
      support:
        'The Sun stands for what can already be seen clearly: clarity, vitality and evidence that asks for no drama.',
      dossier: {
        keyword: 'Clarity',
        element: 'Fire',
        archetype: 'The Clarity',
        theme: 'Clarity, vitality and evidence.',
        concept:
          'The Sun stands for what can already be seen clearly: clarity, vitality and evidence that asks for no drama.',
        symbols: [
          { name: 'Radiant sun', meaning: 'The light that makes everything visible' },
          { name: 'Open arms', meaning: 'Receiving what is clear' },
          { name: 'Sunflowers', meaning: 'Vitality and what grows in the light' },
          { name: 'Path', meaning: 'The way seen without mist' },
          { name: 'Open cloak', meaning: 'What no longer needs to hide' },
          { name: 'Clear sky', meaning: 'Evidence without drama' },
          { name: 'Garden', meaning: 'The life that answers clarity' },
        ],
        upright: [
          { area: 'Love', text: 'Joy, a truth in plain sight and a bond that shows itself.' },
          { area: 'Work', text: 'Visible success, recognition and a clear path.' },
          { area: 'Spirituality', text: 'Inner light, simplicity and what can already be affirmed.' },
          { area: 'Personal life', text: 'Vitality, confidence and evidence of one’s own worth.' },
        ],
        reversed: [
          { area: 'Love', text: 'Delayed joy, vanity, or a truth that is still avoided.' },
          { area: 'Work', text: 'Late recognition, or clarity dazzled by excess.' },
          { area: 'Spirituality', text: 'A light that blinds, or difficulty receiving what is simple.' },
          { area: 'Personal life', text: 'Weariness, low vitality, or doubt in front of what is already in view.' },
        ],
        message: 'There is already enough light. Look at what is in front of you, and walk by what can be seen.',
      },
    },
    '/tarot/o_sol.png',
  ),
  major(
    20,
    {
      name: 'O Julgamento',
      keywords: ['chamado', 'revisão', 'resposta'],
      support:
        'O Julgamento convida a rever uma história e a responder ao chamado do que ainda merece uma decisão.',
      dossier: {
        keyword: 'Chamado',
        element: 'Fogo',
        archetype: 'O Chamado',
        theme: 'Chamado, revisão e resposta.',
        concept:
          'O Julgamento convida a rever uma história e a responder ao chamado do que ainda merece uma decisão.',
        symbols: [
          { name: 'Trombeta', meaning: 'O chamado que não se ignora' },
          { name: 'Asas', meaning: 'A visão que vem de cima da cena' },
          { name: 'Mãos abertas', meaning: 'A disposição de responder' },
          { name: 'Figuras que olham', meaning: 'Quem revisa a própria história' },
          { name: 'Sol nascente', meaning: 'Um novo dia depois da revisão' },
          { name: 'Montanhas', meaning: 'O que foi atravessado' },
          { name: 'Vale', meaning: 'A vida que escuta o chamado' },
        ],
        upright: [
          { area: 'Amor', text: 'Reconciliação, chamado mútuo e uma verdade que pede resposta.' },
          { area: 'Trabalho', text: 'Revisão de um caminho, vocação e uma decisão que amadureceu.' },
          { area: 'Espiritualidade', text: 'Despertar, perdão e o chamado interior.' },
          { area: 'Vida pessoal', text: 'Avaliação honesta e a coragem de responder.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Chamado ignorado, culpa que não perdoa ou revisão adiada.' },
          { area: 'Trabalho', text: 'Vocação negada, ou medo de responder ao que já se sabe.' },
          { area: 'Espiritualidade', text: 'Surdez interior ou julgamento que só acusa.' },
          { area: 'Vida pessoal', text: 'Autocrítica paralisante, ou recusa de rever a história.' },
        ],
        message: 'O chamado já soou. Revise o que viveu e responda ao que ainda merece uma decisão.',
      },
    },
    {
      name: 'Judgement',
      keywords: ['call', 'review', 'answer'],
      support:
        'Judgement invites a review of a story, and an answer to the call of what still deserves a decision.',
      dossier: {
        keyword: 'Call',
        element: 'Fire',
        archetype: 'The Call',
        theme: 'Call, review and answer.',
        concept:
          'Judgement invites a review of a story, and an answer to the call of what still deserves a decision.',
        symbols: [
          { name: 'Trumpet', meaning: 'The call that is not ignored' },
          { name: 'Wings', meaning: 'A view from above the scene' },
          { name: 'Open hands', meaning: 'The readiness to answer' },
          { name: 'Figures looking up', meaning: 'Those who review their own story' },
          { name: 'Rising sun', meaning: 'A new day after the review' },
          { name: 'Mountains', meaning: 'What has been crossed' },
          { name: 'Valley', meaning: 'The life that hears the call' },
        ],
        upright: [
          { area: 'Love', text: 'Reconciliation, a mutual call and a truth that asks for an answer.' },
          { area: 'Work', text: 'A review of a path, a vocation and a decision that has ripened.' },
          { area: 'Spirituality', text: 'Awakening, forgiveness and the inner call.' },
          { area: 'Personal life', text: 'An honest evaluation and the courage to answer.' },
        ],
        reversed: [
          { area: 'Love', text: 'An ignored call, a guilt that does not forgive, or a delayed review.' },
          { area: 'Work', text: 'A denied vocation, or fear of answering what is already known.' },
          { area: 'Spirituality', text: 'Inner deafness, or a judgement that only accuses.' },
          { area: 'Personal life', text: 'Paralyzing self-criticism, or a refusal to review the story.' },
        ],
        message: 'The call has already sounded. Review what you have lived, and answer what still deserves a decision.',
      },
    },
    '/tarot/o_julgamento.png',
  ),
  major(
    21,
    {
      name: 'O Mundo',
      keywords: ['ciclo', 'integração', 'feito'],
      support:
        'O Mundo marca um ciclo que fecha e o que já pode ser reconhecido como feito. A dança acontece dentro do que foi integrado.',
      dossier: {
        keyword: 'Integração',
        element: 'Terra',
        archetype: 'A Dança',
        theme: 'Ciclo, integração e feito.',
        concept:
          'O Mundo marca um ciclo que fecha e o que já pode ser reconhecido como feito. A dança acontece dentro do que foi integrado.',
        symbols: [
          { name: 'Guirlanda', meaning: 'O ciclo que se fecha' },
          { name: 'Dança', meaning: 'A vida que se move dentro do feito' },
          { name: 'Dois ramos', meaning: 'O que se carrega de um ciclo a outro' },
          { name: 'Lírios', meaning: 'A conclusão que floresce' },
          { name: 'Lua', meaning: 'O céu que testemunha o fim do ciclo' },
          { name: 'Estrelas', meaning: 'Os pontos que já foram percorridos' },
          { name: 'Manto', meaning: 'A travessia que se veste como conclusão' },
        ],
        upright: [
          { area: 'Amor', text: 'Realização, pertencimento e um vínculo que completa um ciclo.' },
          { area: 'Trabalho', text: 'Conclusão, reconhecimento e a integração do que foi feito.' },
          { area: 'Espiritualidade', text: 'Totalidade, chegada e a sensação de um caminho cumprido.' },
          { area: 'Vida pessoal', text: 'Integração, celebração e o direito de reconhecer o feito.' },
        ],
        reversed: [
          { area: 'Amor', text: 'Ciclo que não fecha, ou conclusão adiada por um detalhe.' },
          { area: 'Trabalho', text: 'Obra quase pronta, ou dificuldade de entregar o que já está feito.' },
          { area: 'Espiritualidade', text: 'Sensação de falta, ou recusa de ver a chegada.' },
          { area: 'Vida pessoal', text: 'Incompletude, atraso do fechamento ou medo de terminar.' },
        ],
        message: 'O ciclo pode se fechar. Reconheça o que já está feito e dance dentro do que você integrou.',
      },
    },
    {
      name: 'The World',
      keywords: ['cycle', 'integration', 'completion'],
      support:
        'The World marks a cycle that closes, and what can already be recognized as done. The dance happens inside what has been integrated.',
      dossier: {
        keyword: 'Integration',
        element: 'Earth',
        archetype: 'The Dance',
        theme: 'Cycle, integration and completion.',
        concept:
          'The World marks a cycle that closes, and what can already be recognized as done. The dance happens inside what has been integrated.',
        symbols: [
          { name: 'Wreath', meaning: 'The cycle that closes' },
          { name: 'Dance', meaning: 'Life moving inside what is done' },
          { name: 'Two branches', meaning: 'What is carried from one cycle to the next' },
          { name: 'Lilies', meaning: 'A completion that blooms' },
          { name: 'Moon', meaning: 'The sky that witnesses the end of the cycle' },
          { name: 'Stars', meaning: 'The points already traveled' },
          { name: 'Cloak', meaning: 'The crossing worn as a conclusion' },
        ],
        upright: [
          { area: 'Love', text: 'Fulfillment, belonging and a bond that completes a cycle.' },
          { area: 'Work', text: 'Completion, recognition and the integration of what was done.' },
          { area: 'Spirituality', text: 'Wholeness, arrival and the sense of a path fulfilled.' },
          { area: 'Personal life', text: 'Integration, celebration and the right to recognize what is done.' },
        ],
        reversed: [
          { area: 'Love', text: 'A cycle that does not close, or a conclusion delayed by a detail.' },
          { area: 'Work', text: 'Work almost finished, or difficulty handing over what is already done.' },
          { area: 'Spirituality', text: 'A sense of lack, or a refusal to see the arrival.' },
          { area: 'Personal life', text: 'Incompletion, a delayed closing, or fear of finishing.' },
        ],
        message: 'The cycle can close. Recognize what is already done, and dance inside what you have integrated.',
      },
    },
    '/tarot/o_mundo.png',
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
