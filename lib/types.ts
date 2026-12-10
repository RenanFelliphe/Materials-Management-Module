export type GrupoDespesa = { codigo: string; nome: string };

export type GrupoOrcamento = {
  codigo: string;
  descricao: string;
  grupoDespesa: string; // código do grupo de despesa ao qual pertence
  ativo: boolean;
};

export type UnidadeMedida = { sigla: string; descricao: string };

// Classificação do produto para detalhamento; não entra no part number
export type GrupoProduto = { codigo: string; nome: string };

export type Produto = {
  id: string;
  partNumber: string;
  prefixo: string;
  grupoDespesa: string;
  grupoOrcamento: string;
  sequencial: number;
  descricao: string;
  unidade: string;
  grupoProduto?: string; // opcional só por causa de cadastros anteriores ao campo
  imagem?: string; // caminho em /public ou data URL (JPEG reduzido) enviada pelo usuário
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
  grupoProduto: string;
  imagem?: string;
  observacao?: string;
};

export type Perfil = "SOLICITANTE" | "APROVADOR" | "COMPRADOR" | "RECEBEDOR" | "ADMIN";

export type Unidade = { codigo: string; nome: string };

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  matricula?: string;
  unidade: string; // código da unidade (corporativo ou equipamento cultural)
  perfis: Perfil[];
  ativo: boolean;
  criadoEm: string;
};

export type NovoUsuario = {
  nome: string;
  email: string;
  matricula?: string;
  unidade: string;
  perfis: Perfil[];
};
