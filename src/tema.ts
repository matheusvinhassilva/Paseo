import type { Dia } from "./tipos";

export interface Tema {
  cidade: string;
  cor: string;
}

// Cada cidade tem a sua cor: o vermelho de Madri, o ocre de Toledo, o roxo-pedra de Segóvia e o azul-granito de Ávila.
const MADRI: Tema = { cidade: "Madri", cor: "#a6192e" };
const BATE_VOLTAS: Array<{ chave: string; tema: Tema }> = [
  { chave: "toledo", tema: { cidade: "Toledo", cor: "#b5650d" } },
  { chave: "segovia", tema: { cidade: "Segóvia", cor: "#5d4588" } },
  { chave: "avila", tema: { cidade: "Ávila", cor: "#29607e" } },
];

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export function temaDoDia(dia: Dia): Tema {
  const titulo = normalizar(dia.titulo);
  return BATE_VOLTAS.find((b) => titulo.includes(b.chave))?.tema ?? MADRI;
}

export const TEMA_PADRAO = MADRI;

/** Aniversário do Matheus (mês-dia). */
const ANIVERSARIO = "01-24";

export function ehAniversario(data: string): boolean {
  return data.slice(5) === ANIVERSARIO;
}

/** Item do jogo do Real Madrid (o próprio jogo, não a chegada ou o catering). */
export function ehJogo(titulo: string): boolean {
  return /real madrid/i.test(titulo);
}

/** Dia que tem o jogo do Real Madrid no roteiro. */
export function ehDiaDeJogo(dia: Dia): boolean {
  return dia.periodos.some((p) => p.itens.some((i) => ehJogo(i.titulo)));
}

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function mesCurto(data: string): string {
  return MESES[Number(data.slice(5, 7)) - 1];
}

/** "¡Buenos días!", "¡Buenas tardes!" ou "¡Buenas noches!" pelo horário de Madri. */
export function saudacao(minutos: number, data: string): string {
  if (ehAniversario(data)) return "¡Feliz cumpleaños, Matheus! 🎂";
  if (minutos >= 5 * 60 && minutos < 14 * 60) return "¡Buenos días!";
  if (minutos >= 14 * 60 && minutos < 21 * 60) return "¡Buenas tardes!";
  return "¡Buenas noches!";
}
