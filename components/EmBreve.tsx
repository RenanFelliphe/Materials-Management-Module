"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LuHourglass } from "react-icons/lu";

type Ctx = { emBreve: (nome: string) => void };
const EmBreveContext = createContext<Ctx>({ emBreve: () => {} });

export function useEmBreve() {
  return useContext(EmBreveContext).emBreve;
}

export function EmBreveProvider({ children }: { children: React.ReactNode }) {
  const [nome, setNome] = useState<string | null>(null);
  const emBreve = useCallback((n: string) => setNome(n), []);

  useEffect(() => {
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setNome(null);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, []);

  return (
    <EmBreveContext.Provider value={{ emBreve }}>
      {children}
      {nome && (
        <div className="modal-fundo" onClick={() => setNome(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icone" aria-hidden><LuHourglass /></div>
            <h2>Em breve</h2>
            <p>
              <strong>{nome}</strong> ainda está em desenvolvimento e estará disponível nas próximas versões.
            </p>
            <button className="btn btn-primario" onClick={() => setNome(null)} autoFocus>
              Entendi
            </button>
          </div>
        </div>
      )}
    </EmBreveContext.Provider>
  );
}
