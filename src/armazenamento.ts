// Tudo fica no próprio celular (localStorage do app instalado). Nada vai para a internet.

import { useCallback, useState } from "react";
import { VERSAO_FORMATO, type Roteiro } from "./tipos";

const PREFIXO = "paseo.";

function ler<T>(chave: string, inicial: T): T {
  try {
    const salvo = localStorage.getItem(PREFIXO + chave);
    return salvo === null ? inicial : (JSON.parse(salvo) as T);
  } catch {
    return inicial;
  }
}

export function useArmazenado<T>(chave: string, inicial: T): [T, (valor: T) => void] {
  const [valor, setValor] = useState<T>(() => ler(chave, inicial));
  const salvar = useCallback(
    (novo: T) => {
      localStorage.setItem(PREFIXO + chave, JSON.stringify(novo));
      setValor(novo);
    },
    [chave],
  );
  return [valor, salvar];
}

export function apagarTudo(): void {
  for (const chave of Object.keys(localStorage)) {
    if (chave.startsWith(PREFIXO)) localStorage.removeItem(chave);
  }
}

/** Lê o arquivo escolhido e confere se é um roteiro gerado pelo conversor. */
export async function lerArquivoDeRoteiro(arquivo: File): Promise<Roteiro> {
  let dados: unknown;
  try {
    dados = JSON.parse(await arquivo.text());
  } catch {
    throw new Error("O arquivo não é um JSON válido. Escolha o roteiro.json gerado no Mac.");
  }
  const roteiro = dados as Partial<Roteiro> | null;
  if (!roteiro || typeof roteiro !== "object" || !Array.isArray(roteiro.dias) || !Array.isArray(roteiro.checklists)) {
    throw new Error("Este JSON não é um roteiro do Paseo.");
  }
  if (roteiro.formato !== VERSAO_FORMATO) {
    throw new Error(`Este roteiro está no formato ${roteiro.formato}, e o app lê o formato ${VERSAO_FORMATO}. Gere o JSON de novo.`);
  }
  // Pede ao navegador para não apagar os dados do app quando faltar espaço.
  await navigator.storage?.persist?.();
  return roteiro as Roteiro;
}
