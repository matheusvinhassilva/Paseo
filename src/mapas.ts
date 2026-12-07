import type { Parada, Ponto } from "./tipos";

const coordenadas = (lugar: Parada | Ponto) => `${lugar.lat},${lugar.lng}`;

/** Rota da posição atual até o ponto, no Google Maps. */
export function urlRota(ponto: Ponto): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${coordenadas(ponto)}`;
}

/** O Google Maps aceita até 9 paradas no meio do caminho. */
const MAXIMO_DE_PARADAS = 9;

/** Rota a pé da posição atual até o destino, passando pelas paradas na ordem do roteiro. */
export function urlRotaPeloCaminho(destino: Parada | Ponto, paradas: Parada[]): string {
  const meio = paradas
    .filter((p) => coordenadas(p) !== coordenadas(destino))
    .slice(0, MAXIMO_DE_PARADAS)
    .map(coordenadas)
    .join("|");
  return `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${coordenadas(destino)}&waypoints=${encodeURIComponent(meio)}`;
}
