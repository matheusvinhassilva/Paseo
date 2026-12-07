import { useMemo } from "react";
import { useArmazenado } from "./armazenamento";
import { IconeCalendario, IconeCheck, IconeSol } from "./icones";
import { Ajustes, SeletorDeRoteiro } from "./telas/Ajustes";
import { Checklist, type Marcacoes } from "./telas/Checklist";
import { Dia } from "./telas/Dia";
import { Dias } from "./telas/Dias";
import { Hoje } from "./telas/Hoje";
import { VERSAO_FORMATO, type Roteiro } from "./tipos";
import { irPara, ProvedorViagem, useRota, type Viagem } from "./viagem";

const ABAS = [
  { tela: "hoje", rotulo: "Hoje", Icone: IconeSol },
  { tela: "dias", rotulo: "Dias", Icone: IconeCalendario },
  { tela: "checklist", rotulo: "Checklist", Icone: IconeCheck },] as const;

export function App() {
  const rota = useRota();
  const [roteiro, salvarRoteiro] = useArmazenado<Roteiro | null>("roteiro", null);
  const [marcacoes, salvarMarcacoes] = useArmazenado<Marcacoes>("checklist", {});
  // Um roteiro salvo num formato antigo não é lido: o app pede para importar o arquivo novo.
  const desatualizado = roteiro !== null && roteiro.formato !== VERSAO_FORMATO;
  const viagem = useMemo<Viagem | null>(() => (roteiro && !desatualizado ? { roteiro } : null), [roteiro, desatualizado]);

  if (rota.tela === "ajustes") {
    return (
      <main className="conteudo">
        <Ajustes roteiro={roteiro} aoImportar={salvarRoteiro} />
      </main>
    );
  }

  if (!viagem) {
    return (
      <main className="boas-vindas">
        <div className="boas-vindas-topo">
          <img className="logo" src="./icone-192.png" alt="" />
          <h1>Paseo</h1>
          <p>Madri, Toledo, Segóvia e Ávila no bolso, mesmo sem internet.</p>
        </div>
        <div className="boas-vindas-corpo">
          {desatualizado && <p className="erro">O app foi atualizado e precisa do roteiro.json gerado de novo.</p>}
          <p className="ajuda">
            Escolha o arquivo <strong>roteiro.json</strong> que veio do Mac (pelo AirDrop, WhatsApp ou iCloud Drive). Ele fica guardado só neste celular.
          </p>
          <SeletorDeRoteiro
            rotulo="Importar roteiro.json"
            aoImportar={(novo) => {
              salvarRoteiro(novo);
              irPara("#/hoje");
            }}
          />
        </div>
      </main>
    );
  }

  return (
    <ProvedorViagem value={viagem}>
      <main className="conteudo">
        {rota.tela === "hoje" && <Hoje />}
        {rota.tela === "dias" && <Dias />}
        {rota.tela === "dia" && <Dia key={rota.data} data={rota.data} />}
        {rota.tela === "checklist" && <Checklist marcacoes={marcacoes} marcar={salvarMarcacoes} />}      </main>
      <nav className="abas">
        {ABAS.map(({ tela, rotulo, Icone }) => {
          const ativa = rota.tela === tela || (tela === "dias" && rota.tela === "dia");
          return (
            <a key={tela} href={`#/${tela}`} className={ativa ? "ativa" : undefined} aria-current={ativa ? "page" : undefined}>
              <Icone />
              {rotulo}
            </a>
          );
        })}
      </nav>
    </ProvedorViagem>
  );
}
