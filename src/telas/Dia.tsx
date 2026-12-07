import { useState } from "react";
import { agendaDoDia } from "../agenda";
import { BotaoMapa, Cabecalho, ComTema, ListaPeriodo, PERIODOS, FotoDoPonto } from "../componentes";
import { MdBloco } from "../md";
import { ehAniversario, ehDiaDeJogo, temaDoDia } from "../tema";
import { dataCurta, sobreODia, useAgora } from "../tempo";
import type { Periodo } from "../tipos";
import { useViagem } from "../viagem";

export function Dia({ data }: { data: string }) {
  const { roteiro } = useViagem();
  const instante = useAgora(roteiro.fuso);
  const indice = roteiro.dias.findIndex((d) => d.data === data);
  const dia = roteiro.dias[indice];
  const agenda = dia && dia.data === instante.data ? agendaDoDia(dia, instante) : null;
  const [periodo, setPeriodo] = useState<Periodo>(agenda?.atual?.periodo ?? dia?.periodos[0]?.periodo ?? "manha");

  if (!dia) {
    return (
      <>
        <Cabecalho titulo="Dia não encontrado" voltar={{ href: "#/dias", rotulo: "Dias" }} />
        <p className="vazio">Este dia não está no roteiro importado.</p>
      </>
    );
  }

  const tema = temaDoDia(dia);
  const bloco = dia.periodos.find((p) => p.periodo === periodo) ?? dia.periodos[0];
  const anterior = roteiro.dias[indice - 1];
  const seguinte = roteiro.dias[indice + 1];

  return (
    <ComTema cor={tema.cor}>
      <Cabecalho
        titulo={dia.titulo}
        selo={ehAniversario(dia.data) ? `${tema.cidade} · 🎂 Seu aniversário` : tema.cidade}
        sobre={sobreODia(dia.diaSemana, dia.data, indice + 1, roteiro.dias.length)}
        voltar={{ href: "#/dias", rotulo: "Dias" }}
        festa={ehAniversario(dia.data)}
        escudo={ehDiaDeJogo(dia)}
      >
        <MdBloco texto={dia.resumo} className="hero-texto" />
      </Cabecalho>

      <div className="abas-periodo" role="tablist">
        {dia.periodos.map((p) => (
          <button key={p.periodo} role="tab" aria-selected={p.periodo === bloco?.periodo} onClick={() => setPeriodo(p.periodo)}>
            <span aria-hidden="true">{PERIODOS[p.periodo].emoji}</span> {PERIODOS[p.periodo].nome}
            <small>{p.itens.length}</small>
          </button>
        ))}
      </div>
      {bloco && <ListaPeriodo bloco={bloco} estados={agenda?.estados} />}

      {dia.pontos.length > 0 && (
        <section>
          <h2 className="secao">
            <span aria-hidden="true">📍</span> Pontos do dia
          </h2>
          <ul className="lista-pontos">
            {dia.pontos.map((p) => (
              <li key={`${p.nome}-${p.horario}`}>
                <FotoDoPonto ponto={p} miniatura />
                <span>
                  <small>{p.horario}</small> {p.nome}
                </span>
                <BotaoMapa ponto={p} compacto />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="navegar-dias">
        {anterior ? <a href={`#/dia/${anterior.data}`}>‹ {dataCurta(anterior.data)}</a> : <span />}
        {seguinte ? <a href={`#/dia/${seguinte.data}`}>{dataCurta(seguinte.data)} ›</a> : <span />}
      </nav>
    </ComTema>
  );
}
