"use client";

// Banco local (localStorage) para a primeira versão.
// Todas as funções são assíncronas e com a mesma "cara" de uma chamada ao Supabase,
// então na migração só o corpo delas muda — as telas continuam iguais.

import type { NovoProduto, Produto } from "./types";
import { GRUPOS_DESPESA, GRUPOS_ORCAMENTO, PRODUTOS_INICIAIS, UNIDADES } from "./seed";
import { PREFIXO_PADRAO, montarBase, montarPartNumber, normalizar } from "./partNumber";

const CHAVE = "suprimentos.produtos.v1";
const USUARIO_ATUAL = "Carlos Alberto";

function ler(): Produto[] {
  if (typeof window === "undefined") return [];
  const bruto = window.localStorage.getItem(CHAVE);
  if (bruto) {
    try {
      return JSON.parse(bruto) as Produto[];
    } catch {
      /* dado corrompido: recria abaixo */
    }
  }
  const iniciais = semear();
  gravar(iniciais);
  return iniciais;
}

function gravar(produtos: Produto[]) {
  window.localStorage.setItem(CHAVE, JSON.stringify(produtos));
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
  if (!dados.unidade || !dados.grupoDespesa || !dados.grupoOrcamento)
    throw new Error("Preencha todos os campos obrigatórios.");
  const dup = lista.find((p) => p.ativo && normalizar(p.descricao) === normalizar(dados.descricao));
  if (dup) throw new Error(`Já existe um produto com essa descrição: ${dup.partNumber}.`);
  const novo = construir(lista, dados, USUARIO_ATUAL);
  gravar([...lista, novo]);
  return novo;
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
