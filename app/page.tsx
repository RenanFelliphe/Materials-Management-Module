"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { useEmBreve } from "@/components/EmBreve";
import { LuArchive, LuTimer } from "react-icons/lu";

export default function Home() {
  const emBreve = useEmBreve();
  const router = useRouter();

  return (
    <Shell migalhas={[{ nome: "Visão Geral" }]}>
      <div className="home-grid">
        <div className="coluna">
          <Link href="/cadastros/produtos/novo" className="acao">
            (+) NOVO CADASTRO
          </Link>
          <button className="acao" onClick={() => emBreve("Nova solicitação de compras")}>
            (+) NOVA SOLICITAÇÃO DE COMPRAS
          </button>
          <button className="acao" onClick={() => emBreve("Novo romaneio")}>
            (+) NOVO ROMANEIO
          </button>

          <section className="painel">
            <div className="painel-topo">
              <span className="painel-icone" aria-hidden><LuArchive /></span>
              <div>
                <h3>Cadastros</h3>
                <small>Consultas rápidas</small>
              </div>
            </div>
            <ul className="painel-lista">
              <li><button onClick={() => router.push("/cadastros/produtos?tipo=M")}>Materiais Cadastrados</button></li>
              <li><button onClick={() => router.push("/cadastros/produtos?tipo=S")}>Serviços Cadastrados</button></li>
              <li><button onClick={() => emBreve("Fornecedores cadastrados")}>Fornecedores Cadastrados</button></li>
              <li><button onClick={() => emBreve("Orçamento disponível")}>Orçamento Disponível</button></li>
            </ul>
          </section>
        </div>

        <div className="coluna">
          <button className="acao" onClick={() => emBreve("Registrar recebimento físico")}>
            (+) REGISTRAR RECEBIMENTO FÍSICO
          </button>
          <button className="acao" onClick={() => emBreve("Registrar ocorrências ou avarias")}>
            (+) REGISTRAR OCORRÊNCIAS OU AVARIAS
          </button>

          <section className="painel">
            <div className="painel-topo">
              <span className="painel-icone" aria-hidden><LuTimer /></span>
              <div>
                <h3>SLA</h3>
                <small>Follow-up e Observações</small>
              </div>
            </div>
            <ul className="painel-lista">
              {["Prazo de Aprovação", "Prazo de Entrega", "Gestão de Atrasos", "Gestão de Ativo"].map((i) => (
                <li key={i}><button onClick={() => emBreve(i)}>{i}</button></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Shell>
  );
}
