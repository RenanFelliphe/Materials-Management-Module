"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Shell from "@/components/Shell";
import { alternarAtivo, listarGruposOrcamento, listarProdutos, restaurarDadosDeExemplo } from "@/lib/db";
import { GRUPOS_DESPESA, GRUPOS_PRODUTO } from "@/lib/seed";
import { LuImage } from "react-icons/lu";
import { normalizar } from "@/lib/partNumber";
import type { GrupoOrcamento, Produto } from "@/lib/types";

function Lista() {
  const params = useSearchParams();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [grupos, setGrupos] = useState<GrupoOrcamento[]>([]);
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState(params.get("tipo") ?? "");
  const [grupoProduto, setGrupoProduto] = useState("");
  const [mostrarInativos, setMostrarInativos] = useState(false);

  const carregar = () => listarProdutos().then(setProdutos);
  useEffect(() => {
    carregar();
    listarGruposOrcamento().then(setGrupos);
  }, []);

  const nomeGrupo = (c: string) => grupos.find((g) => g.codigo === c)?.descricao ?? "";
  const nomeDespesa = (c: string) => GRUPOS_DESPESA.find((g) => g.codigo === c)?.nome ?? c;
  const nomeGrupoProduto = (c?: string) => GRUPOS_PRODUTO.find((g) => g.codigo === c)?.nome ?? "—";

  const filtrados = useMemo(() => {
    const b = normalizar(busca);
    return produtos.filter(
      (p) =>
        (mostrarInativos || p.ativo) &&
        (!tipo || p.grupoDespesa === tipo) &&
        (!grupoProduto || p.grupoProduto === grupoProduto) &&
        (!b || normalizar(`${p.partNumber} ${p.descricao}`).includes(b))
    );
  }, [produtos, busca, tipo, grupoProduto, mostrarInativos]);

  return (
    <>
      <div className="cabecalho-pagina">
        <h1 className="titulo">Produtos e serviços</h1>
        <Link href="/cadastros/produtos/novo" className="btn btn-primario">
          + Novo cadastro
        </Link>
      </div>

      <div className="filtros">
        <input
          className="campo"
          placeholder="Buscar por part number ou descrição"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <select className="campo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Todos os grupos de despesa</option>
          {GRUPOS_DESPESA.map((g) => (
            <option key={g.codigo} value={g.codigo}>
              {g.codigo} – {g.nome}
            </option>
          ))}
        </select>
        <select className="campo" value={grupoProduto} onChange={(e) => setGrupoProduto(e.target.value)}>
          <option value="">Todos os grupos de produto</option>
          {GRUPOS_PRODUTO.map((g) => (
            <option key={g.codigo} value={g.codigo}>
              {g.nome}
            </option>
          ))}
        </select>
        <label className="check">
          <input type="checkbox" checked={mostrarInativos} onChange={(e) => setMostrarInativos(e.target.checked)} />
          Mostrar inativos
        </label>
      </div>

      <div className="tabela-wrap">
        <table className="tabela">
          <thead>
            <tr>
              <th aria-label="Foto"></th>
              <th>Part Number</th>
              <th>Descrição</th>
              <th>UM</th>
              <th>Grupo de Despesa</th>
              <th>Grupo de Produto</th>
              <th>Grupo de Orçamento</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((p) => (
              <tr key={p.id} className={p.ativo ? "" : "inativo"}>
                <td>
                  <Link href={`/cadastros/produtos/${p.id}`} className="miniatura" aria-label={`Abrir ${p.descricao}`}>
                    {p.imagem ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.imagem} alt="" />
                    ) : (
                      <LuImage aria-hidden />
                    )}
                  </Link>
                </td>
                <td>
                  <Link href={`/cadastros/produtos/${p.id}`} className="pn-chip">{p.partNumber}</Link>
                </td>
                <td><b>{p.descricao}</b></td>
                <td>{p.unidade}</td>
                <td>{nomeDespesa(p.grupoDespesa)}</td>
                <td>{nomeGrupoProduto(p.grupoProduto)}</td>
                <td>{p.grupoOrcamento} – {nomeGrupo(p.grupoOrcamento)}</td>
                <td>{p.ativo ? <span className="selo selo-ok">Ativo</span> : <span className="selo">Inativo</span>}</td>
                <td>
                  <button className="link" onClick={() => alternarAtivo(p.id).then(carregar)}>
                    {p.ativo ? "Inativar" : "Reativar"}
                  </button>
                </td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={9} className="vazio">Nenhum produto encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="rodape-lista">
        <span>{filtrados.length} registro(s)</span>
        <button
          className="link"
          onClick={() => {
            if (confirm("Apagar os cadastros locais e voltar aos dados de exemplo?")) restaurarDadosDeExemplo().then(carregar);
          }}
        >
          Restaurar dados de exemplo
        </button>
      </div>
    </>
  );
}

export default function ProdutosPage() {
  return (
    <Shell migalhas={[{ nome: "Cadastros", href: "/cadastros" }, { nome: "Produtos" }]}>
      <Suspense>
        <Lista />
      </Suspense>
    </Shell>
  );
}
