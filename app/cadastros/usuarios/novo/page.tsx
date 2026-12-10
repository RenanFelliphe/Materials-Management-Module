"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Shell from "@/components/Shell";
import { criarUsuario, listarPerfis, listarUnidadesOrg } from "@/lib/db";
import type { Perfil, Unidade, Usuario } from "@/lib/types";

type OpcaoPerfil = { codigo: Perfil; nome: string; desc: string };
const VAZIO = { nome: "", email: "", matricula: "", unidade: "", perfis: [] as Perfil[] };

export default function NovoUsuario() {
  const [form, setForm] = useState(VAZIO);
  const [perfis, setPerfis] = useState<OpcaoPerfil[]>([]);
  const [unidades, setUnidades] = useState<Unidade[]>([]);
  const [erro, setErro] = useState("");
  const [criado, setCriado] = useState<Usuario | null>(null);

  useEffect(() => {
    listarPerfis().then(setPerfis);
    listarUnidadesOrg().then(setUnidades);
  }, []);

  const set = (campo: "nome" | "email" | "matricula" | "unidade", valor: string) => {
    setErro("");
    setForm((f) => ({ ...f, [campo]: valor }));
  };

  const alternarPerfil = (p: Perfil) => {
    setErro("");
    setForm((f) => ({ ...f, perfis: f.perfis.includes(p) ? f.perfis.filter((x) => x !== p) : [...f.perfis, p] }));
  };

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    try {
      setCriado(await criarUsuario(form));
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível salvar.");
    }
  }

  return (
    <Shell
      migalhas={[
        { nome: "Cadastros", href: "/cadastros" },
        { nome: "Usuários", href: "/cadastros/usuarios" },
        { nome: "Novo" },
      ]}
    >
      <h1 className="titulo">Novo usuário</h1>

      {criado ? (
        <section className="sucesso">
          <p className="sucesso-rotulo">Usuário cadastrado com sucesso</p>
          <p style={{ fontSize: 22, margin: "10px 0 4px" }}><b>{criado.nome}</b></p>
          <p style={{ margin: 0 }}>{criado.email}</p>
          <div className="acoes-form" style={{ marginTop: 18 }}>
            <button className="btn btn-primario" onClick={() => { setCriado(null); setForm(VAZIO); }}>+ Cadastrar outro</button>
            <Link href="/cadastros/usuarios" className="btn">Ver lista de usuários</Link>
          </div>
        </section>
      ) : (
        <form className="formulario" style={{ maxWidth: 640 }} onSubmit={salvar} noValidate>
          <label className="rotulo">
            Nome completo *
            <input className="campo" value={form.nome} onChange={(e) => set("nome", e.target.value)} maxLength={100} />
          </label>

          <div className="linha-2">
            <label className="rotulo">
              E-mail *
              <input
                className="campo"
                type="email"
                placeholder="usado para enviar o romaneio"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
              />
            </label>
            <label className="rotulo">
              Matrícula
              <input className="campo" value={form.matricula} onChange={(e) => set("matricula", e.target.value)} maxLength={20} />
            </label>
          </div>

          <label className="rotulo">
            Unidade *
            <select className="campo" value={form.unidade} onChange={(e) => set("unidade", e.target.value)}>
              <option value="">Selecione…</option>
              {unidades.map((u) => (
                <option key={u.codigo} value={u.codigo}>{u.nome}</option>
              ))}
            </select>
          </label>

          <fieldset className="grupo-perfis">
            <legend>Perfis de acesso *</legend>
            {perfis.map((p) => (
              <label key={p.codigo} className={`opcao-perfil ${form.perfis.includes(p.codigo) ? "marcado" : ""}`}>
                <input type="checkbox" checked={form.perfis.includes(p.codigo)} onChange={() => alternarPerfil(p.codigo)} />
                <span>
                  <b>{p.nome}</b>
                  <small>{p.desc}</small>
                </span>
              </label>
            ))}
          </fieldset>

          {erro && <p className="erro">{erro}</p>}

          <div className="acoes-form">
            <button type="submit" className="btn btn-primario">Salvar usuário</button>
            <Link href="/cadastros/usuarios" className="btn">Cancelar</Link>
          </div>
        </form>
      )}
    </Shell>
  );
}
