import { Platform } from "react-native";

import { API } from "./config";
import { snapshotDaApi } from "./logic/snapshot";
import type { Snapshot } from "./logic/types";

export class ErroApi extends Error {}

function host(): string {
  return API.baseUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
}

function cabecalhos(): Record<string, string> {
  const plataforma = Platform.OS === "ios" ? "iOS" : Platform.OS === "android" ? "Android" : "Web";
  const h: Record<string, string> = {
    Accept: "application/json",
    "X-Client-Platform": `TransparenciaAM-${plataforma}/1.0`,
  };
  if (API.token) {
    if (API.modo === "headers") {
      h["X-API-Token"] = API.token;
      h["X-Portal-Token"] = API.token;
    } else h.Authorization = `Bearer ${API.token}`;
  }
  return h;
}

async function pedir(rota: string, corpo?: unknown): Promise<unknown> {
  if (!/^https:\/\//i.test(API.baseUrl)) throw new ErroApi("O endereço do Portal do Gestor precisa usar HTTPS.");
  const controle = new AbortController();
  const relogio = setTimeout(() => controle.abort(), API.tempoLimiteMs);
  let resposta: Response;
  try {
    resposta = await fetch(API.baseUrl + rota, {
      method: corpo ? "POST" : "GET",
      headers: corpo ? { ...cabecalhos(), "Content-Type": "application/json" } : cabecalhos(),
      body: corpo ? JSON.stringify(corpo) : undefined,
      signal: controle.signal,
    });
  } catch {
    throw new ErroApi(`Sem conexão com ${host()}.`);
  } finally {
    clearTimeout(relogio);
  }
  if (resposta.status === 401) {
    throw new ErroApi("Token não autorizado ou expirado (HTTP 401). Verifique o token configurado.");
  }
  if (resposta.status === 403) {
    throw new ErroApi("Acesso negado pelo servidor receptor (HTTP 403). Confirme as permissões do token.");
  }
  if (resposta.status === 404) throw new ErroApi("Endereço do Portal do Gestor não encontrado (HTTP 404).");
  if (!resposta.ok) throw new ErroApi(`API retornou HTTP ${resposta.status}.`);
  try {
    return await resposta.json();
  } catch {
    throw new ErroApi("O Portal do Gestor respondeu em formato inesperado.");
  }
}

export async function buscarSnapshot(municipio: string, entidade: string): Promise<Snapshot> {
  const q = `municipio=${encodeURIComponent(municipio)}&entidade=${encodeURIComponent(entidade)}`;
  const json = await pedir(`api/v1/portal/snapshot?${q}`);
  try {
    return snapshotDaApi(json, municipio, entidade, new Date().toISOString());
  } catch {
    throw new ErroApi("O Portal do Gestor respondeu em formato inesperado.");
  }
}

export type RespostaProtocolo = { protocolo: string; status?: string; mensagem?: string; criadoEm?: string };

function lerResposta(json: unknown): RespostaProtocolo {
  const o = (json ?? {}) as Record<string, unknown>;
  const protocolo = typeof o.protocolo === "string" ? o.protocolo.trim() : "";
  // Sem número devolvido pelo servidor, o pedido não conta como entregue.
  if (!protocolo) throw new ErroApi("O servidor não devolveu o número do protocolo.");
  const s = (k: string) => (typeof o[k] === "string" ? (o[k] as string) : undefined);
  return { protocolo, status: s("status"), mensagem: s("mensagem"), criadoEm: s("criadoEm") };
}

export async function enviarEsic(c: {
  municipio: string; entidade: string; assunto: string; descricao: string; contato?: string;
}): Promise<RespostaProtocolo> {
  return lerResposta(await pedir("api/v1/esic/pedidos", c));
}

export async function enviarOuvidoria(c: {
  municipio: string; entidade: string; tipo: string; assunto: string; descricao: string; anonimo: boolean;
  contato?: string;
}): Promise<RespostaProtocolo> {
  return lerResposta(await pedir("api/v1/ouvidoria/manifestacoes", c));
}
