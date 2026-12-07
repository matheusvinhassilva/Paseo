# Paseo

App simples de roteiro de viagem (PWA) para o Matheus e a Larissa usarem em Madri, de 19 a 28/01/2027.

- Funciona **sem internet** depois de instalado.
- O site tem **só o código** do app. O roteiro vai para cada celular como arquivo (`roteiro.json`) e fica guardado só ali.
- Não tem login, servidor nem sincronização: cada celular guarda o próprio checklist.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `dados/` | Roteiro (`roteiro-madri.md`), pontos (`pontos-madri.csv`), paradas do caminho (`paradas-madri.csv`) e o `roteiro.json` gerado. **Fora do git.** |
| `scripts/converter.ts` | Converte o md + CSV no `roteiro.json`. |
| `scripts/icones.ts` | Gera os ícones em `public/`. |
| `src/` | O app (React). `tipos.ts` descreve o formato do JSON. |
| `.github/workflows/publicar.yml` | Publica no GitHub Pages a cada push na `main`. |

## Comandos

Use o Node 26 do nvm (`nvm use`, por causa do `.nvmrc`).

```bash
npm ci              # instala as dependências
npm run roteiro     # gera dados/roteiro.json a partir do md e dos dois CSVs
npm run dev         # app no navegador do Mac, com recarga automática
npm run build       # confere os tipos e gera dist/
```

## Atualizar o roteiro

1. Edite `dados/roteiro-madri.md`, `dados/pontos-madri.csv` ou `dados/paradas-madri.csv`.
2. Rode `npm run roteiro`. O script mostra:
   - os pontos ligados **por aproximação** (confira se foram para o item certo);
   - os pontos **sem item**, que aparecem só na lista "Pontos do dia";
   - as linhas do "No caminho" que ficam **fora da rota** (não são lugar ou faltam no CSV de paradas).
3. Mande `dados/roteiro.json` para os celulares (AirDrop, WhatsApp ou iCloud Drive).
4. No app: **Ajustes › Importar roteiro.json**. O checklist marcado continua.

### Padrões que o markdown precisa manter

- Título `# ...` com o ano da viagem.
- Dias: `### 19/01 (ter) — Título`, com o resumo logo abaixo. Um trecho `**Mapas do dia:** ...` no resumo é ignorado (cada item já tem o botão "Ir", que abre o Google Maps).
- A cor de cada dia sai da cidade no título: Toledo, Segóvia e Ávila têm cor própria; o resto é Madri.
- Períodos: `#### Manhã`, `#### Tarde`, `#### Noite`.
- Itens: `- **08:00 Título** resto da linha`. Também valem `- **14:00–16:00 Título**`, `- **~21:00 Título**`, `- **J − 2h30: Título**` (relativo ao jogo) e itens sem horário.
- Sub-itens recuados com 2 espaços; o bloco `**No caminho:**` vira a lista "No caminho".
- Parágrafos soltos (dicas e avisos) aparecem no fim do período em que estão escritos.
- O dia com um item "Real Madrid" ganha o escudo; o aniversário (24/01) fica em `src/tema.ts`.
- Checklists: qualquer seção `## ...` com `- [ ]` / `- [x]`, agrupados por linhas `**Grupo**`.
- As demais seções `## ...` (alertas, voo/hotel, orçamento etc.) são ignoradas pelo app.

O CSV precisa das colunas `data,horario,nome,latitude,longitude` (o `tema_do_dia` é ignorado).

### Paradas do caminho

`dados/paradas-madri.csv` tem as colunas `chave,nome,latitude,longitude`. A `chave` é o primeiro termo em negrito da linha do "No caminho", igual ao markdown e sem os dois-pontos (ex.: `Casa de la Panadería`). Cada linha com parada ganha a miniatura da foto, e o card ganha o botão **Ir pelo caminho**: rota a pé no Google Maps até o lugar do item, passando pelas paradas na ordem do roteiro (até 9). O `nome` liga a parada à foto; para reaproveitar a foto de um ponto, use o mesmo nome do CSV de pontos.

### Fotos

Ficam em `public/fotos/`, do Wikimedia Commons (640×360, WebP), e a lista com os créditos em `src/fotos.ts`, pelo nome do ponto ou da parada. Elas são do site: o `roteiro.json` não muda por causa delas.

## Instalar nos celulares

Primeiro publique (veja abaixo) e abra o endereço do site **com internet**.

- **iPhone:** abrir no Safari › Compartilhar › **Adicionar à Tela de Início**. Use sempre o ícone, não a aba do Safari (os dados do app instalado ficam separados).
- **Android:** abrir no Chrome › menu › **Instalar app** (ou "Adicionar à tela inicial").

Depois, no app: **Importar roteiro.json**. Teste em modo avião antes de viajar e abra o app com internet na véspera do embarque, para garantir a última versão.

## Testar um momento da viagem

Abra o app com `?agora=` no endereço, no horário de Madri:

```
http://localhost:5173/?agora=2027-01-19T09:40#/hoje
```

## Publicar no GitHub Pages

O site não tem nenhum dado da viagem, então o repositório pode ser público.

1. Crie um repositório público no GitHub e envie este projeto (a pasta `dados/` fica de fora pelo `.gitignore`).
2. No repositório: **Settings › Pages › Source: GitHub Actions**.
3. Cada push na `main` publica em `https://<usuário>.github.io/<repositório>/`.
