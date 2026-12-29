import { useMemo } from "react";
import type { TextStyle } from "react-native";

import { paletaDe } from "./data/municipios";
import { useLoja } from "./store";
import { useAppColorScheme } from "./theme";

// Ideia do aplicativo: as cores da bandeira do município conduzem a consulta; o resto é papel claro e tinta.
const claro = {
  fundo: "#F8FAFC", cartao: "#FFFFFF", borda: "#E2E8F0", texto: "#0F172A", texto2: "#475569", texto3: "#64748B",
  seloFundo: "#E0F2FE", seloTexto: "#0369A1", indFundo: "#EFF6FF", indTexto: "#1E3A8A",
  avisoFundo: "#FFFBEB", avisoBorda: "#FCD34D", avisoTexto: "#78350F",
  perigoFundo: "#FEF2F2", perigoTexto: "#B91C1C", sucesso: "#10B981", sucessoTexto: "#047857",
};
const escuro: typeof claro = {
  fundo: "#0B1220", cartao: "#131C2E", borda: "#26334D", texto: "#F1F5F9", texto2: "#CBD5E1", texto3: "#94A3B8",
  seloFundo: "#0C2A3F", seloTexto: "#7DD3FC", indFundo: "#14213D", indTexto: "#BFDBFE",
  avisoFundo: "#2A2109", avisoBorda: "#8A6D1A", avisoTexto: "#FDE68A",
  perigoFundo: "#3A1414", perigoTexto: "#FCA5A5", sucesso: "#10B981", sucessoTexto: "#6EE7B7",
};
const contraste: typeof claro = {
  fundo: "#000000", cartao: "#0F0F0F", borda: "#FFFFFF", texto: "#FFFFFF", texto2: "#FFFFFF", texto3: "#FFFFFF",
  seloFundo: "#0F0F0F", seloTexto: "#FFE600", indFundo: "#0F0F0F", indTexto: "#FFE600",
  avisoFundo: "#0F0F0F", avisoBorda: "#FFE600", avisoTexto: "#FFE600",
  perigoFundo: "#0F0F0F", perigoTexto: "#FFE600", sucesso: "#FFE600", sucessoTexto: "#FFE600",
};

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hex(r: number, g: number, b: number): string {
  const p = (x: number) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0");
  return `#${p(r)}${p(g)}${p(b)}`;
}
function misturar(a: string, b: string, quanto: number): string {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return hex(r1 + (r2 - r1) * quanto, g1 + (g2 - g1) * quanto, b1 + (b2 - b1) * quanto);
}
function cinza(c: string): string {
  const [r, g, b] = rgb(c);
  const y = 0.299 * r + 0.587 * g + 0.114 * b;
  return hex(y, y, y);
}

export const FONTES = {
  titulo: "PlusJakartaSans_700Bold",
  tituloForte: "PlusJakartaSans_800ExtraBold",
  corpo: "Inter_400Regular",
  medio: "Inter_500Medium",
  semi: "Inter_600SemiBold",
  forte: "Inter_700Bold",
} as const;

export type Tema = ReturnType<typeof useTema>;

export function useTema() {
  const { prefs, snapshot } = useLoja();
  const esquema = useAppColorScheme();
  return useMemo(() => {
    const paleta = paletaDe(prefs.municipio, snapshot.palette);
    const hc = prefs.contraste;
    const base = hc ? contraste : esquema === "dark" ? escuro : claro;
    let cores = {
      ...base,
      /** Preenchimento de botões e do cabeçalho. */
      primaria: hc ? "#FFE600" : paleta.primary,
      primariaEscura: hc ? "#000000" : paleta.dark,
      sobrePrimaria: hc ? "#000000" : "#FFFFFF",
      /** A cor do município como texto ou ícone sobre o fundo. */
      primariaTexto: hc ? "#FFE600" : esquema === "dark" ? misturar(paleta.primary, "#FFFFFF", 0.55) : paleta.primary,
      destaque: hc ? "#FFE600" : paleta.accent,
      clara: hc ? "#0F0F0F" : esquema === "dark" ? misturar(paleta.primary, escuro.fundo, 0.8) : paleta.light,
      cabecalhoDe: hc ? "#000000" : paleta.primary,
      cabecalhoAte: hc ? "#0F0F0F" : paleta.dark,
      sobreCabecalho: "#FFFFFF",
    };
    if (prefs.cinza) {
      const c = { ...cores };
      for (const k of Object.keys(c) as (keyof typeof c)[]) c[k] = cinza(c[k]);
      cores = c;
    }
    const escala = prefs.escala;
    const dislexia = prefs.dislexia;
    /** Tamanho de fonte na escala escolhida pela pessoa. */
    const fs = (n: number) => Math.round(n * escala * 10) / 10;
    const tipo = (tamanho: number, familia: string): TextStyle => ({
      fontFamily: familia,
      fontSize: fs(tamanho),
      lineHeight: Math.round(fs(tamanho) * (dislexia ? 1.5 : 1.35)),
      letterSpacing: dislexia ? 0.6 : 0,
    });
    return {
      c: cores,
      fs,
      tipo,
      hc,
      escuro: esquema === "dark" || hc,
      destacar: prefs.destacar,
      bordaBotao: prefs.destacar ? 2.5 : 1,
      simples: prefs.simples,
    };
  }, [prefs, snapshot.palette, esquema]);
}
