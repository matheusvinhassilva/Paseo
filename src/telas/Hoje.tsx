import type { CSSProperties } from "react";
import { agendaDoDia } from "../agenda";
import { BotaoMapa, Cabecalho, ComTema, ListaPeriodo, PERIODOS } from "../componentes";
import { IconeJogo } from "../icones";
import { ehAniversario, ehDiaDeJogo, mesCurto, saudacao, temaDoDia } from "../tema";
import { diasEntre, falta, rotuloHora, useAgora } from "../tempo";
import type { Dia } from "../tipos";
import { useViagem } from "../viagem";

export function CartaoDia({ dia, numero, hoje }: { dia: Dia; numero: number; hoje?: boolean }) {
  const tema = temaDoDia(dia);
  const aniversario = ehAniversario(dia.data);
  return (
    <a className={`cartao-dia${hoje ? " hoje" : ""}`} href={`#/dia/${dia.data}`} style={{ "--tema": tema.cor } as CSSProperties}>
      <span className="folhinha">
        <small>{dia.diaSemana}</small>
        <strong>{dia.data.slice(8)}</strong>
        <small>{mesCurto(dia.data)}</small>
        {aniversario && (
          <span className="folhinha-bolo" aria-label="Aniversário">
            🎂
          </span>
        )}
      </span>
      <span className="cartao-dia-texto">
        <span className="cartao-dia-cidade">
          <span>
            Dia {numero} · {tema.cidade}
          </span>
          {hoje && <span className="selo">Hoje</span>}
          {aniversario && <span className="selo aniversario">Aniversário</span>}
        </span>
        <strong>{dia.titulo}</strong>
      </span>
      {ehDiaDeJogo(dia) && <IconeJogo tamanho={34} />}
      <span className="seta" aria-hidden="true">
        ›
      </span>
    </a>
  );
}

export function Hoje() {
  const { roteiro } = useViagem();
  const instante = useAgora(roteiro.fuso);
  const indice = roteiro.dias.findIndex((d) => d.data === instante.data);
  const primeiro = roteiro.dias[0];

  if (indice < 0) {
    const antes = instante.data < primeiro.data;
    const faltam = diasEntre(instante.data, primeiro.data);
    return (
      <>
        <Cabecalho titulo={antes ? (faltam === 1 ? "¡Falta 1 día!" : `¡Faltan ${faltam} días!`) : "¡Hasta pronto, Madrid!"} sobre={roteiro.titulo}>
          <p className="hero-texto">{antes ? "Já dá para ir conferindo o checklist." : "A viagem terminou. Boas lembranças!"}</p>
        </Cabecalho>
        <h2 className="secao">{antes ? "Primeiro dia" : "Todos os dias"}</h2>
        {antes ? <CartaoDia dia={primeiro} numero={1} /> : roteiro.dias.map((d, i) => <CartaoDia key={d.data} dia={d} numero={i + 1} />)}
      </>
    );
  }

  const dia = roteiro.dias[indice];
  const tema = temaDoDia(dia);
  const { atual, proximo, estados } = agendaDoDia(dia, instante);

  return (
    <ComTema cor={tema.cor}>
      <Cabecalho
        titulo={dia.titulo}
        selo={tema.cidade}
        sobre={`${saudacao(instante.minutos, dia.data)} · Dia ${indice + 1} de ${roteiro.dias.length}`}
        festa={ehAniversario(dia.data)}
        escudo={ehDiaDeJogo(dia)}
      />

      <div className="agora-proximo">
        <div className="cartao-agora">
          <span className="rotulo">Agora</span>
          {atual ? (
            <>
              <span className="hora">{rotuloHora(atual.item)}</span>
              <strong>{atual.item.titulo}</strong>
              {atual.item.pontos[0] && <BotaoMapa ponto={atual.item.pontos[0]} compacto />}
            </>
          ) : (
            <span className="vazio">O dia ainda não começou.</span>
          )}
        </div>
        <div className="cartao-agora proximo">
          <span className="rotulo">Próximo</span>
          {proximo ? (
            <>
              <span className="hora">
                {rotuloHora(proximo.item)} · {falta(proximo.inicio - instante.minutos)}
              </span>
              <strong>{proximo.item.titulo}</strong>
              {proximo.item.pontos[0] && <BotaoMapa ponto={proximo.item.pontos[0]} compacto />}
            </>
          ) : (
            <span className="vazio">Mais nada com horário hoje.</span>
          )}
        </div>
      </div>

      {dia.periodos.map((bloco) => (
        <section key={bloco.periodo}>
          <h2 className="secao">
            <span aria-hidden="true">{PERIODOS[bloco.periodo].emoji}</span> {PERIODOS[bloco.periodo].nome}
          </h2>
          <ListaPeriodo bloco={bloco} estados={estados} />
        </section>
      ))}

      <a className="botao-secundario" href={`#/dia/${dia.data}`}>
        Pontos do dia ›
      </a>
    </ComTema>
  );
}
