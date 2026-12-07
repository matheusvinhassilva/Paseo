import { marked } from "marked";

// HTML solto no markdown é ignorado; links abrem fora do app.
marked.use({ gfm: true, renderer: { html: () => "" } });

function linksParaFora(html: string): string {
  return html.replace(/<a /g, '<a target="_blank" rel="noopener noreferrer" ');
}

export function MdLinha({ texto, className }: { texto: string; className?: string }) {
  if (!texto) return null;
  return <span className={className} dangerouslySetInnerHTML={{ __html: linksParaFora(marked.parseInline(texto) as string) }} />;
}

export function MdBloco({ texto, className }: { texto: string; className?: string }) {
  if (!texto) return null;
  return <div className={className} dangerouslySetInnerHTML={{ __html: linksParaFora(marked.parse(texto) as string) }} />;
}
