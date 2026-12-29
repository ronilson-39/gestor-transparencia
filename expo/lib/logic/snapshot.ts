import { DEMO_DADOS, DEMO_PDFS } from "../data/demo.gen";
import { entidadeDe } from "../data/entidades";
import { MODULOS } from "../data/modulos.gen";
import { slug } from "../data/municipios";
import { MODS_SEM_ANO, temAno } from "./filters";
import { numero } from "./format";
import { type ModuloConfig, type Paleta, type Pdf, type Registro, type Snapshot, texto } from "./types";

export function moduloDe(id: string): ModuloConfig | undefined {
  return MODULOS.find((m) => m.id === id);
}

function trocarTextos(r: Registro, de: string | RegExp, para: string): Registro {
  const o: Registro = {};
  for (const k of Object.keys(r)) o[k] = typeof r[k] === "string" ? (r[k] as string).replace(de, para) : r[k];
  return o;
}

/** Dados de demonstração (fictícios) para um município e uma entidade. */
export function snapshotDemo(municipio: string, entidade: string): Snapshot {
  const s = slug(municipio);
  const dataByMod: Record<string, Registro[]> = {};
  for (const mod of MODULOS) {
    const base = (DEMO_DADOS[mod.id] ?? [])
      .filter((r) => (!r._ent || r._ent === entidade) && (!r._mun || r._mun === municipio))
      .map((r) => {
        const { _ent, _mun, ...resto } = r;
        return trocarTextos(resto, /\{slug\}/g, s);
      });
    // Uma cópia do primeiro registro no exercício anterior, para o seletor de ano ter o que mostrar.
    if (temAno(mod.id) && base.length > 0 && !base.some((r) => r.ano === "2025")) {
      base.push({ ...trocarTextos(base[0], /2026/g, "2025"), ano: "2025" });
    }
    dataByMod[mod.id] = base;
  }
  return {
    municipio,
    entidade,
    origem: "demo",
    disabledMods: {},
    hiddenFields: {},
    dataByMod,
    pdfsByMod: DEMO_PDFS,
  };
}

function objeto(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
}

function soBooleanos(o: Record<string, unknown>): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const k of Object.keys(o)) if (typeof o[k] === "boolean") out[k] = o[k] as boolean;
  return out;
}

/** Converte a resposta do Portal do Gestor. Módulo que não veio fica sem dados: nada de demonstração entra aqui. */
export function snapshotDaApi(json: unknown, municipio: string, entidade: string, recebidoEm: string): Snapshot {
  const raiz = objeto(json);
  if (!raiz || !objeto(raiz.dataByMod)) throw new Error("Resposta do Portal do Gestor em formato inesperado.");
  const par = `${municipio}__${entidade}`;

  const brutoDisabled = objeto(raiz.disabledMods) ?? {};
  const disabledMods = soBooleanos(objeto(brutoDisabled[par]) ?? brutoDisabled);

  const hiddenFields: Record<string, Record<string, boolean>> = {};
  const brutoHidden = objeto(raiz.hiddenFields) ?? {};
  for (const k of Object.keys(brutoHidden)) {
    const campos = objeto(brutoHidden[k]);
    if (!campos) continue;
    if (k.includes("::")) {
      const [escopo, mod] = k.split("::");
      if (escopo === par) hiddenFields[mod] = soBooleanos(campos);
    } else if (!hiddenFields[k]) hiddenFields[k] = soBooleanos(campos);
  }

  const dados = objeto(raiz.dataByMod) ?? {};
  const dataByMod: Record<string, Registro[]> = {};
  for (const k of Object.keys(dados)) {
    if (!Array.isArray(dados[k])) continue;
    dataByMod[k] = (dados[k] as unknown[])
      .map(objeto)
      .filter((r): r is Registro => r !== null)
      .filter((r) => !texto(r.entidade_ref) || texto(r.entidade_ref) === entidade);
  }

  const pdfsByMod: Record<string, Pdf[]> = {};
  const brutoPdfs = objeto(raiz.pdfsByMod) ?? {};
  for (const k of Object.keys(brutoPdfs)) {
    if (!Array.isArray(brutoPdfs[k])) continue;
    pdfsByMod[k] = (brutoPdfs[k] as unknown[])
      .map(objeto)
      .filter((p): p is Record<string, unknown> => p !== null)
      .map((p) => ({
        recordRef: texto(p.recordRef),
        slot: texto(p.slot),
        label: texto(p.label),
        name: texto(p.name),
        date: texto(p.date),
        url: texto(p.url) || undefined,
      }));
  }

  const paletas = objeto(raiz.customPalettes);
  const bandeiras = objeto(raiz.customFlags);
  const sites = objeto(raiz.orgExternalUrls);
  const paletaCustom = objeto(paletas?.[municipio]);
  return {
    municipio,
    entidade,
    origem: "api",
    updatedAt: texto(raiz.updatedAt) || undefined,
    recebidoEm,
    palette: ((paletaCustom && paletaCustom.primary ? paletaCustom : objeto(raiz.palette)) ?? undefined) as
      | Paleta
      | undefined,
    flagUrl: texto(bandeiras?.[municipio]) || texto(raiz.customFlagUrl) || undefined,
    orgExternalUrl: texto(sites?.[par]) || texto(raiz.orgExternalUrl) || undefined,
    disabledMods,
    hiddenFields,
    dataByMod,
    pdfsByMod,
  };
}

/** Módulo desativado: o valor do gestor (API) vence o padrão da entidade. */
export function moduloAtivo(snapshot: Snapshot, modId: string): boolean {
  if (modId in snapshot.disabledMods) return !snapshot.disabledMods[modId];
  return !entidadeDe(snapshot.entidade).desativados.includes(modId);
}

/** Módulos que aparecem nas listas: ativos, e nunca o rodapé. */
export function modulosVisiveis(snapshot: Snapshot): ModuloConfig[] {
  return MODULOS.filter((m) => m.id !== "rodape" && moduloAtivo(snapshot, m.id));
}

/** Com dados da API, um módulo que não veio na resposta ainda não foi publicado pelo órgão. */
export function publicado(snapshot: Snapshot, modId: string): boolean {
  return snapshot.origem === "demo" || modId in snapshot.dataByMod;
}

export function registrosDe(snapshot: Snapshot, modId: string): Registro[] {
  const lista = snapshot.dataByMod[modId] ?? [];
  if (modId !== "faq") return lista;
  return lista.filter((r) => {
    const esfera = texto(r.esfera_faq);
    return !esfera || esfera === "Todos" || esfera === snapshot.entidade;
  });
}

export function colunasVisiveis(snapshot: Snapshot, mod: ModuloConfig) {
  const ocultas = snapshot.hiddenFields[mod.id] ?? {};
  return mod.colunas.filter((c) => !ocultas[c.key]);
}

/** Anos do seletor: os que existem nos dados mais o ano atual, do mais novo ao mais antigo. */
export function anosDisponiveis(registros: Registro[], anoAtual: number): string[] {
  const anos = new Set<string>([String(anoAtual)]);
  for (const r of registros) if (/^\d{4}$/.test(texto(r.ano))) anos.add(texto(r.ano));
  return [...anos].sort((a, b) => Number(b) - Number(a));
}

/** O exercício dos indicadores: o ano atual quando há dados dele, senão o mais recente publicado. */
export function exercicio(snapshot: Snapshot, anoAtual: number): string {
  const anos = new Set<string>();
  for (const k of Object.keys(snapshot.dataByMod)) {
    if (MODS_SEM_ANO.includes(k)) continue;
    for (const r of snapshot.dataByMod[k]) if (/^\d{4}$/.test(texto(r.ano))) anos.add(texto(r.ano));
  }
  if (anos.size === 0 || anos.has(String(anoAtual))) return String(anoAtual);
  return [...anos].sort((a, b) => Number(b) - Number(a))[0];
}

export type Indicadores = { receitas: number; bancos: number; empenhos: number; itens: number };

/** Os quatro indicadores do Início, todos no mesmo exercício. */
export function indicadores(snapshot: Snapshot, ano: string): Indicadores {
  const doAno = (m: string) =>
    moduloAtivo(snapshot, m) ? (snapshot.dataByMod[m] ?? []).filter((r) => texto(r.ano) === ano) : [];
  const soma = (m: string, campo: string) => doAno(m).reduce((t, r) => t + (numero(r[campo]) ?? 0), 0);
  return {
    receitas: soma("receitas", "arrecadado"),
    bancos: soma("bancos", "saldo"),
    empenhos: doAno("despesas").length + doAno("licitacoes").length,
    itens: doAno("obras").length + doAno("almoxarifado").length + doAno("frotas").length,
  };
}

/** O registro do rodapé; sem ele, um padrão com o e-mail de transparência do município. */
export function rodapeDe(snapshot: Snapshot): Registro {
  const r = (snapshot.dataByMod.rodape ?? [])[0];
  if (r) return r;
  const e = entidadeDe(snapshot.entidade);
  return {
    orgao: `${e.curto} de ${snapshot.municipio}`,
    endereco: "",
    contatos: "",
    email: `transparencia@${slug(snapshot.municipio)}.am.gov.br`,
    horario: "",
    copyright: "",
  };
}

/** Redes sociais para os chips: sem repetidas, sem inativas e sem as que não têm link. */
export function redesAtivas(snapshot: Snapshot): { rede: string; url: string }[] {
  if (!moduloAtivo(snapshot, "redes_sociais")) return [];
  const vistas = new Set<string>();
  const out: { rede: string; url: string }[] = [];
  for (const r of snapshot.dataByMod.redes_sociais ?? []) {
    const rede = texto(r.rede);
    const url = texto(r.url);
    if (!rede || !/^https?:\/\//.test(url) || texto(r.situacao).toLowerCase() === "inativo") continue;
    if (vistas.has(rede.toLowerCase())) continue;
    vistas.add(rede.toLowerCase());
    out.push({ rede, url });
  }
  return out;
}
