"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Shell from "@/components/Shell";
import { alternarUsuarioAtivo, listarUsuarios, restaurarUsuariosDeExemplo } from "@/lib/db";
import { PERFIS, UNIDADES_ORG } from "@/lib/seed";
import { normalizar } from "@/lib/partNumber";
import type { Usuario } from "@/lib/types";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [busca, setBusca] = useState("");
  const [perfil, setPerfil] = useState("");
  const [mostrarInativos, setMostrarInativos] = useState(false);

  const carregar = () => listarUsuarios().then(setUsuarios);
  useEffect(() => {
    carregar();
  }, []);

  const nomeUnidade = (c: string) => UNIDADES_ORG.find((u) => u.codigo === c)?.nome ?? c;
  const nomePerfil = (c: string) => PERFIS.find((p) => p.codigo === c)?.nome ?? c;

  const filtrados = useMemo(() => {
    const b = normalizar(busca);
    return usuarios.filter(
      (u) =>
        (mostrarInativos || u.ativo) &&
        (!perfil || u.perfis.includes(perfil as Usuario["perfis"][number])) &&
        (!b || normalizar(`${u.nome} ${u.email} ${u.matricula ?? ""}`).includes(b))
    );
  }, [usuarios, busca, perfil, mostrarInativos]);

  return (
    <Shell migalhas={[{ nome: "Cadastros", href: "/cadastros" }, { nome: "Usuários" }]}>
      <div className="cabecalho-pagina">
        <h1 className="titulo">Usuários e permissões</h1>
        <Link href="/cadastros/usuarios/novo" className="btn btn-primario">
          + Novo usuário
        </Link>
      </div>

      <div className="filtros">
        <input className="campo" placeholder="Buscar por nome, e-mail ou matrícula" value={busca} onChange={(e) => setBusca(e.target.value)} />
        <select className="campo" value={perfil} onChange={(e) => setPerfil(e.target.value)}>
          <option value="">Todos os perfis</option>
          {PERFIS.map((p) => (
            <option key={p.codigo} value={p.codigo}>{p.nome}</option>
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
              <th>Nome</th>
              <th>E-mail</th>
              <th>Unidade</th>
              <th>Perfis</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((u) => (
              <tr key={u.id} className={u.ativo ? "" : "inativo"}>
                <td>
                  <b>{u.nome}</b>
                  {u.matricula && <div className="sub">Matrícula {u.matricula}</div>}
                </td>
                <td>{u.email}</td>
                <td>{nomeUnidade(u.unidade)}</td>
                <td>
                  <div className="perfis">
                    {u.perfis.map((p) => (
                      <span key={p} className={`perfil perfil-${p.toLowerCase()}`}>{nomePerfil(p)}</span>
                    ))}
                  </div>
                </td>
                <td>{u.ativo ? <span className="selo selo-ok">Ativo</span> : <span className="selo">Inativo</span>}</td>
                <td>
                  <button className="link" onClick={() => alternarUsuarioAtivo(u.id).then(carregar)}>
                    {u.ativo ? "Inativar" : "Reativar"}
                  </button>
                </td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={6} className="vazio">Nenhum usuário encontrado.</td>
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
            if (confirm("Apagar os usuários locais e voltar aos dados de exemplo?")) restaurarUsuariosDeExemplo().then(carregar);
          }}
        >
          Restaurar dados de exemplo
        </button>
      </div>
    </Shell>
  );
}
