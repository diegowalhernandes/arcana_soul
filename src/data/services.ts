import type { Service } from '../types/catalog.ts'

/**
 * Catálogo local. Os valores são ilustrativos e independentes por moeda:
 * não representam conversão cambial. Substitua pelos preços reais antes de publicar.
 */
export const serviceCatalog: Service[] = [
  {
    id: 'tarot',
    slug: 'tarot',
    category: 'tarot',
    durationMinutes: 60,
    modalities: ['online', 'in_person'],
    featured: true,
    priceStatus: 'illustrative',
    prices: [
      { currency: 'BRL', amount: 250 },
      { currency: 'USD', amount: 60 },
    ],
  },
  {
    id: 'lenormand',
    slug: 'baralho-cigano',
    category: 'lenormand',
    durationMinutes: 60,
    modalities: ['online', 'in_person'],
    featured: true,
    priceStatus: 'illustrative',
    prices: [
      { currency: 'BRL', amount: 230 },
      { currency: 'USD', amount: 55 },
    ],
  },
  {
    id: 'cartomancy',
    slug: 'cartomancia',
    category: 'cartomancy',
    durationMinutes: 50,
    modalities: ['online', 'in_person'],
    featured: true,
    priceStatus: 'illustrative',
    prices: [
      { currency: 'BRL', amount: 210 },
      { currency: 'USD', amount: 50 },
    ],
  },
  {
    id: 'monthly',
    slug: 'leitura-de-ciclo',
    category: 'complementary',
    durationMinutes: 40,
    modalities: ['online'],
    featured: false,
    priceStatus: 'illustrative',
    prices: [
      { currency: 'BRL', amount: 180 },
      { currency: 'USD', amount: 42 },
    ],
  },
  {
    id: 'focused',
    slug: 'pergunta-objetiva',
    category: 'complementary',
    durationMinutes: 30,
    modalities: ['online', 'in_person'],
    featured: false,
    priceStatus: 'illustrative',
    prices: [
      { currency: 'BRL', amount: 140 },
      { currency: 'USD', amount: 32 },
    ],
  },
]
