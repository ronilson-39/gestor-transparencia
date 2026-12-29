import { texto } from "./types";

/** Lê um número de um valor publicado: 1200, "1200", "1.200,50" ou "R$ 1.200". */
export function numero(v: unknown): number | null {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const s = texto(v).trim();
  if (!s) return null;
  let limpo = s.replace(/[^\d.,-]/g, "");
  if (!/\d/.test(limpo)) return null;
  if (limpo.includes(",")) limpo = limpo.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(limpo)) limpo = limpo.replace(/\./g, "");
  const n = Number(limpo);
  return Number.isFinite(n) ? n : null;
}

function milhar(inteiro: number): string {
  return String(Math.abs(inteiro)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Moeda em R$ sem centavos: 385000 → "R$ 385.000". */
export function moeda(v: unknown): string {
  const n = numero(v);
  if (n === null) return "—";
  const r = Math.round(n);
  return `${r < 0 ? "-" : ""}R$ ${milhar(r)}`;
}

/** Moeda curta para indicadores: 119100000 → "R$ 119,1 mi". */
export function moedaCurta(n: number): string {
  const abs = Math.abs(n);
  const um = (x: number) => x.toFixed(1).replace(".", ",").replace(/,0$/, "");
  if (abs >= 1e9) return `R$ ${um(n / 1e9)} bi`;
  if (abs >= 1e6) return `R$ ${um(n / 1e6)} mi`;
  if (abs >= 1e3) return `R$ ${um(n / 1e3)} mil`;
  return moeda(n);
}

export function plural(n: number, um: string, varios: string): string {
  return `${n} ${n === 1 ? um : varios}`;
}

export function semAcento(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Para comparar textos sem diferenciar maiúsculas nem acentos. */
export function chave(s: string): string {
  return semAcento(s).toLowerCase().trim();
}

/** Data e hora locais no formato 18/11/2026 10:00. */
export function dataHora(iso: string | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (x: number) => String(x).padStart(2, "0");
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
