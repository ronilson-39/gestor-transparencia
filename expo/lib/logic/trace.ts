import { moeda } from "./format";
import { type Pdf, type Registro, texto } from "./types";

export type ItemTrilha = { ref: string; titulo: string; subtitulo: string; extra: string; pdfs: Pdf[] };
export type EtapaTrilha = { ordem: number; tecnico: string; cidadao: string; modId: string; itens: ItemTrilha[] };

export const MODS_RASTREAVEIS = [
  "licitacoes", "contratos", "solicitacoes", "despesas", "obras", "almoxarifado", "patrimonio",
];

type Dados = Record<string, Registro[]>;
type Pdfs = Record<string, Pdf[]>;

const t = (r: Registro, k: string) => texto(r[k]);

function pdfsDe(pdfs: Pdfs, modId: string, ref: string): Pdf[] {
  return (pdfs[modId] ?? []).filter((p) => p.recordRef === ref);
}

/** Monta as 5 etapas Licitação → Contrato → Solicitação → Empenho → Entrega a partir de qualquer registro. */
export function montarTrilha(modId: string, registro: Registro, dados: Dados, pdfs: Pdfs = {}): EtapaTrilha[] {
  const licit = new Set<string>();
  const contr = new Set<string>();
  const solic = new Set<string>();
  let empenho = "";
  const add = (set: Set<string>, v: string) => {
    if (v) set.add(v);
  };

  if (modId === "licitacoes") add(licit, t(registro, "numero"));
  else if (modId === "contratos") {
    add(contr, t(registro, "numero"));
    add(licit, t(registro, "processo_origem"));
  } else if (modId === "solicitacoes") {
    add(solic, t(registro, "numero_sf"));
    add(contr, t(registro, "contrato_origem"));
  } else if (modId === "despesas") {
    empenho = t(registro, "numero_empenho");
    add(licit, t(registro, "licitacao_originaria"));
    add(contr, t(registro, "contrato_origem"));
    add(solic, t(registro, "solicitacao_origem"));
  } else add(contr, t(registro, "contrato_origem"));

  const contratos = dados.contratos ?? [];
  if (contr.size === 0) {
    for (const c of contratos) if (licit.has(t(c, "processo_origem"))) add(contr, t(c, "numero"));
  }
  for (const c of contratos) if (contr.has(t(c, "numero"))) add(licit, t(c, "processo_origem"));

  const e1 = (dados.licitacoes ?? []).filter((r) => licit.has(t(r, "numero")));
  const e2 = contratos.filter((r) => contr.has(t(r, "numero")));
  const e3 = (dados.solicitacoes ?? []).filter((r) =>
    solic.size > 0 ? solic.has(t(r, "numero_sf")) : contr.has(t(r, "contrato_origem")),
  );
  const e4 = (dados.despesas ?? []).filter((r) => {
    if (empenho) return t(r, "numero_empenho") === empenho;
    if (solic.size > 0) return solic.has(t(r, "solicitacao_origem"));
    return contr.has(t(r, "contrato_origem")) || licit.has(t(r, "licitacao_originaria"));
  });
  const doContrato = (m: string) => (dados[m] ?? []).filter((r) => contr.has(t(r, "contrato_origem")));
  const pat = doContrato("patrimonio");
  const obr = doContrato("obras");
  const alm = doContrato("almoxarifado");

  const entrega: ItemTrilha[] = [
    ...pat.map((r) => ({
      ref: t(r, "tombamento"),
      titulo: `Bem Patrimonial: ${t(r, "tombamento")} — ${t(r, "descricao")}`,
      subtitulo: [t(r, "secretaria"), t(r, "estado")].filter(Boolean).join(" • "),
      extra: `Valor: ${moeda(r.valor)}`,
      pdfs: pdfsDe(pdfs, "patrimonio", t(r, "tombamento")),
    })),
    ...obr.map((r) => ({
      ref: t(r, "obra"),
      titulo: `Obra: ${t(r, "obra")}`,
      subtitulo: [t(r, "situacao"), t(r, "execucao_pct")].filter(Boolean).join(" • "),
      extra: `Pago: ${moeda(r.valor_pago)} de ${moeda(r.valor_contratado)}`,
      pdfs: pdfsDe(pdfs, "obras", t(r, "obra")),
    })),
    ...alm.map((r) => ({
      ref: t(r, "item"),
      titulo: `Estoque: ${t(r, "item")} (${t(r, "quantidade")} un.)`,
      subtitulo: [t(r, "unidade"), t(r, "status")].filter(Boolean).join(" • "),
      extra: t(r, "validade") ? `Validade: ${t(r, "validade")}` : "",
      pdfs: pdfsDe(pdfs, "almoxarifado", t(r, "item")),
    })),
  ];
  const modEntrega = pat.length ? "patrimonio" : obr.length ? "obras" : alm.length ? "almoxarifado" : "patrimonio";

  return [
    {
      ordem: 1,
      tecnico: "Processo Administrativo / Licitação",
      cidadao: "1. Escolha da Empresa (Compra)",
      modId: "licitacoes",
      itens: e1.map((r) => ({
        ref: t(r, "numero"),
        titulo: `${t(r, "numero")} • ${t(r, "modalidade")}`,
        subtitulo: t(r, "objeto"),
        extra: `Estimado: ${moeda(r.valor_estimado)} • ${t(r, "link_pncp")}`,
        pdfs: pdfsDe(pdfs, "licitacoes", t(r, "numero")),
      })),
    },
    {
      ordem: 2,
      tecnico: "Contrato Administrativo",
      cidadao: "2. Contrato Assinado",
      modId: "contratos",
      itens: e2.map((r) => ({
        ref: t(r, "numero"),
        titulo: `${t(r, "numero")} • ${t(r, "contratado")}`,
        subtitulo: t(r, "objeto"),
        extra: `Valor: ${moeda(r.valor)} • Fiscal: ${t(r, "fiscal")}`,
        pdfs: pdfsDe(pdfs, "contratos", t(r, "numero")),
      })),
    },
    {
      ordem: 3,
      tecnico: "Solicitação de Fornecimento / Ordem de Serviço",
      cidadao: "3. Pedido de Entrega / Serviço",
      modId: "solicitacoes",
      itens: e3.map((r) => ({
        ref: t(r, "numero_sf"),
        titulo: `${t(r, "numero_sf")} • ${t(r, "status_sf")}`,
        subtitulo: t(r, "descricao"),
        extra: `Valor: ${moeda(r.valor_sf)}`,
        pdfs: pdfsDe(pdfs, "solicitacoes", t(r, "numero_sf")),
      })),
    },
    {
      ordem: 4,
      tecnico: "Empenho e Execução Financeira",
      cidadao: "4. Dinheiro Reservado e Pago",
      modId: "despesas",
      itens: e4.map((r) => ({
        ref: t(r, "numero_empenho"),
        titulo: `${t(r, "numero_empenho")} • ${t(r, "estagio")}`,
        subtitulo: t(r, "objeto"),
        extra: `Valor: ${moeda(r.valor)} • ${t(r, "credor")}`,
        pdfs: pdfsDe(pdfs, "despesas", t(r, "numero_empenho")),
      })),
    },
    {
      ordem: 5,
      tecnico: "Entrega / Execução (Obras, Estoque & Patrimônio)",
      cidadao: "5. Chegou na Cidade (Obra, Estoque ou Bem)",
      modId: modEntrega,
      itens: entrega,
    },
  ];
}
