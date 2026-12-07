// Converte o roteiro (markdown) e os pontos (CSV) no roteiro.json que o app importa.
// Uso: node scripts/converter.ts <roteiro.md> <pontos.csv> <saida.json>

import { readFileSync, writeFileSync } from "node:fs";
import {
  VERSAO_FORMATO,
  type BlocoPeriodo,
  type Detalhe,
  type Dia,
  type GrupoChecklist,
  type Item,
  type ListaChecklist,
  type Periodo,
  type Parada,
  type Ponto,
  type Roteiro,
} from "../src/tipos.ts";

interface Secao {
  titulo: string;
  linhas: string[];
}

interface PontoCsv extends Ponto {
  data: string;
}

const PERIODOS: Record<string, Periodo> = { manhã: "manha", manha: "manha", tarde: "tarde", noite: "noite" };

// ---------- utilitários ----------

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function slug(texto: string): string {
  return normalizar(texto).replace(/ /g, "-").slice(0, 60);
}

function desescapar(texto: string): string {
  return texto.replace(/\\([~*_\[\]()#\\-])/g, "$1");
}

function hora(texto: string): string {
  const [h, m] = texto.split(":");
  return `${h.padStart(2, "0")}:${m}`;
}

function idUnico(base: string, usados: Set<string>): string {
  let id = base;
  for (let n = 2; usados.has(id); n++) id = `${base}-${n}`;
  usados.add(id);
  return id;
}

function separarSecoes(linhas: string[], marcador: string): { antes: string[]; secoes: Secao[] } {
  const antes: string[] = [];
  const secoes: Secao[] = [];
  for (const linha of linhas) {
    if (linha.startsWith(marcador)) {
      secoes.push({ titulo: linha.slice(marcador.length).trim(), linhas: [] });
    } else if (secoes.length) {
      secoes[secoes.length - 1].linhas.push(linha);
    } else {
      antes.push(linha);
    }
  }
  return { antes, secoes };
}

function paragrafos(linhas: string[]): string[] {
  return linhas
    .join("\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

// ---------- CSV ----------

function lerCsv(texto: string): string[][] {
  const linhas: string[][] = [];
  for (const linha of texto.split(/\r?\n/)) {
    if (!linha.trim()) continue;
    const campos: string[] = [];
    let atual = "";
    let aspas = false;
    for (let i = 0; i < linha.length; i++) {
      const c = linha[i];
      if (aspas) {
        if (c === '"' && linha[i + 1] === '"') {
          atual += '"';
          i++;
        } else if (c === '"') {
          aspas = false;
        } else {
          atual += c;
        }
      } else if (c === '"') {
        aspas = true;
      } else if (c === ",") {
        campos.push(atual);
        atual = "";
      } else {
        atual += c;
      }
    }
    campos.push(atual);
    linhas.push(campos);
  }
  return linhas;
}

function lerPontos(texto: string): PontoCsv[] {
  const [cabecalho, ...linhas] = lerCsv(texto);
  const col = (nome: string) => {
    const i = cabecalho.indexOf(nome);
    if (i < 0) throw new Error(`CSV sem a coluna "${nome}"`);
    return i;
  };
  const [cData, cHorario, cNome, cLat, cLng] = ["data", "horario", "nome", "latitude", "longitude"].map(col);
  return linhas.map((campos, n) => {
    const [d, m, a] = campos[cData].split("/");
    const lat = Number(campos[cLat]);
    const lng = Number(campos[cLng]);
    if (!a || Number.isNaN(lat) || Number.isNaN(lng)) {
      throw new Error(`CSV, linha ${n + 2}: data ou coordenadas inválidas`);
    }
    return { data: `${a}-${m}-${d}`, horario: campos[cHorario].trim(), nome: campos[cNome].trim(), lat, lng };
  });
}

interface ParadaCsv extends Parada {
  chave: string;
}

/** Paradas do "No caminho": a chave é o primeiro termo em negrito da linha, como está no markdown. */
function lerParadas(texto: string): ParadaCsv[] {
  const [cabecalho, ...linhas] = lerCsv(texto);
  const col = (nome: string) => {
    const i = cabecalho.indexOf(nome);
    if (i < 0) throw new Error(`CSV de paradas sem a coluna "${nome}"`);
    return i;
  };
  const [cChave, cNome, cLat, cLng] = ["chave", "nome", "latitude", "longitude"].map(col);
  return linhas.map((campos, n) => {
    const lat = Number(campos[cLat]);
    const lng = Number(campos[cLng]);
    if (!campos[cChave]?.trim() || Number.isNaN(lat) || Number.isNaN(lng)) {
      throw new Error(`CSV de paradas, linha ${n + 2}: chave ou coordenadas inválidas`);
    }
    return { chave: campos[cChave].trim(), nome: campos[cNome].trim(), lat, lng };
  });
}

// ---------- itens do dia ----------

function lerCabecalhoItem(texto: string, data: string, usados: Set<string>): Item {
  const negrito = texto.match(/^\*\*(.+?)\*\*(.*)$/);
  let cabeca = desescapar(negrito ? negrito[1] : texto).trim();
  let complemento = negrito ? negrito[2] : "";
  let inicio: string | null = null;
  let fim: string | null = null;
  let minutosAntesDoJogo: number | null = null;
  let aproximado = false;

  const horario = cabeca.match(/^(~)?(\d{1,2}:\d{2})(?:\s*[–-]\s*(\d{1,2}:\d{2}))?\s*:?\s*(.*)$/);
  const jogo = cabeca.match(/^J(?:\s*[−–-]\s*(?:(\d+)\s*h\s*(\d+)?|(\d+)\s*min))?\s*:\s*(.*)$/);
  if (horario) {
    aproximado = Boolean(horario[1]);
    inicio = hora(horario[2]);
    fim = horario[3] ? hora(horario[3]) : null;
    cabeca = horario[4];
  } else if (jogo) {
    minutosAntesDoJogo = jogo[3] ? Number(jogo[3]) : Number(jogo[1] ?? 0) * 60 + Number(jogo[2] ?? 0);
    cabeca = jogo[4];
  }

  const titulo = cabeca.replace(/[\s:.,]+$/, "").trim();
  complemento = complemento.trim().replace(/^[,:]\s*/, "");
  return {
    id: idUnico(`${data}-${slug(titulo)}`, usados),
    inicio,
    fim,
    minutosAntesDoJogo,
    aproximado,
    titulo,
    complemento,
    detalhes: [],
    noCaminho: [],
    pontos: [],
  };
}

function lerPeriodo(linhas: string[], data: string, usados: Set<string>, notas: string[]): Item[] {
  const itens: Item[] = [];
  let item: Item | null = null;
  let detalhe: Detalhe | null = null;
  let emNoCaminho = false;
  const soltas: string[] = [];

  for (const linha of linhas) {
    const bullet = linha.match(/^(\s*)- (.*)$/);
    if (!bullet) {
      if (!linha.trim()) {
        if (soltas.length) notas.push(soltas.splice(0).join("\n"));
        continue;
      }
      if (/^\s{2,}/.test(linha) && item) {
        // Continuação de um bullet (texto recuado sem "- ").
        const alvo = detalhe ?? item;
        if ("texto" in alvo) alvo.texto += ` ${linha.trim()}`;
        else alvo.complemento += ` ${linha.trim()}`;
      } else {
        soltas.push(linha.trim());
      }
      continue;
    }

    const nivel = Math.floor(bullet[1].length / 2);
    const texto = bullet[2].trim();
    if (nivel === 0) {
      item = lerCabecalhoItem(texto, data, usados);
      itens.push(item);
      detalhe = null;
      emNoCaminho = false;
    } else if (!item) {
      soltas.push(texto);
    } else if (nivel === 1) {
      const rotuloNoCaminho = texto.match(/^\*\*No caminho[^*]*\*\*\s*(.*)$/);
      if (rotuloNoCaminho) {
        emNoCaminho = true;
        detalhe = null;
        if (rotuloNoCaminho[1]) item.noCaminho.push({ texto: rotuloNoCaminho[1], parada: null });
      } else {
        emNoCaminho = false;
        detalhe = { texto, sub: [] };
        item.detalhes.push(detalhe);
      }
    } else if (emNoCaminho) {
      item.noCaminho.push({ texto, parada: null });
    } else if (detalhe) {
      detalhe.sub.push(texto);
    } else {
      item.detalhes.push({ texto, sub: [] });
    }
  }
  if (soltas.length) notas.push(soltas.join("\n"));
  return itens;
}

function lerDia(secao: Secao, ano: string, usados: Set<string>): Dia {
  const cabecalho = secao.titulo.match(/^(\d{2})\/(\d{2})\s*\(([^)]+)\)\s*[—–-]\s*(.+)$/);
  if (!cabecalho) throw new Error(`Cabeçalho de dia fora do padrão "### DD/MM (dia) — Título": "${secao.titulo}"`);
  const data = `${ano}-${cabecalho[2]}-${cabecalho[1]}`;
  const { antes, secoes } = separarSecoes(secao.linhas, "#### ");

  // Os links de "Mapas do dia" ficam de fora: cada item já tem o botão "Ir".
  const [resumo] = paragrafos(antes).join("\n\n").split("**Mapas do dia:**");

  const periodos: BlocoPeriodo[] = secoes.map((s) => {
    const periodo = PERIODOS[normalizar(s.titulo)] ?? PERIODOS[s.titulo.toLowerCase()];
    if (!periodo) throw new Error(`${data}: período desconhecido "#### ${s.titulo}" (use Manhã, Tarde ou Noite)`);
    const notas: string[] = [];
    return { periodo, itens: lerPeriodo(s.linhas, data, usados, notas), notas };
  });

  return {
    data,
    diaSemana: cabecalho[3],
    titulo: cabecalho[4].trim(),
    resumo: resumo.trim(),
    periodos,
    pontos: [],
  };
}

// ---------- checklist ----------

function lerChecklist(secao: Secao): ListaChecklist {
  const grupos: GrupoChecklist[] = [];
  const nota: string[] = [];
  const usados = new Set<string>();
  let grupo: GrupoChecklist | null = null;
  let ultimo: { detalhe: string } | null = null;

  for (const linha of secao.linhas) {
    const titulo = linha.match(/^\*\*(.+)\*\*\s*$/);
    const item = linha.match(/^- \[( |x|X)\] (.*)$/);
    if (titulo) {
      grupo = { titulo: desescapar(titulo[1]), itens: [] };
      grupos.push(grupo);
      ultimo = null;
    } else if (item) {
      if (!grupo) {
        grupo = { titulo: "", itens: [] };
        grupos.push(grupo);
      }
      const texto = item[2].trim();
      const novo = {
        id: idUnico(slug(`${secao.titulo} ${grupo.titulo} ${texto}`), usados),
        texto,
        detalhe: "",
        feitoNoArquivo: item[1] !== " ",
      };
      grupo.itens.push(novo);
      ultimo = novo;
    } else if (/^\s{2,}\S/.test(linha) && ultimo) {
      ultimo.detalhe = `${ultimo.detalhe} ${linha.trim()}`.trim();
    } else if (linha.trim() && !grupos.length) {
      nota.push(linha);
    }
  }
  return { titulo: secao.titulo, nota: paragrafos(nota).join("\n\n"), grupos };
}

// ---------- pontos ↔ itens ----------

function minutosDoCsv(horario: string): number | null {
  const m = horario.match(/^J(?:\s*-\s*(?:(\d+)h(\d+)?|(\d+)\s*min))?$/i);
  if (!m) return null;
  return m[3] ? Number(m[3]) : Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0);
}

function emMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function termosEmNegrito(item: Item): string[] {
  const textos = [item.complemento, ...item.noCaminho.map((l) => l.texto), ...item.detalhes.flatMap((d) => [d.texto, ...d.sub])];
  return textos
    .flatMap((t) => [...t.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => normalizar(desescapar(m[1]))))
    .filter((t) => t.length >= 5);
}

/** Acha o item do dia a que um ponto do CSV pertence. "exato" diz se casou por horário ou nome. */
function acharItem(ponto: Ponto, periodos: BlocoPeriodo[]): { item: Item; exato: boolean } | null {
  const itens = periodos.flatMap((p) => p.itens);
  const horaFixa = /^\d{1,2}:\d{2}$/.test(ponto.horario) ? hora(ponto.horario) : null;
  const antesDoJogo = minutosDoCsv(ponto.horario);
  const nome = normalizar(ponto.nome.replace(/\(.*?\)/g, ""));
  const contem = (a: string, b: string) => a.includes(b) || b.includes(a);

  const exato =
    itens.find((i) => horaFixa !== null && i.inicio === horaFixa) ??
    itens.find((i) => antesDoJogo !== null && i.minutosAntesDoJogo === antesDoJogo) ??
    itens.find((i) => contem(normalizar(i.titulo), nome));
  if (exato) return { item: exato, exato: true };

  const aproximado =
    // Nome em negrito dentro do item (ex.: "**Ratón Pérez**" no "No caminho").
    itens.find((i) => termosEmNegrito(i).some((t) => contem(t, nome))) ??
    // Horário dentro da faixa do item (ex.: 15:30 dentro de "14:30–18:30 Compras").
    itens.find((i) => horaFixa && i.inicio && i.fim && emMinutos(i.inicio) <= emMinutos(horaFixa) && emMinutos(horaFixa) <= emMinutos(i.fim)) ??
    // Item anterior mais próximo, até 90 min antes (ex.: chegada do trem).
    itens
      .filter((i) => horaFixa && i.inicio && emMinutos(i.inicio) <= emMinutos(horaFixa) && emMinutos(horaFixa) - emMinutos(i.inicio) <= 90)
      .at(-1) ??
    // "J-2h": o item do jogo que começa antes desse horário.
    itens.filter((i) => antesDoJogo !== null && i.minutosAntesDoJogo !== null && i.minutosAntesDoJogo >= antesDoJogo).at(-1) ??
    // "noite": o item sem horário daquele período.
    periodos.find((p) => p.periodo === PERIODOS[normalizar(ponto.horario)])?.itens.find((i) => !i.inicio);
  return aproximado ? { item: aproximado, exato: false } : null;
}

function ligarPontos(dias: Dia[], pontos: PontoCsv[]): { avisos: string[]; aproximados: string[] } {
  const avisos: string[] = [];
  const aproximados: string[] = [];
  const porData = new Map(dias.map((d) => [d.data, d]));

  for (const ponto of pontos) {
    const { data, ...semData } = ponto;
    const rotulo = `${data.slice(8)}/${data.slice(5, 7)} ${ponto.horario} ${ponto.nome}`;
    const dia = porData.get(data);
    if (!dia) {
      avisos.push(`${rotulo}: o roteiro não tem esse dia; ponto ignorado`);
      continue;
    }
    dia.pontos.push(semData);

    const achado = acharItem(semData, dia.periodos);
    if (!achado) {
      avisos.push(`${rotulo}: nenhum item com esse horário ou nome; fica só na lista de pontos do dia`);
      continue;
    }
    achado.item.pontos.push(semData);
    if (!achado.exato) aproximados.push(`${rotulo} → ${achado.item.inicio ?? ""} ${achado.item.titulo}`.replace("  ", " "));
  }
  return { avisos, aproximados };
}

/** Primeiro termo em negrito da linha, sem os dois-pontos do fim (ex.: "**Casa de la Panadería:**"). */
function chaveDaLinha(texto: string): string | null {
  const m = texto.match(/\*\*([^*]+)\*\*/);
  return m ? desescapar(m[1]).replace(/:$/, "").trim() : null;
}

/** Liga cada linha do "No caminho" à sua parada. Devolve as chaves em negrito que não estão no CSV de paradas. */
function ligarParadas(dias: Dia[], paradas: ParadaCsv[]): string[] {
  const porChave = new Map(paradas.map(({ chave, ...parada }) => [chave, parada]));
  const semParada: string[] = [];
  for (const dia of dias)
    for (const bloco of dia.periodos)
      for (const item of bloco.itens)
        for (const linha of item.noCaminho) {
          const chave = chaveDaLinha(linha.texto);
          if (!chave) continue;
          linha.parada = porChave.get(chave) ?? null;
          if (!linha.parada) semParada.push(`${dia.data.slice(8)}/${dia.data.slice(5, 7)} ${item.titulo}: ${chave}`);
        }
  return semParada;
}

// ---------- principal ----------

function converter(
  markdown: string,
  csv: string,
  csvParadas: string,
): { roteiro: Roteiro; avisos: string[]; aproximados: string[]; semParada: string[] } {
  const linhas = markdown.replace(/\r\n/g, "\n").split("\n");
  const titulo = (linhas.find((l) => l.startsWith("# ")) ?? "# Roteiro").slice(2).trim();
  const ano = titulo.match(/(\d{4})/)?.[1];
  if (!ano) throw new Error('O título "# ..." precisa ter o ano da viagem (ex.: 19 a 28/01/2027)');

  const { secoes } = separarSecoes(linhas, "## ");
  const checklists: ListaChecklist[] = [];
  const dias: Dia[] = [];
  const usados = new Set<string>();

  for (const secao of secoes) {
    if (secao.linhas.some((l) => /^- \[( |x|X)\] /.test(l))) {
      checklists.push(lerChecklist(secao));
      continue;
    }
    // As demais seções (alertas, voo/hotel, orçamento...) não vão para o app.
    const sub = separarSecoes(secao.linhas, "### ");
    if (sub.secoes.some((s) => /^\d{2}\/\d{2}/.test(s.titulo))) {
      dias.push(...sub.secoes.map((s) => lerDia(s, ano, usados)));
    }
  }
  if (!dias.length) throw new Error('Nenhum dia encontrado (esperado "### DD/MM (dia) — Título")');

  const { avisos, aproximados } = ligarPontos(dias, lerPontos(csv));
  const semParada = ligarParadas(dias, lerParadas(csvParadas));

  return {
    roteiro: {
      formato: VERSAO_FORMATO,
      geradoEm: new Date().toISOString(),
      titulo,
      fuso: "Europe/Madrid",
      dias,
      checklists,
    },
    avisos,
    aproximados,
    semParada,
  };
}

const [arquivoMd, arquivoCsv, arquivoParadas, arquivoSaida] = process.argv.slice(2);
if (!arquivoMd || !arquivoCsv || !arquivoParadas || !arquivoSaida) {
  console.error("Uso: node scripts/converter.ts <roteiro.md> <pontos.csv> <paradas.csv> <saida.json>");
  process.exit(1);
}

try {
  const { roteiro, avisos, aproximados, semParada } = converter(
    readFileSync(arquivoMd, "utf8"),
    readFileSync(arquivoCsv, "utf8"),
    readFileSync(arquivoParadas, "utf8"),
  );
  writeFileSync(arquivoSaida, `${JSON.stringify(roteiro, null, 2)}\n`);
  const itens = roteiro.dias.reduce((t, d) => t + d.periodos.reduce((s, p) => s + p.itens.length, 0), 0);
  const marcaveis = roteiro.checklists.reduce((t, l) => t + l.grupos.reduce((s, g) => s + g.itens.length, 0), 0);
  console.log(`Gerado ${arquivoSaida}: ${roteiro.dias.length} dias, ${itens} itens, ${marcaveis} itens de checklist.`);
  if (aproximados.length) {
    console.log(`\nPontos ligados por aproximação, confira (${aproximados.length}):`);
    for (const linha of aproximados) console.log(`  - ${linha}`);
  }
  if (semParada.length) {
    console.log(`\nLinhas do "No caminho" que ficam fora da rota (não estão no CSV de paradas) (${semParada.length}):`);
    for (const linha of semParada) console.log(`  - ${linha}`);
  }
  if (avisos.length) {
    console.log(`\nPontos do CSV que não casaram com um item (${avisos.length}):`);
    for (const aviso of avisos) console.log(`  - ${aviso}`);
  }
} catch (erro) {
  console.error(`Erro: ${(erro as Error).message}`);
  process.exit(1);
}
