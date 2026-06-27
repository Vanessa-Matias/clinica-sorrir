/**
 * ROTAS INTERNAS (hash)
 * ---------------------------------------------------------------------------
 * "Enderecos" internos do site, guardados na parte depois do "#" da URL.
 * Servem para trocar de "tela" SEM recarregar a pagina e SEM biblioteca extra.
 *
 * Hoje so existe um: a tela cheia de detalhes da profissional ("Ver mais").
 * Quando a URL termina com este valor, o App mostra a tela de detalhes por
 * cima do site. Clicar no logo / "Inicio" (que apontam para #inicio) volta.
 */
export const DETALHES_SOBRE_HASH = "#sobre-detalhes";

/**
 * Prefixo do endereco de detalhe de um servico. O numero no final e a POSICAO
 * do servico na lista (data/services.ts): o 1o servico vira #servico-0, o 2o
 * #servico-1, e assim por diante.
 */
export const SERVICO_HASH_PREFIX = "#servico-";

/** Monta o endereco interno do detalhe de um servico pela sua posicao na lista. */
export function servicoHash(index: number): string {
  return `${SERVICO_HASH_PREFIX}${index}`;
}
