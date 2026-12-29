import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AppState } from "react-native";

import { useToast } from "@/components/ui/Toast";

import { buscarSnapshot, enviarEsic, enviarOuvidoria, ErroApi } from "./api";
import { entidadeDe } from "./data/entidades";
import { ENTIDADE_INICIAL, MUNICIPIO_INICIAL, MUNICIPIOS } from "./data/municipios";
import { type Canal, guardar, marcarEnviado, type Protocolo, referenciaLocal } from "./logic/protocolos";
import { snapshotDemo } from "./logic/snapshot";
import type { Pdf, Registro, Snapshot } from "./logic/types";
import { falar as falarTexto, pararVoz } from "./voz";

export type Aba = "inicio" | "institucional" | "consulta" | "servicos" | "sobre";

export type Prefs = {
  municipio: string;
  entidade: string;
  simples: boolean;
  contraste: boolean;
  escala: number;
  dislexia: boolean;
  cinza: boolean;
  destacar: boolean;
};

export const PREFS_PADRAO: Prefs = {
  municipio: MUNICIPIO_INICIAL,
  entidade: ENTIDADE_INICIAL,
  simples: false,
  contraste: false,
  escala: 1,
  dislexia: false,
  cinza: false,
  destacar: false,
};

export type Janela =
  | { tipo: "municipio" }
  | { tipo: "esic" }
  | { tipo: "ouvidoria" }
  | { tipo: "acessibilidade" }
  | { tipo: "protocolos" }
  | { tipo: "rastreio"; modId: string; registro: Registro }
  | { tipo: "unidade"; registro: Registro }
  | { tipo: "pdf"; pdf: Pdf }
  | { tipo: "opcoes"; titulo: string; opcoes: string[]; valor: string; aoEscolher: (v: string) => void };

export type ModuloAberto = { id: string; busca?: string; todosOsAnos?: boolean; chave: number };

type Sinc = { estado: "parado" | "sincronizando" | "erro"; mensagem?: string };

type Loja = {
  pronto: boolean;
  prefs: Prefs;
  snapshot: Snapshot;
  trocando: boolean;
  sinc: Sinc;
  protocolos: Protocolo[];
  aba: Aba;
  modulo: ModuloAberto | null;
  janelas: Janela[];
  falando: boolean;
  mudarPref: (p: Partial<Prefs>) => void;
  restaurarAcessibilidade: () => void;
  aplicarMunicipio: (municipio: string, entidade: string) => void;
  sincronizar: () => void;
  irAba: (a: Aba) => void;
  abrirModulo: (id: string, opcoes?: { busca?: string; todosOsAnos?: boolean }) => void;
  fecharModulo: () => void;
  abrirJanela: (j: Janela) => void;
  trocarJanela: (j: Janela) => void;
  fecharJanela: () => void;
  fecharJanelas: () => void;
  registrar: (p: {
    canal: Canal; categoria: string; assunto: string; descricao: string; anonimo: boolean; contato?: string;
  }) => Promise<Protocolo>;
  reenviarPendentes: () => Promise<void>;
  ouvir: (texto: string) => void;
  parar: () => void;
  avisar: (mensagem: string) => void;
};

const Contexto = createContext<Loja | null>(null);

const K_PREFS = "preferences";
const K_PROTOCOLOS = "protocols_json";
const kCache = (m: string, e: string) => `snapshot_cache_${m}_${e}`;

export function useLoja(): Loja {
  const v = useContext(Contexto);
  if (!v) throw new Error("useLoja fora do provedor");
  return v;
}

export function ProvedorLoja({ children }: { children: ReactNode }) {
  const toast = useToast();
  const [pronto, setPronto] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(PREFS_PADRAO);
  const [snapshot, setSnapshot] = useState<Snapshot>(() => snapshotDemo(MUNICIPIO_INICIAL, ENTIDADE_INICIAL));
  const [trocando, setTrocando] = useState(false);
  const [sinc, setSinc] = useState<Sinc>({ estado: "parado" });
  const [protocolos, setProtocolos] = useState<Protocolo[]>([]);
  const [aba, setAba] = useState<Aba>("inicio");
  const [modulo, setModulo] = useState<ModuloAberto | null>(null);
  const [janelas, setJanelas] = useState<Janela[]>([]);
  const [falando, setFalando] = useState(false);

  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const protocolosRef = useRef(protocolos);
  protocolosRef.current = protocolos;
  const pedido = useRef(0);
  const reenviando = useRef(false);

  const avisar = useCallback((mensagem: string) => toast.show({ message: mensagem, duration: 2600 }), [toast]);

  const salvarProtocolos = useCallback((lista: Protocolo[]) => {
    protocolosRef.current = lista;
    setProtocolos(lista);
    AsyncStorage.setItem(K_PROTOCOLOS, JSON.stringify(lista)).catch(() => {});
  }, []);

  const enviar = useCallback(async (p: Protocolo) => {
    const comum = { municipio: p.municipio, entidade: p.entidade, assunto: p.assunto, descricao: p.descricao };
    const contato = p.anonimo ? undefined : p.contato || undefined;
    return p.canal === "esic"
      ? enviarEsic({ ...comum, contato })
      : enviarOuvidoria({ ...comum, tipo: p.categoria, anonimo: p.anonimo, contato });
  }, []);

  /** Tenta de novo cada pedido que ainda não chegou ao órgão. */
  const reenviarPendentes = useCallback(async () => {
    if (reenviando.current) return;
    reenviando.current = true;
    try {
      for (const p of protocolosRef.current.filter((x) => x.status === "pendente")) {
        try {
          const r = await enviar(p);
          salvarProtocolos(marcarEnviado(protocolosRef.current, p.id, r, new Date().toISOString()));
        } catch {
          break;
        }
      }
    } finally {
      reenviando.current = false;
    }
  }, [enviar, salvarProtocolos]);

  const sincronizarPar = useCallback(
    async (municipio: string, entidade: string) => {
      const meu = ++pedido.current;
      setSinc({ estado: "sincronizando" });
      try {
        const novo = await buscarSnapshot(municipio, entidade);
        if (meu !== pedido.current) return;
        setSnapshot(novo);
        setSinc({ estado: "parado" });
        AsyncStorage.setItem(kCache(municipio, entidade), JSON.stringify(novo)).catch(() => {});
        reenviarPendentes();
      } catch (e) {
        if (meu !== pedido.current) return;
        setSinc({
          estado: "erro",
          mensagem: e instanceof ErroApi ? e.message : "Não foi possível atualizar os dados agora.",
        });
      }
    },
    [reenviarPendentes],
  );

  const carregarPar = useCallback(
    async (municipio: string, entidade: string) => {
      setTrocando(true);
      let salvo: Snapshot | null = null;
      try {
        const bruto = await AsyncStorage.getItem(kCache(municipio, entidade));
        if (bruto) {
          const lido = JSON.parse(bruto) as Snapshot;
          if (lido && lido.origem === "api" && lido.dataByMod) salvo = lido;
        }
      } catch {
        salvo = null;
      }
      setSnapshot(salvo ?? snapshotDemo(municipio, entidade));
      setTrocando(false);
      sincronizarPar(municipio, entidade);
    },
    [sincronizarPar],
  );

  useEffect(() => {
    let vivo = true;
    (async () => {
      let p = PREFS_PADRAO;
      try {
        const [brutoPrefs, brutoProt] = await Promise.all([
          AsyncStorage.getItem(K_PREFS),
          AsyncStorage.getItem(K_PROTOCOLOS),
        ]);
        if (brutoPrefs) {
          const lido = { ...PREFS_PADRAO, ...(JSON.parse(brutoPrefs) as Partial<Prefs>) };
          if (MUNICIPIOS.includes(lido.municipio) && entidadeDe(lido.entidade).id === lido.entidade) p = lido;
        }
        if (brutoProt) {
          const lista = JSON.parse(brutoProt) as Protocolo[];
          if (Array.isArray(lista)) {
            protocolosRef.current = lista;
            if (vivo) setProtocolos(lista);
          }
        }
      } catch {
        p = PREFS_PADRAO;
      }
      if (!vivo) return;
      setPrefs(p);
      prefsRef.current = p;
      setPronto(true);
      carregarPar(p.municipio, p.entidade);
    })();
    return () => {
      vivo = false;
    };
    // Só na abertura do aplicativo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (estado) => {
      if (estado === "active") reenviarPendentes();
    });
    return () => sub.remove();
  }, [reenviarPendentes]);

  const mudarPref = useCallback((p: Partial<Prefs>) => {
    const novo = { ...prefsRef.current, ...p };
    prefsRef.current = novo;
    setPrefs(novo);
    AsyncStorage.setItem(K_PREFS, JSON.stringify(novo)).catch(() => {});
  }, []);

  const parar = useCallback(() => {
    pararVoz();
    setFalando(false);
  }, []);

  const valor = useMemo<Loja>(
    () => ({
      pronto, prefs, snapshot, trocando, sinc, protocolos, aba, modulo, janelas, falando,
      mudarPref,
      restaurarAcessibilidade: () => {
        mudarPref({ contraste: false, escala: 1, dislexia: false, cinza: false, destacar: false });
        avisar("Configurações de acessibilidade restauradas.");
      },
      aplicarMunicipio: (municipio, entidade) => {
        mudarPref({ municipio, entidade });
        setModulo(null);
        setJanelas([]);
        parar();
        carregarPar(municipio, entidade);
        avisar(`${municipio} • ${entidadeDe(entidade).curto}`);
      },
      sincronizar: () => sincronizarPar(prefsRef.current.municipio, prefsRef.current.entidade),
      irAba: (a) => {
        setModulo(null);
        setAba(a);
      },
      abrirModulo: (id, opcoes) => {
        setJanelas([]);
        setModulo({ id, busca: opcoes?.busca, todosOsAnos: opcoes?.todosOsAnos, chave: Date.now() });
      },
      fecharModulo: () => setModulo(null),
      abrirJanela: (j) => setJanelas((l) => [...l, j]),
      trocarJanela: (j) => setJanelas((l) => [...l.slice(0, -1), j]),
      fecharJanela: () => setJanelas((l) => l.slice(0, -1)),
      fecharJanelas: () => setJanelas([]),
      registrar: async (dados) => {
        const agora = new Date();
        const novo: Protocolo = {
          id: referenciaLocal(dados.canal, agora.getFullYear(), Math.random()),
          canal: dados.canal,
          categoria: dados.categoria,
          assunto: dados.assunto.trim(),
          descricao: dados.descricao.trim(),
          anonimo: dados.anonimo,
          contato: dados.anonimo ? undefined : dados.contato?.trim() || undefined,
          municipio: prefsRef.current.municipio,
          entidade: prefsRef.current.entidade,
          criadoEm: agora.toISOString(),
          status: "pendente",
        };
        // Guardado antes do envio: o texto da pessoa nunca se perde.
        salvarProtocolos(guardar(protocolosRef.current, novo));
        try {
          const r = await enviar(novo);
          salvarProtocolos(marcarEnviado(protocolosRef.current, novo.id, r, new Date().toISOString()));
        } catch {
          // Fica pendente; o aplicativo tenta de novo sozinho.
        }
        return protocolosRef.current.find((x) => x.id === novo.id) ?? novo;
      },
      reenviarPendentes,
      ouvir: (texto) => {
        if (falarTexto(texto, () => setFalando(false))) {
          setFalando(true);
          avisar("Iniciando leitura em voz alta.");
        } else avisar("A leitura em voz alta não está disponível neste aparelho.");
      },
      parar: () => {
        parar();
        avisar("Leitura em voz alta interrompida.");
      },
      avisar,
    }),
    [
      pronto, prefs, snapshot, trocando, sinc, protocolos, aba, modulo, janelas, falando, mudarPref, avisar, parar,
      carregarPar, sincronizarPar, salvarProtocolos, enviar, reenviarPendentes,
    ],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
