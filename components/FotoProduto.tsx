"use client";

import { useRef, useState } from "react";
import { LuImage } from "react-icons/lu";

const LADO_MAX = 480; // px — suficiente para a ficha e leve para o banco local
const TAMANHO_MAX = 10 * 1024 * 1024; // arquivo original aceito: até 10 MB

// Reduz a foto e devolve como data URL JPEG
function reduzir(arquivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      const escala = Math.min(1, LADO_MAX / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * escala);
      canvas.height = Math.round(img.height * escala);
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#fff"; // fundo branco para PNG transparente
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Não foi possível ler a imagem."));
    };
    img.src = url;
  });
}

type Props = {
  valor?: string;
  onChange: (imagem: string | undefined) => void | Promise<void>;
};

export default function FotoProduto({ valor, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [erro, setErro] = useState("");

  async function escolher(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!arquivo) return;
    setErro("");
    if (!arquivo.type.startsWith("image/")) return setErro("Escolha um arquivo de imagem.");
    if (arquivo.size > TAMANHO_MAX) return setErro("Imagem muito grande (máx. 10 MB).");
    try {
      await onChange(await reduzir(arquivo));
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível salvar a imagem.");
    }
  }

  async function remover() {
    setErro("");
    try {
      await onChange(undefined);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível remover a imagem.");
    }
  }

  return (
    <div className="foto-produto">
      <span className="foto-titulo">Foto do Produto</span>
      <div className="foto-caixa">
        {valor ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={valor} alt="Foto do produto" />
        ) : (
          <span className="foto-vazia">
            <LuImage aria-hidden />
            Sem foto
          </span>
        )}
      </div>
      <div className="foto-acoes">
        <button type="button" className="btn" onClick={() => input.current?.click()}>
          Inserir
        </button>
        <button type="button" className="btn" onClick={remover} disabled={!valor}>
          Remover
        </button>
      </div>
      {erro && <p className="erro">{erro}</p>}
      <input ref={input} type="file" accept="image/*" hidden onChange={escolher} />
    </div>
  );
}
