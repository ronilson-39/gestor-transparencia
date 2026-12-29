export type Categoria = "FISCAL" | "OPERACIONAL" | "INSTITUCIONAL" | "GOVERNANCA";

export type Coluna = {
  key: string;
  tec: string;
  cid: string;
  moeda?: boolean;
  vinculo?: { mod: string; campo: string };
  opcional?: boolean;
};

export type Filtro = {
  label: string;
  tipo: "lista" | "texto" | "min" | "max";
  campo: string;
  placeholder?: string;
};

export type ModuloConfig = {
  id: string;
  categoria: Categoria | string;
  nome: string;
  nomeCidadao: string;
  natureza: string;
  dimensao: string;
  descricao: string;
  descricaoCidada: string;
  colunas: Coluna[];
  filtros: Filtro[];
};

export type CampoExtra = { label?: string; value?: string; visibility?: string };

/** Um registro publicado: chaves das colunas do módulo, mais `ano` e `_customFields`. */
export type Registro = { [campo: string]: unknown };

export type Pdf = { recordRef: string; slot: string; label: string; name: string; date: string; url?: string };

export type Paleta = { primary: string; dark: string; accent: string; light: string; desc?: string };

export type Snapshot = {
  municipio: string;
  entidade: string;
  /** "demo": dados fictícios do aplicativo; "api": publicados pelo Portal do Gestor. */
  origem: "demo" | "api";
  updatedAt?: string;
  /** Quando o aparelho recebeu estes dados (ISO). */
  recebidoEm?: string;
  palette?: Paleta;
  flagUrl?: string;
  orgExternalUrl?: string;
  disabledMods: Record<string, boolean>;
  hiddenFields: Record<string, Record<string, boolean>>;
  dataByMod: Record<string, Registro[]>;
  pdfsByMod: Record<string, Pdf[]>;
};

export function texto(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return "";
}
