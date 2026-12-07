import { useEffect, useState } from "react";
import type { Item } from "./tipos";

export interface Instante {
  /** "AAAA-MM-DD" no fuso da viagem. */
  data: string;
  /** Minutos desde a meia-noite no fuso da viagem. */
  minutos: number;
}

/**
 * Data e hora no fuso da viagem, mesmo com o celular ainda no horário do Brasil.
 * Para testar, abra o app com ?agora=2027-01-19T09:40 no endereço.
 */
export function agora(fuso: string): Instante {
  const simulado = new URLSearchParams(location.search).get("agora")?.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}):(\d{2}))?$/);
  if (simulado) {
    return { data: simulado[1], minutos: simulado[2] ? Number(simulado[2]) * 60 + Number(simulado[3]) : 0 };
  }
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: fuso,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return { data: `${partes.year}-${partes.month}-${partes.day}`, minutos: Number(partes.hour) * 60 + Number(partes.minute) };
}

/** Relógio que se atualiza a cada 30 segundos e quando o app volta para a frente. */
export function useAgora(fuso: string): Instante {
  const [instante, setInstante] = useState(() => agora(fuso));
  useEffect(() => {
    const atualizar = () => setInstante(agora(fuso));
    const relogio = setInterval(atualizar, 30_000);
    document.addEventListener("visibilitychange", atualizar);
    return () => {
      clearInterval(relogio);
      document.removeEventListener("visibilitychange", atualizar);
    };
  }, [fuso]);
  return instante;
}

export function emMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function diasEntre(de: string, ate: string): number {
  return Math.round((Date.parse(`${ate}T00:00:00Z`) - Date.parse(`${de}T00:00:00Z`)) / 86_400_000);
}

export function dataCurta(data: string): string {
  return `${data.slice(8)}/${data.slice(5, 7)}`;
}

/** "Ter, 19/01 · Dia 1 de 10" */
export function sobreODia(diaSemana: string, data: string, numero: number, total: number): string {
  return `${diaSemana.charAt(0).toUpperCase()}${diaSemana.slice(1)}, ${dataCurta(data)} · Dia ${numero} de ${total}`;
}

export function falta(minutos: number): string {
  if (minutos < 60) return `em ${minutos} min`;
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m ? `em ${h}h${String(m).padStart(2, "0")}` : `em ${h}h`;
}

function rotuloJogo(minutosAntes: number): string {
  if (minutosAntes === 0) return "Jogo";
  const h = Math.floor(minutosAntes / 60);
  const m = minutosAntes % 60;
  return `J − ${h ? `${h}h` : ""}${m ? (h ? String(m).padStart(2, "0") : `${m} min`) : ""}`;
}

/** Horário como aparece na lista: "08:00", "14:00–16:00", "~21:00" ou "J − 2h30". */
export function rotuloHora(item: Item): string {
  if (item.inicio) return `${item.aproximado ? "~" : ""}${item.inicio}${item.fim ? `–${item.fim}` : ""}`;
  if (item.minutosAntesDoJogo !== null) return rotuloJogo(item.minutosAntesDoJogo);
  return "";
}
