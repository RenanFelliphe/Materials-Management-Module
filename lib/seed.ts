import type { GrupoDespesa, GrupoOrcamento, UnidadeMedida } from "./types";

// Dados de exemplo para a demonstração. Ajuste os códigos com o corporativo.
export const GRUPOS_DESPESA: GrupoDespesa[] = [
  { codigo: "M", nome: "Material" },
  { codigo: "S", nome: "Serviço" },
];

export const GRUPOS_ORCAMENTO: GrupoOrcamento[] = [
  { codigo: "1101", descricao: "Material de escritório", grupoDespesa: "M", ativo: true },
  { codigo: "1102", descricao: "Limpeza e higiene", grupoDespesa: "M", ativo: true },
  { codigo: "1103", descricao: "Copa e cozinha", grupoDespesa: "M", ativo: true },
  { codigo: "1104", descricao: "EPI e segurança", grupoDespesa: "M", ativo: true },
  { codigo: "1105", descricao: "Manutenção predial", grupoDespesa: "M", ativo: true },
  { codigo: "2101", descricao: "Manutenção e reparos", grupoDespesa: "S", ativo: true },
  { codigo: "2102", descricao: "Transporte e frete", grupoDespesa: "S", ativo: true },
  { codigo: "2103", descricao: "Eventos e produção cultural", grupoDespesa: "S", ativo: true },
];

export const UNIDADES: UnidadeMedida[] = [
  { sigla: "UN", descricao: "Unidade" },
  { sigla: "PCT", descricao: "Pacote" },
  { sigla: "CX", descricao: "Caixa" },
  { sigla: "RM", descricao: "Resma" },
  { sigla: "KG", descricao: "Quilograma" },
  { sigla: "L", descricao: "Litro" },
  { sigla: "PAR", descricao: "Par" },
  { sigla: "GL", descricao: "Galão" },
  { sigla: "SV", descricao: "Serviço" },
];

// Produtos iniciais para a lista não abrir vazia
export const PRODUTOS_INICIAIS = [
  { descricao: "Pó de café - 500g", unidade: "PCT", grupoDespesa: "M", grupoOrcamento: "1103" },
  { descricao: "Açúcar refinado - 1kg", unidade: "PCT", grupoDespesa: "M", grupoOrcamento: "1103" },
  { descricao: "Papel sulfite A4 - 500 folhas", unidade: "RM", grupoDespesa: "M", grupoOrcamento: "1101" },
  { descricao: "Detergente neutro - 500ml", unidade: "UN", grupoDespesa: "M", grupoOrcamento: "1102" },
  { descricao: "Óculos de segurança incolor", unidade: "UN", grupoDespesa: "M", grupoOrcamento: "1104" },
];
