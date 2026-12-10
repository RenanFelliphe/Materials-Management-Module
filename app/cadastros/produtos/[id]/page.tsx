"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import FotoProduto from "@/components/FotoProduto";
import { alternarAtivo, atualizarImagem, buscarProduto, listarGruposOrcamento } from "@/lib/db";
import { GRUPOS_DESPESA, GRUPOS_PRODUTO, UNIDADES } from "@/lib/seed";
import type { GrupoOrcamento, Produto } from "@/lib/types";

function Ficha() {
  const { id } = useParams<{ id: string }>();
  const [produto, setProduto] = useState<Produto | null | undefined>(undefined);
  const [orcamentos, setOrcamentos] = useState<GrupoOrcamento[]>([]);

  const carregar = useCallback(() => buscarProduto(id).then((p) => setProduto(p ?? null)), [id]);

  useEffect(() => {
    carregar();
    listarGruposOrcamento().then(setOrcamentos);
  }, [carregar]);

  if (produto === undefined) return null; // carregando
  if (produto === null)
    return (
      <section className="ficha-vazia">
        <p>Produto não encontrado.</p>
        <Link href="/cadastros/produtos" className="btn">Voltar para a lista</Link>
      </section>
    );

  const p = produto;
  const unidade = UNIDADES.find((u) => u.sigla === p.unidade)?.descricao;
  const despesa = GRUPOS_DESPESA.find((g) => g.codigo === p.grupoDespesa)?.nome ?? p.grupoDespesa;
  const grupoProduto = GRUPOS_PRODUTO.find((g) => g.codigo === p.grupoProduto)?.nome;
  const orcamento = orcamentos.find((o) => o.codigo === p.grupoOrcamento)?.descricao;

  async function mudarStatus(ativo: boolean) {
    if (ativo === p.ativo) return;
    await alternarAtivo(p.id);
    carregar();
  }

  return (
    <>
      <div className="cabecalho-pagina">
        <h1 className="titulo">Ficha do produto</h1>
        <Link href="/cadastros/produtos" className="btn">Voltar para a lista</Link>
      </div>

      <section className="ficha">
        <FotoProduto
          valor={p.imagem}
          onChange={async (img) => {
            await atualizarImagem(p.id, img);
            await carregar();
          }}
        />

        <dl className="ficha-dados">
          <div className="ficha-linha ficha-topo">
            <dt>Part Number:</dt>
            <dd><span className="pn-chip">{p.partNumber}</span></dd>
            <div className="status-grupo" role="group" aria-label="Status">
              <span className="status-titulo">Status</span>
              <div>
                <button
                  className={`status-btn ok ${p.ativo ? "marcado" : ""}`}
                  aria-pressed={p.ativo}
                  onClick={() => mudarStatus(true)}
                >
                  Ativo
                </button>
                <button
                  className={`status-btn nao ${!p.ativo ? "marcado" : ""}`}
                  aria-pressed={!p.ativo}
                  onClick={() => mudarStatus(false)}
                >
                  Inativo
                </button>
              </div>
            </div>
          </div>
          <div className="ficha-linha">
            <dt>Descrição:</dt>
            <dd><b>{p.descricao}</b></dd>
          </div>
          <div className="ficha-linha">
            <dt>UM:</dt>
            <dd className="destaque">{p.unidade}{unidade ? ` – ${unidade}` : ""}</dd>
          </div>
          <div className="ficha-linha">
            <dt>Grupo Despesa:</dt>
            <dd className="destaque">{despesa}</dd>
          </div>
          <div className="ficha-linha">
            <dt>Grupo Produto:</dt>
            <dd className="destaque">{grupoProduto ?? "—"}</dd>
          </div>
          <div className="ficha-linha">
            <dt>Grupo Orçamento:</dt>
            <dd className="destaque">{p.grupoOrcamento}{orcamento ? ` – ${orcamento}` : ""}</dd>
          </div>
          {p.observacao && (
            <div className="ficha-linha">
              <dt>Observação:</dt>
              <dd>{p.observacao}</dd>
            </div>
          )}
        </dl>
      </section>
    </>
  );
}

export default function FichaProdutoPage() {
  return (
    <Shell
      migalhas={[
        { nome: "Cadastros", href: "/cadastros" },
        { nome: "Produtos", href: "/cadastros/produtos" },
        { nome: "Ficha" },
      ]}
    >
      <Suspense>
        <Ficha />
      </Suspense>
    </Shell>
  );
}
