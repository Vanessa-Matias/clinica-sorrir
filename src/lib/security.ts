/**
 * SECURITY UTILS
 * ---------------------------------------------------------------------------
 * Funcoes puras de saneamento/validacao de entrada do usuario.
 *
 * Por que isto importa numa landing page?
 * O formulario de contato monta um link de WhatsApp com texto digitado pelo
 * usuario. Mesmo sem backend, sanitizar a entrada evita:
 *   - injecao de caracteres de controle / quebra do link;
 *   - textos absurdamente longos (abuso);
 *   - espacos e lixo nas pontas.
 * Sempre trate entrada do usuario como NAO confiavel ("never trust input").
 */

/** Limite defensivo de tamanho para campos de texto. */
const MAX_LENGTH = 1000;

/**
 * Remove caracteres de controle invisiveis, normaliza espacos e limita o
 * tamanho. Nao tenta "escapar HTML" porque o React ja escapa por padrao ao
 * renderizar texto — aqui o foco e higienizar antes de montar URLs.
 */
export function sanitizeText(input: string): string {
  return input
    // remove caracteres de controle ASCII (0x00-0x1F e 0x7F)
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x1F\x7F]/g, "")
    .replace(/[ \t]{2,}/g, " ") // colapsa espacos repetidos
    .trim()
    .slice(0, MAX_LENGTH);
}

/** Validacao simples e segura de e-mail (formato basico). */
export function isValidEmail(email: string): boolean {
  // Regex conservadora; evita catastrophic backtracking.
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

/**
 * Mantem apenas digitos. Util para garantir que o numero de telefone/WhatsApp
 * nunca carregue caracteres inesperados ao montar a URL.
 */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}
