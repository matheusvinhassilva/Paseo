import { Cabecalho } from "../componentes";
import { useAgora } from "../tempo";
import { useViagem } from "../viagem";
import { CartaoDia } from "./Hoje";

export function Dias() {
  const { roteiro } = useViagem();
  const instante = useAgora(roteiro.fuso);
  return (
    <>
      <Cabecalho titulo="Os 10 dias" sobre={roteiro.titulo} />
      <div className="lista-dias">
        {roteiro.dias.map((dia, i) => (
          <CartaoDia key={dia.data} dia={dia} numero={i + 1} hoje={dia.data === instante.data} />
        ))}
      </div>
    </>
  );
}
