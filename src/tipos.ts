// Formato do roteiro.json. O conversor (scripts/converter.ts) gera, o app lê.

export const VERSAO_FORMATO = 3;

export type Periodo = "manha" | "tarde" | "noite";

export interface Ponto {
  nome: string;
  lat: number;
  lng: number;
  /** Horário escrito no CSV (ex.: "08:00", "J-2h", "noite"). */
  horario: string;
}

/** Lugar de uma linha do "No caminho" (dados/paradas-madri.csv), para a rota passar por ele. */
export interface Parada {
  nome: string;
  lat: number;
  lng: number;
}

export interface LinhaNoCaminho {
  /** Texto em markdown de uma linha. */
  texto: string;
  /** null quando a linha não é um lugar (ex.: o doce típico, as lojas de espadas). */
  parada: Parada | null;
}

export interface Detalhe {
  /** Texto em markdown de uma linha. */
  texto: string;
  /** Sub-itens em markdown, se houver. */
  sub: string[];
}

export interface Item {
  id: string;
  /** "HH:MM" ou null quando o horário não é fixo. */
  inicio: string | null;
  fim: string | null;
  /** Minutos antes do jogo (ex.: 150 para "J − 2h30"; 0 para "J"). */
  minutosAntesDoJogo: number | null;
  /** Prefixo "~" no horário do markdown. */
  aproximado: boolean;
  titulo: string;
  /** Resto da linha depois do título, em markdown. */
  complemento: string;
  detalhes: Detalhe[];
  noCaminho: LinhaNoCaminho[];
  pontos: Ponto[];
}

export interface BlocoPeriodo {
  periodo: Periodo;
  itens: Item[];
  /** Dicas e avisos escritos dentro deste período no markdown. */
  notas: string[];
}

export interface Dia {
  /** "AAAA-MM-DD". */
  data: string;
  diaSemana: string;
  titulo: string;
  resumo: string;
  periodos: BlocoPeriodo[];
  /** Todos os pontos do CSV deste dia. */
  pontos: Ponto[];
}

export interface ItemChecklist {
  id: string;
  texto: string;
  detalhe: string;
  feitoNoArquivo: boolean;
}

export interface GrupoChecklist {
  titulo: string;
  itens: ItemChecklist[];
}

export interface ListaChecklist {
  titulo: string;
  nota: string;
  grupos: GrupoChecklist[];
}

export interface Roteiro {
  formato: number;
  /** Data e hora em que o JSON foi gerado (ISO). */
  geradoEm: string;
  titulo: string;
  fuso: string;
  dias: Dia[];
  checklists: ListaChecklist[];
}
