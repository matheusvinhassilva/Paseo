import { useState, type CSSProperties, type ReactNode } from "react";
import { IconeJogo, IconeEngrenagem, IconePino } from "./icones";
import { ehJogo } from "./tema";
import { fotoDoPonto, urlFoto } from "./fotos";
import { urlRota, urlRotaPeloCaminho } from "./mapas";
import { MdBloco, MdLinha } from "./md";
import { rotuloHora } from "./tempo";
import type { BlocoPeriodo, Item, Parada, Periodo, Ponto } from "./tipos";

export const PERIODOS: Record<Periodo, { nome: string; emoji: string }> = {
  manha: { nome: "Manhã", emoji: "☀️" },
  tarde: { nome: "Tarde", emoji: "🌇" },
  noite: { nome: "Noite", emoji: "🌙" },
};

export type EstadoItem = "passou" | "agora" | "proximo";

/** Aplica a cor da cidade (variável --tema) a tudo o que estiver dentro. */
export function ComTema({ cor, children }: { cor: string; children: ReactNode }) {
  return <div style={{ "--tema": cor } as CSSProperties}>{children}</div>;
}

interface PropsCabecalho {
  titulo: string;
  sobre?: string;
  selo?: string;
  voltar?: { href: string; rotulo: string };
  /** Confete no cabeçalho (aniversário). */
  festa?: boolean;
  /** Escudo do Real Madrid ao lado do selo (dia de jogo). */
  escudo?: boolean;
  children?: ReactNode;
}

/**
 * Faixa no topo com a cor da cidade e padrão de azulejo. O botão de Ajustes aparece em todas as telas menos na própria.
 * Com "voltar", ele e o botão de Ajustes ficam numa barra só, acima do conteúdo.
 */
export function Cabecalho({ titulo, sobre, selo, voltar, festa, escudo, children }: PropsCabecalho) {
  const naTelaDeAjustes = location.hash.startsWith("#/ajustes");
  const ajustes = !naTelaDeAjustes && (
    <a className="botao-ajustes" href="#/ajustes" aria-label="Ajustes">
      <IconeEngrenagem />
    </a>
  );
  return (
    <header className={`hero${festa ? " festa" : ""}${voltar ? " com-barra" : ""}`}>
      {voltar ? (
        <div className="hero-barra">
          <a className="voltar" href={voltar.href}>
            ‹ {voltar.rotulo}
          </a>
          {ajustes}
        </div>
      ) : (
        ajustes
      )}
      {(sobre || selo) && (
        <p className="hero-sobre">
          {escudo && <IconeJogo tamanho={26} />}
          {selo && <span className="hero-selo">{selo}</span>}
          {sobre}
        </p>
      )}
      <h1>{titulo}</h1>
      {children}
    </header>
  );
}

/** Foto da atração (só as principais têm). `miniatura` é a versão quadrada da lista de pontos. */
export function FotoDoPonto({ ponto, miniatura }: { ponto: Ponto | Parada; miniatura?: boolean }) {
  const foto = fotoDoPonto(ponto.nome);
  if (!foto)
    return miniatura ? (
      <span className="foto-miniatura vazia" aria-hidden="true">
        <IconePino />
      </span>
    ) : null;
  return (
    <img
      className={miniatura ? "foto-miniatura" : "foto-ponto"}
      src={urlFoto(foto)}
      alt={miniatura ? "" : ponto.nome}
      width={640}
      height={360}
      loading="lazy"
      decoding="async"
    />
  );
}

export function BotaoMapa({ ponto, compacto }: { ponto: Ponto; compacto?: boolean }) {
  return (
    <a className={`botao-mapa${compacto ? " compacto" : ""}`} href={urlRota(ponto)} target="_blank" rel="noopener noreferrer">
      <IconePino /> {compacto ? "Ir" : `Ir até ${ponto.nome}`}
    </a>
  );
}

function Hora({ item }: { item: Item }) {
  const rotulo = rotuloHora(item);
  return rotulo ? <span className="item-hora">{rotulo.replace("–", " – ")}</span> : null;
}

const palavras = (texto: string) =>
  new Set(
    texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((p) => p.length > 2),
  );

/** O ponto que mais combina com o título do item (ex.: "Puerta del Sol" e não o Ratón Pérez do mesmo item); empate fica com o primeiro. */
function pontoDoTitulo(item: Item, pontos: Ponto[]): Ponto | undefined {
  const doTitulo = palavras(item.titulo);
  let melhor: Ponto | undefined;
  let comunsDoMelhor = -1;
  for (const ponto of pontos) {
    const comuns = [...palavras(ponto.nome)].filter((p) => doTitulo.has(p)).length;
    if (comuns > comunsDoMelhor) [melhor, comunsDoMelhor] = [ponto, comuns];
  }
  return melhor;
}

/** Botão da rota a pé pelas paradas do "No caminho" até o lugar do item (ou até a última parada, se o item não tem ponto). */
function BotaoCaminho({ item }: { item: Item }) {
  const paradas = item.noCaminho.flatMap((l) => (l.parada ? [l.parada] : []));
  const destino = pontoDoTitulo(item, item.pontos) ?? paradas.at(-1);
  if (!destino || !paradas.some((p) => p.lat !== destino.lat || p.lng !== destino.lng)) return null;
  return (
    <a className="botao-mapa botao-caminho" href={urlRotaPeloCaminho(destino, paradas)} target="_blank" rel="noopener noreferrer">
      <IconePino /> Ir pelo caminho
    </a>
  );
}

export function ItemCard({ item, estado }: { item: Item; estado?: EstadoItem }) {
  const [aberto, setAberto] = useState(estado === "agora");
  const temMais = item.detalhes.length > 0 || item.noCaminho.length > 0 || item.pontos.length > 0;
  const pontoComFoto = pontoDoTitulo(
    item,
    item.pontos.filter((p) => fotoDoPonto(p.nome)),
  );
  const alternar = () => temMais && setAberto(!aberto);

  return (
    <li className={`item ${estado ?? ""}`}>
      <span className="item-trilho" aria-hidden="true" />
      <div className="item-cartao">
        <div
          className={`item-cabeca${temMais ? " clicavel" : ""}`}
          role={temMais ? "button" : undefined}
          tabIndex={temMais ? 0 : undefined}
          aria-expanded={temMais ? aberto : undefined}
          onClick={alternar}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), alternar())}
        >
          <div className="item-texto">
            <div className="item-topo">
              <Hora item={item} />
              {estado === "agora" && <span className="selo">Agora</span>}
              {estado === "proximo" && <span className="selo proximo">Próximo</span>}
            </div>
            <strong className="item-titulo">
              {ehJogo(item.titulo) && <IconeJogo tamanho={22} />}
              {item.titulo}
            </strong>
            <MdLinha texto={item.complemento} className="item-complemento" />
          </div>
          {temMais && <span className={`item-seta${aberto ? " aberta" : ""}`} aria-hidden="true">⌄</span>}
        </div>

        {aberto && (
          <div className="item-corpo">
            {pontoComFoto && <FotoDoPonto ponto={pontoComFoto} />}
            {item.detalhes.map((d, i) => (
              <div key={i} className="detalhe">
                <MdLinha texto={d.texto} />
                {d.sub.length > 0 && (
                  <ul>
                    {d.sub.map((s, j) => (
                      <li key={j}>
                        <MdLinha texto={s} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {item.noCaminho.length > 0 && (
              <div className="no-caminho">
                <h4>No caminho</h4>
                <ul>
                  {item.noCaminho.map((linha, i) => (
                    <li key={i}>
                      {linha.parada && fotoDoPonto(linha.parada.nome) ? (
                        <FotoDoPonto ponto={linha.parada} miniatura />
                      ) : (
                        <span className="sem-foto" aria-hidden="true" />
                      )}
                      <MdLinha texto={linha.texto} />
                    </li>
                  ))}
                </ul>
                <BotaoCaminho item={item} />
              </div>
            )}
            {item.pontos.length > 0 && (
              <div className="botoes-mapa">
                {item.pontos.map((p) => (
                  <BotaoMapa key={`${p.nome}-${p.horario}`} ponto={p} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

/** Itens do período em linha do tempo, seguidos das dicas daquele período. */
export function ListaPeriodo({ bloco, estados }: { bloco: BlocoPeriodo; estados?: Map<string, EstadoItem> }) {
  return (
    <>
      {bloco.itens.length ? (
        <ol className="linha-do-tempo">
          {bloco.itens.map((item) => (
            <ItemCard key={item.id} item={item} estado={estados?.get(item.id)} />
          ))}
        </ol>
      ) : (
        <p className="vazio">Nada planejado neste período.</p>
      )}
      {bloco.notas.map((nota, i) => (
        <MdBloco key={i} texto={nota} className="nota" />
      ))}
    </>
  );
}
