// Conexão com o Portal do Gestor. O endereço e o token vêm da configuração do aplicativo, nunca do código das telas.


const base = (process.env.EXPO_PUBLIC_PORTAL_API_URL ?? "https://portal.municipiotransparente.am.gov.br/").trim();

export const API = {
  /** Sempre HTTPS: um endereço sem HTTPS é recusado antes de qualquer pedido. */
  baseUrl: base.endsWith("/") ? base : `${base}/`,
  // Sem token no aplicativo: uma credencial privada deve ficar num serviço intermediário, nunca no pacote do app.
  token: "",
  /** "bearer": Authorization: Bearer. "headers": X-API-Token + X-Portal-Token. O token nunca vai na URL. */
  modo: (process.env.EXPO_PUBLIC_PORTAL_AUTH_MODE === "headers" ? "headers" : "bearer") as "bearer" | "headers",
  tempoLimiteMs: 20000,
};

export const RADAR_URL = "https://radardatransparencia.atricon.org.br/";
export const VLIBRAS_URL = "https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras";
