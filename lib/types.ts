export type GrupoDespesa = { codigo: string; nome: string };

export type GrupoOrcamento = {
  codigo: string;
  descricao: string;
  grupoDespesa: string; // código do grupo de despesa ao qual pertence
  ativo: boolean;
};

export type UnidadeMedida = { sigla: string; descricao: string };

export type Produto = {
  id: string;
  partNumber: string;
  prefixo: string;
  grupoDespesa: string;
  grupoOrcamento: string;
  sequencial: number;
  descricao: string;
  unidade: string;
  observacao?: string;
  ativo: boolean;
  criadoEm: string;
  criadoPor: string;
};

export type NovoProduto = {
  descricao: string;
  unidade: string;
  grupoDespesa: string;
  grupoOrcamento: string;
  observacao?: string;
};
