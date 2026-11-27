/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_DEFAULT_LOCALE?: string
  readonly VITE_PROFESSIONAL_NAME?: string
  readonly VITE_PORTRAIT_URL?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_WHATSAPP_E164?: string
  readonly VITE_INSTAGRAM_URL?: string
  readonly VITE_PRICE_CURRENCIES?: string
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
