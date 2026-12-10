"use client";

// Banco local (localStorage) para a primeira versão.
// Todas as funções são assíncronas e com a mesma "cara" de uma chamada ao Supabase,
// então na migração só o corpo delas muda — as telas continuam iguais.

import type { NovoProduto, Produto } from "./types";
import { GRUPOS_DESPESA, GRUPOS_ORCAMENTO, GRUPOS_PRODUTO, PRODUTOS_INICIAIS, UNIDADES } from "./seed";
import { PREFIXO_PADRAO, montarBase, montarPartNumber, normalizar } from "./partNumber";

const CHAVE = "suprimentos.produtos.v1";
const USUARIO_ATUAL = "Carlos Alberto";

function ler(): Produto[] {
  if (typeof window === "undefined") return [];
  const bruto = window.localStorage.getItem(CHAVE);
  if (bruto) {
    try {
      return completarExemplos(JSON.parse(bruto) as Produto[]);
    } catch {
      /* dado corrompido: recria abaixo */
    }
  }
  const iniciais = semear();
  gravar(iniciais);
  return iniciais;
}

// Cadastros de exemplo gravados antes dos campos de foto e grupo de produto
// recebem esses dados do seed (casando pela descrição), sem mexer no part number.
function completarExemplos(lista: Produto[]): Produto[] {
  let mudou = false;
  const atualizada = lista.map((p) => {
    if (p.imagem && p.grupoProduto) return p;
    const ex = PRODUTOS_INICIAIS.find((e) => normalizar(e.descricao) === normalizar(p.descricao));
    if (!ex) return p;
    mudou = true;
    return { ...p, imagem: p.imagem ?? ex.imagem, grupoProduto: p.grupoProduto ?? ex.grupoProduto };
  });
  if (mudou) {
    try {
      gravar(atualizada);
    } catch {
      /* sem espaço: segue com os dados completados só em memória */
    }
  }
  return atualizada;
}

function gravar(produtos: Produto[]) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(produtos));
  } catch {
    // O banco local tem poucos MB; as fotos enviadas são o que mais ocupa
    throw new Error("Sem espaço no armazenamento do navegador. Remova algumas fotos e tente de novo.");
  }
}

function semear(): Produto[] {
  const lista: Produto[] = [];
  for (const p of PRODUTOS_INICIAIS) {
    lista.push(construir(lista, p, "Sistema"));
  }
  return lista;
}

function proximoSequencial(lista: Produto[], base: string) {
  const usados = lista
    .filter((p) => montarBase(p.prefixo, p.grupoDespesa, p.grupoOrcamento) === base)
    .map((p) => p.sequencial);
  return usados.length ? Math.max(...usados) + 1 : 1;
}

function construir(lista: Produto[], dados: NovoProduto, autor: string): Produto {
  const base = montarBase(PREFIXO_PADRAO, dados.grupoDespesa, dados.grupoOrcamento);
  const sequencial = proximoSequencial(lista, base);
  return {
    id: crypto.randomUUID(),
    partNumber: montarPartNumber(base, sequencial),
    prefixo: PREFIXO_PADRAO,
    grupoDespesa: dados.grupoDespesa,
    grupoOrcamento: dados.grupoOrcamento,
    sequencial,
    descricao: dados.descricao.trim(),
    unidade: dados.unidade,
    grupoProduto: dados.grupoProduto,
    imagem: dados.imagem || undefined,
    observacao: dados.observacao?.trim() || undefined,
    ativo: true,
    criadoEm: new Date().toISOString(),
    criadoPor: autor,
  };
}

// ---------- API usada pelas telas ----------

export async function listarProdutos(): Promise<Produto[]> {
  return ler().sort((a, b) => a.partNumber.localeCompare(b.partNumber, "pt-BR", { numeric: true }));
}

export async function previsaoSequencial(grupoDespesa: string, grupoOrcamento: string) {
  return proximoSequencial(ler(), montarBase(PREFIXO_PADRAO, grupoDespesa, grupoOrcamento));
}

export async function buscarDuplicado(descricao: string): Promise<Produto | undefined> {
  const alvo = normalizar(descricao);
  if (!alvo) return undefined;
  return ler().find((p) => p.ativo && normalizar(p.descricao) === alvo);
}

export async function criarProduto(dados: NovoProduto): Promise<Produto> {
  const lista = ler();
  if (!dados.descricao.trim()) throw new Error("Informe a descrição.");
  if (!dados.unidade || !dados.grupoDespesa || !dados.grupoOrcamento || !dados.grupoProduto)
    throw new Error("Preencha todos os campos obrigatórios.");
  const dup = lista.find((p) => p.ativo && normalizar(p.descricao) === normalizar(dados.descricao));
  if (dup) throw new Error(`Já existe um produto com essa descrição: ${dup.partNumber}.`);
  const novo = construir(lista, dados, USUARIO_ATUAL);
  gravar([...lista, novo]);
  return novo;
}

export async function buscarProduto(id: string): Promise<Produto | undefined> {
  return ler().find((p) => p.id === id);
}

// imagem vazia remove a foto
export async function atualizarImagem(id: string, imagem?: string): Promise<void> {
  gravar(ler().map((p) => (p.id === id ? { ...p, imagem: imagem || undefined } : p)));
}

export async function alternarAtivo(id: string): Promise<void> {
  const lista = ler().map((p) => (p.id === id ? { ...p, ativo: !p.ativo } : p));
  gravar(lista);
}

export async function restaurarDadosDeExemplo(): Promise<void> {
  gravar(semear());
}

export async function listarGruposDespesa() {
  return GRUPOS_DESPESA;
}
export async function listarGruposOrcamento() {
  return GRUPOS_ORCAMENTO.filter((g) => g.ativo);
}
export async function listarUnidades() {
  return UNIDADES;
}
export async function listarGruposProduto() {
  return GRUPOS_PRODUTO;
}

// ---------- Usuários ----------
import type { NovoUsuario, Usuario } from "./types";
import { PERFIS, UNIDADES_ORG, USUARIOS_INICIAIS } from "./seed";

const CHAVE_USU = "suprimentos.usuarios.v1";

function semearUsuarios(): Usuario[] {
  return USUARIOS_INICIAIS.map((u) => ({ ...u, id: crypto.randomUUID(), ativo: true, criadoEm: new Date().toISOString() }));
}

function lerUsuarios(): Usuario[] {
  if (typeof window === "undefined") return [];
  const bruto = window.localStorage.getItem(CHAVE_USU);
  if (bruto) {
    try {
      return JSON.parse(bruto) as Usuario[];
    } catch {
      /* recria abaixo */
    }
  }
  const iniciais = semearUsuarios();
  window.localStorage.setItem(CHAVE_USU, JSON.stringify(iniciais));
  return iniciais;
}

function gravarUsuarios(lista: Usuario[]) {
  window.localStorage.setItem(CHAVE_USU, JSON.stringify(lista));
}

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function listarUsuarios(): Promise<Usuario[]> {
  return lerUsuarios().sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

export async function criarUsuario(dados: NovoUsuario): Promise<Usuario> {
  const lista = lerUsuarios();
  const email = dados.email.trim().toLowerCase();
  if (!dados.nome.trim()) throw new Error("Informe o nome.");
  if (!EMAIL_OK.test(email)) throw new Error("Informe um e-mail válido.");
  if (!dados.unidade) throw new Error("Selecione a unidade.");
  if (!dados.perfis.length) throw new Error("Marque pelo menos um perfil.");
  if (lista.some((u) => u.email === email)) throw new Error("Já existe um usuário com esse e-mail.");
  const novo: Usuario = {
    id: crypto.randomUUID(),
    nome: dados.nome.trim(),
    email,
    matricula: dados.matricula?.trim() || undefined,
    unidade: dados.unidade,
    perfis: dados.perfis,
    ativo: true,
    criadoEm: new Date().toISOString(),
  };
  gravarUsuarios([...lista, novo]);
  return novo;
}

export async function alternarUsuarioAtivo(id: string): Promise<void> {
  gravarUsuarios(lerUsuarios().map((u) => (u.id === id ? { ...u, ativo: !u.ativo } : u)));
}

export async function restaurarUsuariosDeExemplo(): Promise<void> {
  gravarUsuarios(semearUsuarios());
}

export async function listarPerfis() {
  return PERFIS;
}
export async function listarUnidadesOrg() {
  return UNIDADES_ORG;
}
