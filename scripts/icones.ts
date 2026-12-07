// Gera os ícones PNG do app (sem dependências): fundo vermelho com um sol dourado (as cores da Espanha).
// Uso: node scripts/icones.ts

import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const FUNDO = [0xa6, 0x19, 0x2e];
const FRENTE = [0xf1, 0xbf, 0x00];

function crc32(dados: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of dados) {
    crc ^= byte;
    for (let k = 0; k < 8; k++) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function bloco(tipo: string, dados: Buffer): Buffer {
  const tamanho = Buffer.alloc(4);
  tamanho.writeUInt32BE(dados.length);
  const corpo = Buffer.concat([Buffer.from(tipo, "ascii"), dados]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(corpo));
  return Buffer.concat([tamanho, corpo, crc]);
}

/** true quando o ponto (em coordenadas 0–1) está no desenho: um sol com 12 raios, dentro da área segura do ícone. */
function naFrente(x: number, y: number): boolean {
  const dx = x - 0.5;
  const dy = y - 0.5;
  const d = Math.hypot(dx, dy);
  if (d <= 0.15) return true;
  const angulo = Math.atan2(dy, dx);
  const raio = Math.abs(((angulo / (Math.PI * 2)) * 12) % 1);
  const noRaio = Math.min(raio, 1 - raio) < 0.16;
  return noRaio && d >= 0.2 && d <= 0.31;
}

function png(lado: number): Buffer {
  const amostras = 4;
  const linhas: Buffer[] = [];
  for (let y = 0; y < lado; y++) {
    const linha = Buffer.alloc(1 + lado * 3);
    for (let x = 0; x < lado; x++) {
      let dentro = 0;
      for (let sy = 0; sy < amostras; sy++) {
        for (let sx = 0; sx < amostras; sx++) {
          if (naFrente((x + (sx + 0.5) / amostras) / lado, (y + (sy + 0.5) / amostras) / lado)) dentro++;
        }
      }
      const t = dentro / (amostras * amostras);
      for (let c = 0; c < 3; c++) linha[1 + x * 3 + c] = Math.round(FUNDO[c] * (1 - t) + FRENTE[c] * t);
    }
    linhas.push(linha);
  }
  const cabecalho = Buffer.alloc(13);
  cabecalho.writeUInt32BE(lado, 0);
  cabecalho.writeUInt32BE(lado, 4);
  cabecalho.set([8, 2, 0, 0, 0], 8); // 8 bits, RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    bloco("IHDR", cabecalho),
    bloco("IDAT", deflateSync(Buffer.concat(linhas))),
    bloco("IEND", Buffer.alloc(0)),
  ]);
}

for (const [arquivo, lado] of [
  ["public/icone-192.png", 192],
  ["public/icone-512.png", 512],
  ["public/apple-touch-icon.png", 180],
] as const) {
  writeFileSync(arquivo, png(lado));
  console.log(`Gerado ${arquivo}`);
}
