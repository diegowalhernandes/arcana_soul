import { en } from './en.ts'
import type { Messages } from './messages.ts'
import { ptBR } from './pt-BR.ts'
import type { Locale } from '../types/locale.ts'

export function getMessages(locale: Locale): Messages {
  return locale === 'en' ? en : ptBR
}
