import { Cabecalho } from "../componentes";
import { MdBloco, MdLinha } from "../md";
import type { ItemChecklist } from "../tipos";
import { useViagem } from "../viagem";

export type Marcacoes = Record<string, boolean>;

export function Checklist({ marcacoes, marcar }: { marcacoes: Marcacoes; marcar: (valor: Marcacoes) => void }) {
  const { roteiro } = useViagem();
  const feito = (item: ItemChecklist) => marcacoes[item.id] ?? item.feitoNoArquivo;
  const todos = roteiro.checklists.flatMap((l) => l.grupos.flatMap((g) => g.itens));
  const feitos = todos.filter(feito).length;

  return (
    <>
      <Cabecalho titulo="Checklist" sobre={`${feitos} de ${todos.length} feitos · as marcações ficam só neste celular`}>
        <div className="progresso" aria-hidden="true">
          <span style={{ width: `${todos.length ? (feitos / todos.length) * 100 : 0}%` }} />
        </div>
      </Cabecalho>
      {roteiro.checklists.map((lista) => (
        <section key={lista.titulo}>
          <h2 className="secao">{lista.titulo}</h2>
          <MdBloco texto={lista.nota} className="nota" />
          {lista.grupos.map((grupo) => (
            <div key={grupo.titulo} className="grupo-checklist">
              {grupo.titulo && <h3>{grupo.titulo}</h3>}
              <ul>
                {grupo.itens.map((item) => (
                  <li key={item.id}>
                    <label className={feito(item) ? "feito" : undefined}>
                      <input type="checkbox" checked={feito(item)} onChange={(e) => marcar({ ...marcacoes, [item.id]: e.target.checked })} />
                      <span>
                        <MdLinha texto={item.texto} />
                        {item.detalhe && <MdLinha texto={item.detalhe} className="detalhe-checklist" />}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
