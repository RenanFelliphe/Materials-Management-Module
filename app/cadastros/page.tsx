"use client";

import Link from "next/link";
import Shell from "@/components/Shell";
import { useEmBreve } from "@/components/EmBreve";

const OUTROS = [
  { nome: "Fornecedores", desc: "Razão social, CNPJ e contato" },
  { nome: "Equipamentos culturais", desc: "Unidades que solicitam compras" },
  { nome: "Grupos de orçamento", desc: "Códigos usados no part number" },
];

export default function Cadastros() {
  const emBreve = useEmBreve();
  return (
    <Shell migalhas={[{ nome: "Cadastros" }]}>
      <h1 className="titulo">Cadastros</h1>
      <div className="cartoes">
        <Link href="/cadastros/produtos" className="cartao cartao-ativo">
          <h3>Produtos e serviços</h3>
          <p>Cadastro com geração automática do part number</p>
          <span className="selo selo-ok">Disponível</span>
        </Link>
        <Link href="/cadastros/usuarios" className="cartao cartao-ativo">
          <h3>Usuários e permissões</h3>
          <p>Solicitante, aprovador, comprador, recebedor</p>
          <span className="selo selo-ok">Disponível</span>
        </Link>
        {OUTROS.map((o) => (
          <button key={o.nome} className="cartao" onClick={() => emBreve(`Cadastro de ${o.nome.toLowerCase()}`)}>
            <h3>{o.nome}</h3>
            <p>{o.desc}</p>
            <span className="selo">Em breve</span>
          </button>
        ))}
      </div>
    </Shell>
  );
}
