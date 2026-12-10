import type { GrupoDespesa, GrupoOrcamento, GrupoProduto, NovoProduto, UnidadeMedida } from "./types";

// Dados de exemplo para a demonstração. Ajuste os códigos com o corporativo.
export const GRUPOS_DESPESA: GrupoDespesa[] = [
  { codigo: "M", nome: "Material" },
  { codigo: "S", nome: "Serviço" },
  { codigo: "O", nome: "Outros" },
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
  { codigo: "3101", descricao: "Despesas diversas", grupoDespesa: "O", ativo: true },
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

// Exemplos — ajustar a lista com o corporativo
export const GRUPOS_PRODUTO: GrupoProduto[] = [
  { codigo: "ALI", nome: "Alimentação" },
  { codigo: "COP", nome: "Copa & Cozinha" },
  { codigo: "EPI", nome: "EPIs" },
  { codigo: "ESC", nome: "Escritório e papelaria" },
  { codigo: "LIM", nome: "Limpeza e higiene" },
  { codigo: "MAN", nome: "Manutenção e ferramentas" },
  { codigo: "TEC", nome: "Informática e eletrônicos" },
  { codigo: "SRV", nome: "Serviços" },
  { codigo: "OUT", nome: "Outros" },
];

// Produtos iniciais para a lista não abrir vazia
// (fotos em public/produtos — créditos em public/produtos/CREDITOS.md)
export const PRODUTOS_INICIAIS: NovoProduto[] = [
  { descricao: "Pó de café - 500g", unidade: "PCT", grupoDespesa: "M", grupoOrcamento: "1103", grupoProduto: "COP", imagem: "/produtos/cafe.jpg" },
  { descricao: "Açúcar refinado - 1kg", unidade: "PCT", grupoDespesa: "M", grupoOrcamento: "1103", grupoProduto: "COP", imagem: "/produtos/acucar.jpg" },
  { descricao: "Papel sulfite A4 - 500 folhas", unidade: "RM", grupoDespesa: "M", grupoOrcamento: "1101", grupoProduto: "ESC", imagem: "/produtos/papel-a4.jpg" },
  { descricao: "Detergente neutro - 500ml", unidade: "UN", grupoDespesa: "M", grupoOrcamento: "1102", grupoProduto: "LIM", imagem: "/produtos/detergente.jpg" },
  { descricao: "Óculos de segurança incolor", unidade: "UN", grupoDespesa: "M", grupoOrcamento: "1104", grupoProduto: "EPI", imagem: "/produtos/oculos.jpg" },
];

import type { Perfil, Unidade } from "./types";

export const PERFIS: { codigo: Perfil; nome: string; desc: string }[] = [
  { codigo: "SOLICITANTE", nome: "Solicitante", desc: "Abre solicitações de compra" },
  { codigo: "APROVADOR", nome: "Aprovador", desc: "Aprova o orçamento das solicitações" },
  { codigo: "COMPRADOR", nome: "Comprador", desc: "Cota, define fornecedor e emite romaneio" },
  { codigo: "RECEBEDOR", nome: "Recebedor", desc: "Confirma o recebimento físico" },
  { codigo: "ADMIN", nome: "Administrador", desc: "Usuário-chave: gerencia cadastros e acessos" },
];

// Exemplos — trocar pelos nomes reais dos equipamentos culturais
export const UNIDADES_ORG: Unidade[] = [
  { codigo: "CORP", nome: "Corporativo" },
  { codigo: "EC01", nome: "Equipamento cultural 01" },
  { codigo: "EC02", nome: "Equipamento cultural 02" },
  { codigo: "EC03", nome: "Equipamento cultural 03" },
  { codigo: "EC04", nome: "Equipamento cultural 04" },
];

export const USUARIOS_INICIAIS = [
  { nome: "Carlos Alberto", email: "carlos.alberto@exemplo.com", unidade: "CORP", perfis: ["COMPRADOR", "ADMIN"] as Perfil[] },
  { nome: "Patrícia", email: "patricia@exemplo.com", unidade: "CORP", perfis: ["COMPRADOR"] as Perfil[] },
];
