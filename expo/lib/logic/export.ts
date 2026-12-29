import { extrasVisiveis } from "./filters";
import { semAcento } from "./format";
import { type Coluna, type ModuloConfig, type Registro, texto } from "./types";

const BOM = "\uFEFF";

function aspas(v: string): string {
  return `"${v.replace(/"/g, '""')}"`;
}

function adicionais(r: Registro): string {
  return extrasVisiveis(r)
    .map((e) => `${texto(e.label) || "Info"}: ${texto(e.value)}`)
    .join(" | ");
}

/** CSV para Excel: separador ";", valores entre aspas, UTF-8 com BOM, com ano e campos adicionais. */
export function gerarCSV(registros: Registro[], colunas: Coluna[]): string {
  const cabecalho = ["ano", ...colunas.map((c) => c.key), "informacoes_adicionais"];
  const linhas = registros.map((r) =>
    [texto(r.ano), ...colunas.map((c) => texto(r[c.key])), adicionais(r)].map(aspas).join(";"),
  );
  return BOM + [cabecalho.map(aspas).join(";"), ...linhas].join("\r\n") + "\r\n";
}

export function gerarJSON(registros: Registro[], colunas: Coluna[]): string {
  const saida = registros.map((r) => {
    const o: Record<string, unknown> = { ano: texto(r.ano) };
    for (const c of colunas) o[c.key] = r[c.key] ?? null;
    o.informacoes_adicionais = extrasVisiveis(r).map((e) => ({
      rotulo: texto(e.label) || "Info",
      valor: texto(e.value),
    }));
    return o;
  });
  return JSON.stringify(saida, null, 2);
}

export function nomeArquivo(mod: ModuloConfig, municipio: string, ano: string, ext: "csv" | "json"): string {
  const m = semAcento(municipio).replace(/\s+/g, "_");
  return `${mod.id}_${m}_${semAcento(ano).toLowerCase()}.${ext}`;
}
