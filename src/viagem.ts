import { createContext, useContext, useEffect, useState } from "react";
import type { Roteiro } from "./tipos";

export interface Viagem {
  roteiro: Roteiro;
}

const Contexto = createContext<Viagem | null>(null);

export const ProvedorViagem = Contexto.Provider;

export function useViagem(): Viagem {
  const viagem = useContext(Contexto);
  if (!viagem) throw new Error("useViagem fora do ProvedorViagem");
  return viagem;
}

// Navegação pelo endereço (#/dias, #/dia/2027-01-20...): o botão Voltar do Android funciona.

export type Rota =
  | { tela: "hoje" }
  | { tela: "dias" }
  | { tela: "dia"; data: string }
  | { tela: "checklist" }  | { tela: "ajustes" };

function lerRota(): Rota {
  const [tela, parametro] = location.hash.replace(/^#\/?/, "").split("/");
  if (tela === "dia" && parametro) return { tela: "dia", data: parametro };
  if (tela === "dias" || tela === "checklist" || tela === "ajustes") return { tela };
  return { tela: "hoje" };
}

export function useRota(): Rota {
  const [rota, setRota] = useState(lerRota);
  useEffect(() => {
    const mudar = () => {
      setRota(lerRota());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", mudar);
    return () => window.removeEventListener("hashchange", mudar);
  }, []);
  return rota;
}

export function irPara(hash: string): void {
  location.hash = hash;
}
