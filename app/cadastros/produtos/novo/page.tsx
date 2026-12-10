"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Shell from "@/components/Shell";
import FotoProduto from "@/components/FotoProduto";
import {
  buscarDuplicado,
  criarProduto,
  listarGruposDespesa,
  listarGruposOrcamento,
  listarGruposProduto,
  listarUnidades,
  previsaoSequencial,
} from "@/lib/db";
import { PREFIXO_PADRAO } from "@/lib/partNumber";
import type { GrupoDespesa, GrupoOrcamento, GrupoProduto, Produto, UnidadeMedida } from "@/lib/types";

const VAZIO = {
  descricao: "",
  unidade: "",
  grupoDespesa: "",
  grupoOrcamento: "",
  grupoProduto: "",
  imagem: "",
  observacao: "",
};

export default function NovoProduto() {
  const [form, setForm] = useState(VAZIO);
  const [despesas, setDespesas] = useState<GrupoDespesa[]>([]);
  const [orcamentos, setOrcamentos] = useState<GrupoOrcamento[]>([]);
  const [unidades, setUnidades] = useState<UnidadeMedida[]>([]);
  const [gruposProduto, setGruposProduto] = useState<GrupoProduto[]>([]);
  const [seq, setSeq] = useState<number | null>(null);
  const [duplicado, setDuplicado] = useState<Produto | undefined>();
  const [erro, setErro] = useState("");
  const [criado, setCriado] = useState<Produto | null>(null);

  useEffect(() => {
    listarGruposDespesa().then(setDespesas);
    listarGruposOrcamento().then(setOrcamentos);
    listarUnidades().then(setUnidades);
    listarGruposProduto().then(setGruposProduto);
  }, []);

  // Prévia do sequencial sempre que a combinação de grupos muda
  useEffect(() => {
    if (form.grupoDespesa && form.grupoOrcamento)
      previsaoSequencial(form.grupoDespesa, form.grupoOrcamento).then(setSeq);
    else setSeq(null);
  }, [form.grupoDespesa, form.grupoOrcamento]);

  // Aviso de descrição duplicada enquanto digita
  useEffect(() => {
    const t = setTimeout(() => buscarDuplicado(form.descricao).then(setDuplicado), 250);
    return () => clearTimeout(t);
  }, [form.descricao]);

  const set = (campo: keyof typeof VAZIO, valor: string) => {
    setErro("");
    setForm((f) => {
      const novo = { ...f, [campo]: valor };
      // Trocar o grupo de despesa limpa o grupo de orçamento, que depende dele
      if (campo === "grupoDespesa") novo.grupoOrcamento = "";
      return novo;
    });
  };

  const orcamentosFiltrados = orcamentos.filter((o) => o.grupoDespesa === form.grupoDespesa);
  const nomeDespesa = despesas.find((d) => d.codigo === form.grupoDespesa)?.nome;
  const nomeOrc = orcamentos.find((o) => o.codigo === form.grupoOrcamento)?.descricao;

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (!form.descricao.trim() || !form.unidade || !form.grupoDespesa || !form.grupoOrcamento || !form.grupoProduto) {
      setErro("Preencha todos os campos obrigatórios (*).");
      return;
    }
    try {
      const p = await criarProduto(form);
      setCriado(p);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível salvar.");
    }
  }

  function novoCadastro() {
    setCriado(null);
    setForm(VAZIO);
  }

  return (
    <Shell
      migalhas={[
        { nome: "Cadastros", href: "/cadastros" },
        { nome: "Produtos", href: "/cadastros/produtos" },
        { nome: "Novo" },
      ]}
    >
      <h1 className="titulo">Novo cadastro de produto</h1>

      {criado ? (
        <section className="sucesso">
          <p className="sucesso-rotulo">Produto cadastrado com sucesso</p>
          {criado.imagem && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="sucesso-foto" src={criado.imagem} alt="" />
          )}
          <div className="pn-grande">{criado.partNumber}</div>
          <p>
            <b>{criado.descricao}</b> · {criado.unidade}
          </p>
          <div className="acoes-form">
            <button className="btn btn-primario" onClick={novoCadastro}>
              + Cadastrar outro
            </button>
            <Link href="/cadastros/produtos" className="btn">
              Ver lista de produtos
            </Link>
          </div>
        </section>
      ) : (
        <div className="form-layout">
          <form className="formulario" onSubmit={salvar} noValidate>
            <div className="form-com-foto">
              <FotoProduto valor={form.imagem || undefined} onChange={(img) => set("imagem", img ?? "")} />
              <div className="form-campos">
                <label className="rotulo">
                  Descrição *
                  <input
                    className="campo"
                    placeholder="Ex.: Pó de café - 500g"
                    value={form.descricao}
                    onChange={(e) => set("descricao", e.target.value)}
                    maxLength={120}
                  />
                </label>
                {duplicado && (
                  <p className="alerta">
                    Já existe um produto com essa descrição: <b>{duplicado.partNumber}</b>. Use o cadastro existente.
                  </p>
                )}

                <div className="linha-2">
                  <label className="rotulo">
                    Grupo de despesa *
                    <select
                      className="campo"
                      value={form.grupoDespesa}
                      onChange={(e) => set("grupoDespesa", e.target.value)}
                    >
                      <option value="">Selecione…</option>
                      {despesas.map((d) => (
                        <option key={d.codigo} value={d.codigo}>
                          {d.codigo} – {d.nome}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="rotulo">
                    Grupo de orçamento *
                    <select
                      className="campo"
                      value={form.grupoOrcamento}
                      onChange={(e) => set("grupoOrcamento", e.target.value)}
                      disabled={!form.grupoDespesa}
                    >
                      <option value="">{form.grupoDespesa ? "Selecione…" : "Escolha o grupo de despesa"}</option>
                      {orcamentosFiltrados.map((o) => (
                        <option key={o.codigo} value={o.codigo}>
                          {o.codigo} – {o.descricao}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="linha-2">
                  <label className="rotulo">
                    Grupo de produto *
                    <select
                      className="campo"
                      value={form.grupoProduto}
                      onChange={(e) => set("grupoProduto", e.target.value)}
                    >
                      <option value="">Selecione…</option>
                      {gruposProduto.map((g) => (
                        <option key={g.codigo} value={g.codigo}>
                          {g.nome}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="rotulo">
                    Unidade de medida *
                    <select className="campo" value={form.unidade} onChange={(e) => set("unidade", e.target.value)}>
                      <option value="">Selecione…</option>
                      {unidades.map((u) => (
                        <option key={u.sigla} value={u.sigla}>
                          {u.sigla} – {u.descricao}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <p className="dica-campo">
                  O grupo de produto serve para detalhar o cadastro e não altera o part number.
                </p>

                <label className="rotulo">
                  Observação
                  <textarea
                    className="campo"
                    rows={3}
                    placeholder="Especificações, marca de referência, etc. (opcional)"
                    value={form.observacao}
                    onChange={(e) => set("observacao", e.target.value)}
                  />
                </label>
              </div>
            </div>

            {erro && <p className="erro">{erro}</p>}

            <div className="acoes-form">
              <button type="submit" className="btn btn-primario" disabled={!!duplicado}>
                Gerar part number e salvar
              </button>
              <Link href="/cadastros/produtos" className="btn">
                Cancelar
              </Link>
            </div>
          </form>

          <aside className="composicao">
            <h3>Composição do part number</h3>
            <div className="pn-blocos">
              <div className="bloco b-prefixo">
                <span className="bloco-valor">{PREFIXO_PADRAO}</span>
                <span className="bloco-nome">Gestão Cultural</span>
              </div>
              <div className="bloco b-despesa">
                <span className="bloco-valor">{form.grupoDespesa || "?"}</span>
                <span className="bloco-nome">{nomeDespesa ?? "Grupo de despesa"}</span>
              </div>
              <div className="bloco b-orcamento">
                <span className="bloco-valor">{form.grupoOrcamento || "????"}</span>
                <span className="bloco-nome">{nomeOrc ?? "Grupo de orçamento"}</span>
              </div>
              <span className="traco">-</span>
              <div className="bloco b-seq">
                <span className="bloco-valor">{seq ?? "?"}</span>
                <span className="bloco-nome">Sequencial</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </Shell>
  );
}
