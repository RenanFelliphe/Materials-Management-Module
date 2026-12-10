// Regra do part number: PREFIXO + GRUPO DE DESPESA + GRUPO DE ORÇAMENTO + "-" + SEQUENCIAL
// Exemplo: GC + M + 1103 + -1  =>  GCM1103-1

export const PREFIXO_PADRAO = "GC"; // Gestão Cultural

export function montarBase(prefixo: string, grupoDespesa: string, grupoOrcamento: string) {
  return `${prefixo}${grupoDespesa}${grupoOrcamento}`;
}

export function montarPartNumber(base: string, sequencial: number) {
  return `${base}-${sequencial}`;
}

// Normaliza uma descrição para comparar duplicados (sem acento, caixa ou espaços extras)
export function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
