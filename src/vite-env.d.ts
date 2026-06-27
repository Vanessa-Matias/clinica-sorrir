/// <reference types="vite/client" />

/**
 * Tipagem das variaveis de ambiente (autocompletar + seguranca de tipos).
 * Toda variavel exposta ao cliente deve comecar com VITE_.
 */
interface ImportMetaEnv {
  readonly VITE_WHATSAPP?: string;
  readonly VITE_EMAIL?: string;
  readonly VITE_ENDERECO?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
