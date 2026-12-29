import { type AndroidSymbol, type SFSymbol, SymbolView } from "expo-symbols";
import { type ReactNode, useEffect } from "react";
import {
  ActivityIndicator, Pressable, Text, TextInput, type TextInputProps, type TextProps, View, type ViewProps,
} from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

import { tick } from "@/lib/haptics";
import { useReduceMotion } from "@/lib/motion";
import { FONTES, useTema } from "@/lib/tema";
import { cn } from "@/lib/utils";

// Um nome por ícone do aplicativo: símbolo do iPhone e símbolo Material (Android e Quick view).
const ICONES = {
  receitas: ["dollarsign.circle", "attach_money"],
  despesas: ["doc.text", "receipt_long"],
  bancos: ["building.columns", "account_balance"],
  convenios: ["person.2", "handshake"],
  renuncias: ["percent", "percent"],
  emendas: ["banknote", "local_atm"],
  licitacoes: ["hammer", "gavel"],
  contratos: ["doc.plaintext", "description"],
  solicitacoes: ["shippingbox", "local_shipping"],
  obras: ["wrench.and.screwdriver", "construction"],
  almoxarifado: ["pills", "medication"],
  patrimonio: ["archivebox", "inventory_2"],
  frotas: ["car", "directions_car"],
  organograma: ["building.columns", "account_balance"],
  legislacao: ["book", "menu_book"],
  faq: ["questionmark.circle", "help"],
  redes_sociais: ["square.and.arrow.up", "share"],
  esic: ["bubble.left.and.bubble.right", "question_answer"],
  ouvidoria: ["megaphone", "campaign"],
  lgpd: ["lock.shield", "security"],
  rh: ["person.text.rectangle", "badge"],
  diarias: ["airplane.departure", "flight_takeoff"],
  planejamento: ["building.columns", "account_balance"],
  conselhos: ["person.3", "groups"],
  legislativo: ["hammer", "gavel"],
  rodape: ["info.circle", "info"],
  inicio: ["house", "home"],
  consulta: ["doc.text.magnifyingglass", "manage_search"],
  servicos: ["headphones", "support_agent"],
  busca: ["magnifyingglass", "search"],
  fechar: ["xmark", "close"],
  seta: ["chevron.right", "chevron_right"],
  voltar: ["chevron.left", "arrow_back"],
  abaixo: ["chevron.down", "expand_more"],
  acima: ["chevron.up", "expand_less"],
  topo: ["arrow.up", "arrow_upward"],
  sincronizar: ["arrow.triangle.2.circlepath", "sync"],
  filtro: ["line.3.horizontal.decrease", "filter_list"],
  baixar: ["square.and.arrow.down", "download"],
  externo: ["arrow.up.right", "open_in_new"],
  rastrear: ["point.topleft.down.curvedto.point.bottomright.up", "route"],
  pdf: ["doc.richtext", "picture_as_pdf"],
  certo: ["checkmark.circle", "check_circle"],
  marcado: ["checkmark", "check"],
  relogio: ["clock", "schedule"],
  aviso: ["exclamationmark.triangle", "warning"],
  radar: ["checkmark.seal", "verified"],
  acessibilidade: ["figure.stand", "accessibility_new"],
  ouvir: ["speaker.wave.2", "volume_up"],
  parar: ["stop", "stop"],
  contraste: ["circle.lefthalf.filled", "contrast"],
  libras: ["hand.raised", "sign_language"],
  pessoa: ["person", "person"],
  local: ["mappin", "location_on"],
  email: ["envelope", "mail"],
  telefone: ["phone", "call"],
  trocar: ["arrow.left.arrow.right", "swap_horiz"],
  link: ["link", "link"],
} as const;

export type NomeIcone = keyof typeof ICONES;

export function Icone({ nome, tamanho = 22, cor }: { nome: NomeIcone; tamanho?: number; cor?: string }) {
  const t = useTema();
  const [ios, material] = ICONES[nome] ?? ICONES.rodape;
  return (
    <SymbolView
      name={{ ios: ios as SFSymbol, android: material as AndroidSymbol, web: material as AndroidSymbol }}
      size={tamanho}
      tintColor={cor ?? t.c.primariaTexto}
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
}

type Peso = "corpo" | "medio" | "semi" | "forte" | "titulo" | "tituloForte";

/** Texto do aplicativo: segue a escala de fonte, o espaçamento ampliado e as cores do tema. */
export function T({
  t: tamanho = 15, p = "corpo", cor, style, children, ...resto
}: TextProps & { t?: number; p?: Peso; cor?: string }) {
  const tema = useTema();
  return (
    <Text {...resto} style={[tema.tipo(tamanho, FONTES[p]), { color: cor ?? tema.c.texto }, style]}>
      {children}
    </Text>
  );
}

export function Cartao({ children, className, style, ...resto }: ViewProps & { className?: string }) {
  const t = useTema();
  return (
    <View
      {...resto}
      className={cn("rounded-[18px] p-inset", className)}
      style={[{ backgroundColor: t.c.cartao, borderColor: t.c.borda, borderWidth: t.hc ? 1.5 : 1 }, style]}
    >
      {children}
    </View>
  );
}

type BotaoProps = {
  rotulo: string;
  aoTocar: () => void;
  variante?: "primario" | "contorno" | "suave";
  icone?: NomeIcone;
  iconeDepois?: NomeIcone;
  desabilitado?: boolean;
  ocupado?: boolean;
  className?: string;
  dica?: string;
};

export function Botao({
  rotulo, aoTocar, variante = "primario", icone, iconeDepois, desabilitado, ocupado, className, dica,
}: BotaoProps) {
  const t = useTema();
  const cheio = variante === "primario";
  const fundo = cheio ? t.c.primaria : variante === "suave" ? t.c.clara : t.c.cartao;
  const cor = cheio ? t.c.sobrePrimaria : t.c.primariaTexto;
  const parado = desabilitado || ocupado;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityHint={dica}
      accessibilityState={{ disabled: !!parado, busy: !!ocupado }}
      disabled={parado}
      onPress={() => {
        tick();
        aoTocar();
      }}
      className={cn("min-h-[48px] flex-row items-center justify-center gap-stack rounded-control px-inset py-stack active:opacity-70", className)}
      style={{
        backgroundColor: fundo,
        borderColor: cheio ? fundo : t.c.primariaTexto,
        borderWidth: variante === "suave" && !t.destacar ? 0 : t.bordaBotao,
        opacity: desabilitado ? 0.45 : 1,
      }}
    >
      {ocupado ? <ActivityIndicator size="small" color={cor} /> : icone ? <Icone nome={icone} tamanho={18} cor={cor} /> : null}
      <T t={15} p="semi" cor={cor} style={{ textAlign: "center", textDecorationLine: t.destacar ? "underline" : "none", flexShrink: 1 }}>
        {rotulo}
      </T>
      {iconeDepois ? <Icone nome={iconeDepois} tamanho={16} cor={cor} /> : null}
    </Pressable>
  );
}

export function Chip({
  rotulo, ativo, aoTocar, icone, dica,
}: { rotulo: string; ativo?: boolean; aoTocar: () => void; icone?: NomeIcone; dica?: string }) {
  const t = useTema();
  const cor = ativo ? t.c.sobrePrimaria : t.c.texto;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityHint={dica}
      accessibilityState={{ selected: !!ativo }}
      onPress={() => {
        tick();
        aoTocar();
      }}
      className="min-h-[44px] flex-row items-center justify-center gap-inline rounded-full px-inset active:opacity-70"
      style={{
        backgroundColor: ativo ? t.c.primaria : t.c.cartao,
        borderColor: ativo ? t.c.primaria : t.c.borda,
        borderWidth: t.destacar ? 2.5 : 1,
      }}
    >
      {icone ? <Icone nome={icone} tamanho={16} cor={cor} /> : null}
      <T t={13} p="semi" cor={cor} style={{ textDecorationLine: t.destacar ? "underline" : "none" }}>
        {rotulo}
      </T>
    </Pressable>
  );
}

export function Campo({
  rotulo, aoLimpar, multilinha, style, ...resto
}: TextInputProps & { rotulo?: string; aoLimpar?: () => void; multilinha?: boolean }) {
  const t = useTema();
  return (
    <View className="gap-inline">
      {rotulo ? (
        <T t={13} p="semi" cor={t.c.texto2}>
          {rotulo}
        </T>
      ) : null}
      <View
        className="flex-row items-center rounded-control"
        style={{ backgroundColor: t.c.cartao, borderColor: t.c.borda, borderWidth: t.hc ? 1.5 : 1 }}
      >
        <TextInput
          {...resto}
          accessibilityLabel={resto.accessibilityLabel ?? rotulo ?? resto.placeholder}
          multiline={multilinha}
          textAlignVertical={multilinha ? "top" : "center"}
          placeholderTextColor={t.c.texto3}
          className="min-h-[48px] flex-1 px-inset py-stack"
          style={[t.tipo(15, FONTES.corpo), { color: t.c.texto, minHeight: multilinha ? 120 : 48 }, style]}
        />
        {aoLimpar && resto.value ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Limpar"
            onPress={aoLimpar}
            className="min-h-[44px] min-w-[44px] items-center justify-center active:opacity-60"
          >
            <Icone nome="fechar" tamanho={18} cor={t.c.texto3} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

/** Faixa de apresentação de uma aba: rótulo pequeno, título e texto. */
export function Faixa({ rotulo, titulo, texto }: { rotulo: string; titulo?: string; texto?: string }) {
  const t = useTema();
  return (
    <View className="gap-stack">
      <View className="self-start rounded-full px-item py-inline" style={{ backgroundColor: t.c.seloFundo }}>
        <T t={13} p="forte" cor={t.c.seloTexto}>
          {rotulo}
        </T>
      </View>
      {titulo ? (
        <T t={26} p="tituloForte" accessibilityRole="header">
          {titulo}
        </T>
      ) : null}
      {texto ? (
        <T t={15} cor={t.c.texto2}>
          {texto}
        </T>
      ) : null}
    </View>
  );
}

export function TituloSecao({ children, acao }: { children: ReactNode; acao?: ReactNode }) {
  return (
    <View className="flex-row items-center justify-between gap-item">
      <T t={18} p="titulo" accessibilityRole="header" style={{ flex: 1 }}>
        {children}
      </T>
      {acao}
    </View>
  );
}

/** Bloco no formato do conteúdo que está chegando; pulsa devagar, e fica parado com "reduzir movimento". */
export function Esqueleto({ altura = 16, largura = "100%", raio = 8 }: { altura?: number; largura?: number | `${number}%`; raio?: number }) {
  const t = useTema();
  const reduzir = useReduceMotion();
  const opacidade = useSharedValue(0.55);
  useEffect(() => {
    opacidade.value = reduzir ? 0.55 : withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, [reduzir, opacidade]);
  const estilo = useAnimatedStyle(() => ({ opacity: opacidade.value }));
  return <Animated.View style={[{ height: altura, width: largura, borderRadius: raio, backgroundColor: t.c.borda }, estilo]} />;
}

export function CartaoEsqueleto() {
  return (
    <Cartao className="gap-item" accessibilityLabel="Carregando">
      <Esqueleto altura={18} largura="55%" />
      <Esqueleto altura={14} />
      <Esqueleto altura={14} largura="80%" />
    </Cartao>
  );
}

/** Barra de progresso sem fim, para a sincronização. */
export function Progresso() {
  const t = useTema();
  const reduzir = useReduceMotion();
  const x = useSharedValue(0);
  useEffect(() => {
    x.value = reduzir ? 0.5 : withRepeat(withTiming(1, { duration: 1100 }), -1, false);
  }, [reduzir, x]);
  const estilo = useAnimatedStyle(() => ({ left: `${x.value * 100 - 30}%` }));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Sincronizando"
      className="h-[4px] overflow-hidden rounded-full"
      style={{ backgroundColor: t.c.borda }}
    >
      <Animated.View style={[{ position: "absolute", top: 0, bottom: 0, width: "30%", backgroundColor: t.c.primariaTexto, borderRadius: 2 }, estilo]} />
    </View>
  );
}

export function Vazio({ texto }: { texto: string }) {
  const t = useTema();
  return (
    <Cartao className="items-center gap-stack py-group">
      <Icone nome="busca" tamanho={28} cor={t.c.texto3} />
      <T t={15} cor={t.c.texto2} style={{ textAlign: "center" }}>
        {texto}
      </T>
    </Cartao>
  );
}
