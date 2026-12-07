import type { EstadoItem } from "./componentes";
import { emMinutos, type Instante } from "./tempo";
import type { Dia, Item, Periodo } from "./tipos";

interface ItemComHora {
  item: Item;
  periodo: Periodo;
  inicio: number;
}

export interface Agenda {
  atual: ItemComHora | null;
  proximo: ItemComHora | null;
  estados: Map<string, EstadoItem>;
}

/** O que está acontecendo agora e o que vem depois, para um dia que é hoje. Itens sem horário fixo ficam de fora. */
export function agendaDoDia(dia: Dia, instante: Instante): Agenda {
  const comHora = dia.periodos
    .flatMap((p) => p.itens.filter((item) => item.inicio).map((item) => ({ item, periodo: p.periodo, inicio: emMinutos(item.inicio!) })))
    .sort((a, b) => a.inicio - b.inicio);

  const atual = comHora.filter((x) => x.inicio <= instante.minutos).at(-1) ?? null;
  const proximo = comHora.find((x) => x.inicio > instante.minutos) ?? null;

  const estados = new Map<string, EstadoItem>();
  for (const x of comHora) {
    if (atual && x.inicio < atual.inicio) estados.set(x.item.id, "passou");
  }
  if (atual) estados.set(atual.item.id, "agora");
  if (proximo) estados.set(proximo.item.id, "proximo");
  return { atual, proximo, estados };
}
