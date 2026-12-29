import { useEffect, useMemo, useRef, useState } from "react";
import {
  BackHandler, FlatList, KeyboardAvoidingView, Platform, RefreshControl, View, useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated from "react-native-reanimated";

import { entidadeDe } from "@/lib/data/entidades";
import { MODULOS } from "@/lib/data/modulos.gen";
import { chave } from "@/lib/logic/format";
import { estadoInicial, filtrar, type EstadoFiltro, TODOS } from "@/lib/logic/filters";
import { exercicio, indicadores, moduloAtivo, moduloDe, modulosVisiveis, publicado, registrosDe } from "@/lib/logic/snapshot";
import { type ModuloConfig, type Registro, texto } from "@/lib/logic/types";
import { useEntrance, useReduceMotion } from "@/lib/motion";
import { useLoja } from "@/lib/store";
import { useTema } from "@/lib/tema";
import { useToastClearance } from "@/components/ui/Toast";

import { AindaDuvida, Institucional, Servicos, SobreFim, SobreInicio } from "./abas";
import { Botao, Campo, CartaoEsqueleto, Chip, Faixa, T, Vazio } from "./base";
import { ABAS, BarraAcessibilidade, Cabecalho, FonteDados, Navegacao, RedesSociais, Rodape } from "./chrome";
import { ConteudoInicio } from "./inicio";
import { CabecalhoModulo, CardFAQ, CartaoModulo, CartaoRegistro, CartaoUnidade, PainelFiltros } from "./modulo";
import { Janelas } from "./janelas";

const CATEGORIAS = [
  { id: "TODAS", nome: "Todas as Áreas" },
  { id: "INSTITUCIONAL", nome: "Institucional" },
  { id: "FISCAL", nome: "Fiscal & Finanças" },
  { id: "OPERACIONAL", nome: "Compras & Obras" },
  { id: "GOVERNANCA", nome: "Pessoas & Governança" },
];

type Linha =
  | { tipo: "modulos"; mods: ModuloConfig[]; id: string }
  | { tipo: "registro"; registro: Registro; grupo?: string; id: string };

export function Tela() {
  const t = useTema();
  const loja = useLoja();
  const { prefs, aba, modulo, snapshot, pronto, trocando } = loja;
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const lateral = width >= 600;
  const largura = Math.min(width - (lateral ? 96 + insets.left : 0), 900);
  const cols = largura >= 900 ? 3 : largura >= 600 ? 3 : 2;
  const lista = useRef<FlatList<Linha>>(null);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("TODAS");
  const [faqBusca, setFaqBusca] = useState("");
  const [filtro, setFiltro] = useState<EstadoFiltro>({ ano: TODOS, busca: "", valores: [] });
  const ano = exercicio(snapshot, new Date().getFullYear());
  const mod = modulo ? moduloDe(modulo.id) : undefined;
  const reduzir = useReduceMotion();
  const entrance = useEntrance("inicio");
  useToastClearance(lateral ? 0 : 74 + insets.bottom);

  useEffect(() => {
    setBusca("");
    setCategoria("TODAS");
    setFaqBusca("");
    lista.current?.scrollToOffset({ offset: 0, animated: false });
  }, [prefs.municipio, prefs.entidade]);

  useEffect(() => {
    if (mod) setFiltro(estadoInicial(mod, modulo?.todosOsAnos ? TODOS : ano, modulo?.busca ?? ""));
    lista.current?.scrollToOffset({ offset: 0, animated: false });
  }, [modulo?.chave]);

  useEffect(() => {
    lista.current?.scrollToOffset({ offset: 0, animated: false });
  }, [aba]);

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (loja.janelas.length > 0) { loja.fecharJanela(); return true; }
      if (modulo) { loja.fecharModulo(); return true; }
      if (aba !== "inicio") { loja.irAba("inicio"); return true; }
      return false;
    });
    return () => sub.remove();
  }, [loja, aba, modulo]);

  const modAtivo = mod ? moduloAtivo(snapshot, mod.id) : true;
  const base = mod ? registrosDe(snapshot, mod.id) : [];
  const registros = mod ? filtrar(mod, base, filtro, snapshot.hiddenFields[mod.id] ?? {}) : [];
  const faq = registrosDe(snapshot, "faq").filter((r) =>
    [texto(r.pergunta), texto(r.resposta), texto(r.categoria_faq)].some((s) => chave(s).includes(chave(faqBusca))),
  );
  const mods = modulosVisiveis(snapshot).filter((m) =>
    (categoria === "TODAS" || m.categoria === categoria) &&
    [m.nome, m.nomeCidadao, m.descricao, m.descricaoCidada, m.dimensao].some((s) => chave(s).includes(chave(busca))),
  );

  const linhas: Linha[] = useMemo(() => {
    if (mod && modAtivo) {
      if (mod.id === "organograma") {
        const grupos = [
          { niveis: ["Governança"], nome: t.simples ? "1. Quem Governa (Chefia Superior)" : "1. Governança" },
          { niveis: ["Secretaria", "Diretoria"], nome: "2. Secretarias e Diretorias" },
          { niveis: ["Coordenadoria", "Setor"], nome: "3. Coordenadorias e Setores" },
          { niveis: [], nome: "Outras Unidades" },
        ];
        const conhecidos = grupos.flatMap((g) => g.niveis);
        return grupos.flatMap((g) => {
          const rs = registros.filter((r) => g.niveis.length ? g.niveis.includes(texto(r.nivel)) : !conhecidos.includes(texto(r.nivel)));
          return rs.map((r, i) => ({ tipo: "registro" as const, registro: r, id: `${g.nome}-${i}`, grupo: i === 0 ? `${g.nome} (${rs.length})` : undefined }));
        });
      }
      return registros.map((r, i) => ({ tipo: "registro", registro: r, id: `r-${i}` }));
    }
    if (!mod && aba === "consulta") {
      const linhas: Linha[] = [];
      for (let i = 0; i < mods.length; i += cols) linhas.push({ tipo: "modulos", mods: mods.slice(i, i + cols), id: `m-${i}` });
      return linhas;
    }
    if (!mod && aba === "sobre") return faq.map((r, i) => ({ tipo: "registro", registro: r, id: `f-${i}` }));
    return [];
  }, [mod, modAtivo, registros, aba, mods, cols, faq, t.simples]);

  const resumo = () => {
    if (mod) return `${t.simples ? mod.nomeCidadao : mod.nome}. ${t.simples ? mod.descricaoCidada : mod.descricao}. Exibindo ${registros.length} registros.`;
    if (aba === "inicio") return `Transparência AM. ${entidadeDe(prefs.entidade).curto} de ${prefs.municipio}. ${snapshot.origem === "demo" ? "Dados de demonstração, fictícios." : "Dados do Portal do Gestor."} Pesquisa Rápida no Portal. No exercício ${ano}, o total de receitas é ${indicadores(snapshot, ano).receitas.toLocaleString("pt-BR")} reais. Você pode consultar gastos, licitações, contratos, obras e salários, ou fazer um pedido e-SIC e falar com a Ouvidoria.`;
    return `${ABAS.find((a) => a.id === aba)?.rotulo}. ${prefs.municipio}. ${aba === "servicos" ? "Envie pedidos de informação, manifestações na Ouvidoria e consulte serviços de saúde e educação." : aba === "consulta" ? "Explore receitas, empenhos, licitações, contratos, obras, servidores e patrimônio." : aba === "institucional" ? "Conheça a estrutura administrativa, leis municipais, proteção de dados e canais oficiais." : "Entenda como acompanhar o dinheiro público, seus direitos pela LAI e tire dúvidas rápidas."}`;
  };
  const aoTopo = () => lista.current?.scrollToOffset({ offset: 0, animated: !reduzir });

  const cabecalho = (
    <View>
      <Cabecalho />
      <View className="px-margin pt-inset" style={{ width: largura, alignSelf: "center" }}>
        <View className="mb-group"><FonteDados /></View>
        {trocando || !pronto ? (
          <View className="gap-item"><CartaoEsqueleto /><CartaoEsqueleto /></View>
        ) : mod ? (
          <View className="gap-group mb-item">
            <CabecalhoModulo mod={mod} />
            {!modAtivo ? <Vazio texto={`Este módulo não está disponível para ${prefs.entidade}.`} /> : (
              <>
                {mod.id === "organograma" && snapshot.orgExternalUrl ? (
                  <Botao rotulo="Organograma oficial no site institucional — Abrir ↗" variante="suave" aoTocar={() => { import("react-native").then(({ Linking }) => Linking.openURL(snapshot.orgExternalUrl!)); }} />
                ) : null}
                <PainelFiltros mod={mod} estado={filtro} mudar={setFiltro} total={base.length} exibidos={registros} anoPadrao={ano} />
              </>
            )}
          </View>
        ) : aba === "inicio" ? (
          <Animated.View entering={entrance()}><ConteudoInicio ano={ano} largura={largura} /></Animated.View>
        ) : aba === "institucional" ? <Institucional /> : aba === "servicos" ? <Servicos /> : aba === "consulta" ? (
          <View className="gap-item mb-item">
            <Faixa rotulo="DADOS ABERTOS • PORTAL DA TRANSPARÊNCIA" titulo={t.simples ? "O que você quer consultar?" : "Consulta Pública"} texto="Explore receitas, empenhos, licitações, contratos, obras, servidores e patrimônio." />
            <Campo placeholder="Filtrar módulos (ex: Empenhos, Obras, RH...)" value={busca} onChangeText={setBusca} aoLimpar={() => setBusca("")} />
            <View className="flex-row flex-wrap gap-stack">
              {CATEGORIAS.map((c) => <Chip key={c.id} rotulo={c.nome} ativo={categoria === c.id} aoTocar={() => setCategoria(c.id)} />)}
            </View>
            <T t={13} cor={t.c.texto3}>{mods.length} áreas de consulta</T>
          </View>
        ) : (
          <View className="gap-item mb-item">
            <SobreInicio />
            <Campo placeholder="Buscar dúvida (ex: ouvidoria, prazo, obra...)" value={faqBusca} onChangeText={setFaqBusca} aoLimpar={() => setFaqBusca("")} />
          </View>
        )}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView className="flex-1" style={{ flex: 1, backgroundColor: t.c.fundo }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={{ paddingTop: insets.top, backgroundColor: t.c.fundo }}><BarraAcessibilidade resumo={resumo} /></View>
      <View className="flex-1 flex-row">
        {lateral ? <Navegacao lateral /> : null}
        <FlatList
          ref={lista}
          data={linhas}
          keyExtractor={(r) => r.id}
          renderItem={({ item }) => (
            <View style={{ width: largura, alignSelf: "center", paddingHorizontal: 20, marginBottom: 12 }}>
              {item.tipo === "modulos" ? (
                <View className="flex-row gap-item">{item.mods.map((m) => <View key={m.id} style={{ width: (largura - 40 - 12 * (cols - 1)) / cols }}><CartaoModulo mod={m} /></View>)}</View>
              ) : mod?.id === "organograma" ? <CartaoUnidade registro={item.registro} grupo={item.grupo} /> : mod?.id === "faq" || (!mod && aba === "sobre") ? <CardFAQ registro={item.registro} /> : mod ? <CartaoRegistro mod={mod} registro={item.registro} /> : null}
            </View>
          )}
          ListHeaderComponent={cabecalho}
          ListEmptyComponent={
            mod && modAtivo && pronto && !trocando ? (
              <View style={{ width: largura, alignSelf: "center", paddingHorizontal: 20 }}><Vazio texto={publicado(snapshot, mod.id) ? "Nenhum registro encontrado para os filtros selecionados." : "Ainda não publicado pelo órgão"} /></View>
            ) : !mod && (aba === "consulta" || aba === "sobre") && pronto ? (
              <View style={{ width: largura, alignSelf: "center", paddingHorizontal: 20 }}><Vazio texto={aba === "consulta" ? `Nenhuma área encontrada para "${busca}".` : "Nenhuma dúvida encontrada."} /></View>
            ) : undefined
          }
          ListFooterComponent={
            <View style={{ width: largura, alignSelf: "center", paddingHorizontal: 20 }}>
              <View className="mt-group">
                {!mod && aba === "sobre" ? <SobreFim /> : mod?.id === "faq" ? <AindaDuvida /> : !mod && aba === "inicio" ? <RedesSociais /> : null}
              </View>
              <Rodape aoTopo={aoTopo} />
            </View>
          }
          contentContainerStyle={{ paddingBottom: 24 + (lateral ? insets.bottom : 0) }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={loja.sinc.estado === "sincronizando"} onRefresh={loja.sincronizar} tintColor={t.c.primariaTexto} colors={[t.c.primariaTexto]} />}
          initialNumToRender={6}
          maxToRenderPerBatch={6}
          windowSize={7}
        />
      </View>
      {!lateral ? <Navegacao lateral={false} /> : null}
      <Janelas resumo={resumo} />
    </KeyboardAvoidingView>
  );
}
