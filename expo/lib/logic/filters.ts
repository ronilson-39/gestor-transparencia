import { chave, numero } from "./format";
import { type CampoExtra, type ModuloConfig, type Registro, texto } from "./types";

export const MODS_SEM_ANO = ["organograma", "faq", "redes_sociais", "rodape"];
export const TODOS = "Todos";

export type EstadoFiltro = {
  ano: string;
  busca: string;
  /** Um valor por filtro do módulo, na ordem da configuração; "" é sem filtro. */
  valores: string[];
};

export function temAno(modId: string): boolean {
  return !MODS_SEM_ANO.includes(modId);
}

export function estadoInicial(mod: ModuloConfig, ano: string, busca = ""): EstadoFiltro {
  return { ano: temAno(mod.id) ? ano : TODOS, busca, valores: mod.filtros.map(() => "") };
}

/** Campos adicionais do gestor que podem aparecer (os marcados `nao_exibir` ficam de fora). */
export function extrasVisiveis(r: Registro): CampoExtra[] {
  const lista = r._customFields;
  if (!Array.isArray(lista)) return [];
  return (lista as CampoExtra[]).filter((c) => c && c.visibility !== "nao_exibir" && texto(c.value) !== "");
}

function textosDoRegistro(mod: ModuloConfig, r: Registro, ocultas: Record<string, boolean>): string[] {
  const out: string[] = [];
  for (const c of mod.colunas) if (!ocultas[c.key]) out.push(texto(r[c.key]));
  for (const e of extrasVisiveis(r)) out.push(texto(e.value), texto(e.label));
  return out;
}

function contemEmAlgum(textos: string[], termo: string): boolean {
  const t = chave(termo);
  return textos.some((x) => chave(x).includes(t));
}

/** Aplica ano, filtros do módulo e busca geral, todos combinados com E. */
export function filtrar(
  mod: ModuloConfig,
  registros: Registro[],
  estado: EstadoFiltro,
  ocultas: Record<string, boolean> = {},
): Registro[] {
  return registros.filter((r) => {
    if (temAno(mod.id) && estado.ano !== TODOS && texto(r.ano) !== estado.ano) return false;
    for (let i = 0; i < mod.filtros.length; i++) {
      const valor = (estado.valores[i] ?? "").trim();
      if (!valor) continue;
      const f = mod.filtros[i];
      if (f.tipo === "lista") {
        if (texto(r[f.campo]).toLowerCase() !== valor.toLowerCase()) return false;
      } else if (f.tipo === "texto") {
        const noCampo = chave(texto(r[f.campo])).includes(chave(valor));
        if (!noCampo && !contemEmAlgum(textosDoRegistro(mod, r, ocultas), valor)) return false;
      } else {
        const limite = numero(valor);
        if (limite === null) continue;
        const n = numero(r[f.campo]);
        if (n === null) return false;
        if (f.tipo === "min" ? n < limite : n > limite) return false;
      }
    }
    const busca = estado.busca.trim();
    if (busca && !contemEmAlgum(textosDoRegistro(mod, r, ocultas), busca)) return false;
    return true;
  });
}

export function filtroAtivo(mod: ModuloConfig, estado: EstadoFiltro, anoPadrao: string): boolean {
  if (estado.busca.trim()) return true;
  if (estado.valores.some((v) => v.trim())) return true;
  return temAno(mod.id) && estado.ano !== anoPadrao;
}

export function valoresDistintos(registros: Registro[], campo: string): string[] {
  const vistos = new Map<string, string>();
  for (const r of registros) {
    const v = texto(r[campo]).trim();
    if (v && !vistos.has(v.toLowerCase())) vistos.set(v.toLowerCase(), v);
  }
  return [...vistos.values()].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

/** A referência principal de um registro é o valor da 1ª coluna do módulo. */
export function referencia(mod: ModuloConfig, r: Registro): string {
  return texto(r[mod.colunas[0]?.key ?? ""]);
}
