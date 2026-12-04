/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly NEXT_PUBLIC_NTFY_TOPIC?: string
  readonly NEXT_PUBLIC_WEB3FORMS_KEY?: string
  readonly NEXT_PUBLIC_BAKERY_PHONE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
