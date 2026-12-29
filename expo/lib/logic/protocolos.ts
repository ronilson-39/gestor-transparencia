export type Canal = "esic" | "ouvidoria";

export type Protocolo = {
  id: string;
  canal: Canal;
  categoria: string;
  assunto: string;
  descricao: string;
  anonimo: boolean;
  contato?: string;
  municipio: string;
  entidade: string;
  criadoEm: string;
  /** "pendente": ainda só neste aparelho. "enviado": o órgão recebeu e devolveu o protocolo oficial. */
  status: "pendente" | "enviado";
  /** Número oficial, emitido apenas pelo servidor. */
  protocolo?: string;
  enviadoEm?: string;
  situacao?: string;
  mensagem?: string;
};

export const MAX_PROTOCOLOS = 50;

/** Referência local enquanto o envio está pendente; não é protocolo oficial e não inicia prazo legal. */
export function referenciaLocal(canal: Canal, ano: number, sorteio: number): string {
  const n = String(Math.floor(sorteio * 1_000_000)).padStart(6, "0");
  return `${canal === "esic" ? "LAI" : "OUV"}-${ano}-${n}`;
}

/** Mantém só os 50 mais recentes. */
export function guardar(lista: Protocolo[], novo: Protocolo): Protocolo[] {
  return [novo, ...lista.filter((p) => p.id !== novo.id)].slice(0, MAX_PROTOCOLOS);
}

export function marcarEnviado(
  lista: Protocolo[],
  id: string,
  resposta: { protocolo: string; status?: string; mensagem?: string; criadoEm?: string },
  agora: string,
): Protocolo[] {
  return lista.map((p) =>
    p.id === id
      ? {
          ...p,
          status: "enviado" as const,
          protocolo: resposta.protocolo,
          situacao: resposta.status,
          mensagem: resposta.mensagem,
          enviadoEm: resposta.criadoEm || agora,
        }
      : p,
  );
}
