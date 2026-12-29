import { semAcento } from "../logic/format";
import type { Paleta } from "../logic/types";
import { BANDEIRAS } from "./bandeiras.gen";

export const MUNICIPIOS: string[] = [
  "Alvarães", "Amaturá", "Anamã", "Anori", "Apuí", "Atalaia do Norte", "Autazes", "Barcelos", "Barreirinha",
  "Benjamin Constant", "Beruri", "Boa Vista do Ramos", "Boca do Acre", "Borba", "Caapiranga", "Canutama", "Carauari",
  "Careiro", "Careiro da Várzea", "Coari", "Codajás", "Eirunepé", "Envira", "Fonte Boa", "Guajará", "Humaitá",
  "Ipixuna", "Iranduba", "Itacoatiara", "Itamarati", "Itapiranga", "Japurá", "Juruá", "Jutaí", "Lábrea", "Manacapuru",
  "Manaquiri", "Manaus", "Manicoré", "Maraã", "Maués", "Nhamundá", "Nova Olinda do Norte", "Novo Airão",
  "Novo Aripuanã", "Parintins", "Pauini", "Presidente Figueiredo", "Rio Preto da Eva", "Santa Isabel do Rio Negro",
  "Santo Antônio do Içá", "São Gabriel da Cachoeira", "São Paulo de Olivença", "São Sebastião do Uatumã", "Silves",
  "Tabatinga", "Tapauá", "Tefé", "Tonantins", "Uarini", "Urucará", "Urucurituba",
];

export const MUNICIPIO_INICIAL = "Iranduba";
export const ENTIDADE_INICIAL = "Poder Executivo";

const p = (primary: string, dark: string, accent: string, light: string, desc: string): Paleta => ({
  primary, dark, accent, light, desc,
});

export const PALETAS: Record<string, Paleta> = {
  Iranduba: p("#007a3d", "#004d26", "#f5b800", "#eef8f2", "Verde-bandeira e Amarelo"),
  Manaus: p("#0055a4", "#003366", "#f5b800", "#edf4fc", "Azul Royal e Amarelo"),
  Parintins: p("#004494", "#002859", "#d91e2a", "#edf2fb", "Azul e Vermelho"),
  Itacoatiara: p("#0d6e4f", "#074733", "#f2b705", "#edf7f3", "Verde e Ouro"),
  Manacapuru: p("#0b6e35", "#064521", "#eab308", "#eef8f1", "Verde e Amarelo"),
  Coari: p("#006837", "#004223", "#f7b500", "#eef7f2", "Verde-esmeralda e Dourado"),
  Tefé: p("#005b96", "#00385e", "#16a34a", "#edf5fb", "Azul e Verde"),
  Tabatinga: p("#046a38", "#024223", "#0284c7", "#edf7f2", "Verde Amazônico e Azul"),
  Maués: p("#0f6a38", "#094222", "#dc2626", "#eef7f2", "Verde Guaraná e Vermelho"),
  Humaitá: p("#1d4ed8", "#1e3a8a", "#f59e0b", "#eff4fe", "Azul e Ouro"),
  "Presidente Figueiredo": p("#047857", "#064e3b", "#0ea5e9", "#ecf8f3", "Verde Floresta e Azul"),
  "Santo Antônio do Içá": p("#0369a1", "#0c4a6e", "#f5b800", "#ecf6fb", "Azul Solimões e Amarelo"),
};

export const PALETAS_RESERVA: Paleta[] = [
  p("#006837", "#004625", "#f5b800", "#eef7f2", "Verde e Ouro (AM)"),
  p("#0055a4", "#00356b", "#f59e0b", "#edf4fc", "Azul e Ouro (AM)"),
  p("#0f766e", "#134e4a", "#eab308", "#edf8f7", "Verde-Rio e Amarelo (AM)"),
];

function hexValido(v: unknown): v is string {
  return typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v);
}

/** A paleta do município: a da API quando válida, a da tabela, ou uma das três de reserva pelo nome. */
export function paletaDe(municipio: string, daApi?: Partial<Paleta> | null): Paleta {
  if (daApi && hexValido(daApi.primary) && hexValido(daApi.dark) && hexValido(daApi.accent) && hexValido(daApi.light)) {
    return { primary: daApi.primary, dark: daApi.dark, accent: daApi.accent, light: daApi.light, desc: daApi.desc };
  }
  const fixa = PALETAS[municipio];
  if (fixa) return fixa;
  let soma = 0;
  for (let i = 0; i < municipio.length; i++) soma += municipio.charCodeAt(i);
  return PALETAS_RESERVA[soma % 3];
}

/** Nome sem acentos nem espaços, em minúsculas: "Santo Antônio do Içá" → "santoantoniodoica". */
export function slug(municipio: string): string {
  return semAcento(municipio).toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Até 2 letras para o quadro que substitui a bandeira. */
export function iniciais(municipio: string): string {
  const palavras = municipio.split(/\s+/).filter((w) => !/^(de|do|da|dos|das)$/i.test(w));
  if (palavras.length >= 2) return (palavras[0][0] + palavras[1][0]).toUpperCase();
  return municipio.slice(0, 2).toUpperCase();
}

/** Endereço da bandeira: o da API, ou a imagem do Wikimedia Commons (SVG entregue como PNG). */
export function bandeiraUrl(municipio: string, daApi?: string): string | null {
  if (daApi && /^https:\/\//.test(daApi)) return daApi;
  const arquivo = BANDEIRAS[municipio];
  if (!arquivo) return null;
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo)}?width=320`;
}
