import type { Ponto } from "./tipos";

/** Rota da posição atual até o ponto, no Google Maps. */
export function urlRota(ponto: Ponto): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${ponto.lat},${ponto.lng}`;
}
