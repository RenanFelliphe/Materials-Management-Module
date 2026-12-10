"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useEmBreve } from "./EmBreve";

const MENU = [
  { n: 1, nome: "Cadastros", href: "/cadastros" },
  { n: 2, nome: "Solicitações de Compras" },
  { n: 3, nome: "Romaneios" },
  { n: 4, nome: "Recebimentos" },
  { n: 5, nome: "Relatórios" },
];

export type Migalha = { nome: string; href?: string };

export default function Shell({ migalhas, children }: { migalhas: Migalha[]; children: React.ReactNode }) {
  const emBreve = useEmBreve();
  const path = usePathname();
  const [logoOk, setLogoOk] = useState(false);

  // Só mostra a imagem se public/logo.png existir; senão fica o logo em texto
  useEffect(() => {
    const img = new Image();
    img.onload = () => setLogoOk(true);
    img.src = "/logo.png";
  }, []);

  return (
    <div className="app">
      <header className="topo">
        <Link href="/" className="logo-area" aria-label="Início">
          {logoOk ? (
            // Coloque o logo oficial em public/logo.png
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/logo.png" alt="Grupo Energisa" />
          ) : (
            <span className="logo-texto">
              <small>GRUPO</small>energisa
            </span>
          )}
        </Link>
        <div className="topo-centro">
          <nav className="migalhas" aria-label="Caminho">
            <Link href="/">Gestão Cultural</Link>
            <span>&gt;</span>
            <Link href="/">Suprimentos</Link>
            {migalhas.map((m) => (
              <span key={m.nome} className="migalha-item">
                <span>&gt;</span>
                {m.href ? <Link href={m.href}>{m.nome}</Link> : <b>{m.nome}</b>}
              </span>
            ))}
          </nav>
          <div className="usuario">
            <button className="sino" aria-label="Notificações" onClick={() => emBreve("Notificações")}>
              🔔<span className="ponto" />
            </button>
            <div className="avatar" aria-hidden>CA</div>
            <div className="usuario-info">
              <b>Carlos Alberto</b>
              <small>Corporativo</small>
            </div>
          </div>
        </div>
      </header>

      <aside className="lateral">
        <ul>
          {MENU.map((m) => (
            <li key={m.n}>
              {m.href ? (
                <Link href={m.href} className={path.startsWith(m.href) ? "ativo" : ""}>
                  {m.n}. {m.nome}
                </Link>
              ) : (
                <button onClick={() => emBreve(m.nome)}>
                  {m.n}. {m.nome}
                </button>
              )}
            </li>
          ))}
          <li className="separado">
            <button onClick={() => emBreve("Configurações")}>6. Configurações</button>
          </li>
        </ul>
      </aside>

      <main className="conteudo">{children}</main>
    </div>
  );
}
