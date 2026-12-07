import { useState } from "react";
import { apagarTudo, lerArquivoDeRoteiro } from "../armazenamento";
import { Cabecalho } from "../componentes";
import { FOTOS } from "../fotos";
import type { Roteiro } from "../tipos";

export function SeletorDeRoteiro({ aoImportar, rotulo }: { aoImportar: (roteiro: Roteiro) => void; rotulo: string }) {
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState("");

  async function escolher(arquivo: File | undefined) {
    if (!arquivo) return;
    setErro("");
    setOk("");
    try {
      const roteiro = await lerArquivoDeRoteiro(arquivo);
      aoImportar(roteiro);
      setOk(`Roteiro importado: ${roteiro.dias.length} dias.`);
    } catch (e) {
      setErro((e as Error).message);
    }
  }

  return (
    <div className="seletor">
      <label className="botao-principal">
        {rotulo}
        <input
          type="file"
          accept="application/json,.json"
          onChange={(e) => {
            void escolher(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>
      {erro && <p className="erro">{erro}</p>}
      {ok && <p className="ok">{ok}</p>}
    </div>
  );
}

export function Ajustes({ roteiro, aoImportar }: { roteiro: Roteiro | null; aoImportar: (roteiro: Roteiro) => void }) {
  const geradoEm = roteiro ? new Date(roteiro.geradoEm).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "";

  return (
    <>
      <Cabecalho titulo="Ajustes" voltar={{ href: "#/hoje", rotulo: "Hoje" }} />

      <section className="cartao">
        <h2>Roteiro</h2>
        <p className="ajuda">
          {roteiro ? `Atual: gerado em ${geradoEm}. Ao importar um novo, o checklist marcado continua.` : "Nenhum roteiro importado."}
        </p>
        <SeletorDeRoteiro aoImportar={aoImportar} rotulo="Importar roteiro.json" />
      </section>

      <section className="cartao">
        <details className="creditos">
          <summary>Créditos das fotos</summary>
          <p className="ajuda">Fotos do Wikimedia Commons, reduzidas para o app.</p>
          <ul>
            {Object.entries(FOTOS).map(([nome, foto]) => (
              <li key={nome}>
                <a href={foto.fonte} target="_blank" rel="noopener noreferrer">
                  {nome}
                </a>
                : {foto.autor}, {foto.licenca}
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section className="cartao">
        <h2>Apagar dados</h2>
        <p className="ajuda">Remove o roteiro e o checklist marcado deste celular.</p>
        <button
          className="botao-perigo"
          onClick={() => {
            if (confirm("Apagar o roteiro e o checklist marcado deste celular? Não dá para desfazer.")) {
              apagarTudo();
              location.hash = "";
              location.reload();
            }
          }}
        >
          Apagar tudo
        </button>
      </section>
    </>
  );
}
