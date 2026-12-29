import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Linking, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { entidadeDe } from "@/lib/data/entidades";
import { bandeiraUrl, iniciais } from "@/lib/data/municipios";
import { tick } from "@/lib/haptics";
import { dataHora } from "@/lib/logic/format";
import { extrasVisiveis } from "@/lib/logic/filters";
import { redesAtivas, rodapeDe } from "@/lib/logic/snapshot";
import { texto } from "@/lib/logic/types";
import { type Aba, useLoja } from "@/lib/store";
import { useTema } from "@/lib/tema";

import { Botao, Cartao, Icone, type NomeIcone, Progresso, T } from "./base";

export function BarraAcessibilidade({ resumo }: { resumo: () => string }) {
  const t = useTema();
  const { prefs, mudarPref, avisar, falando, ouvir, parar, abrirJanela } = useLoja();
  const escala = (delta: number) => {
    const nova = Math.round(Math.max(0.85, Math.min(1.3, prefs.escala + delta)) * 100) / 100;
    mudarPref({ escala: nova });
    avisar(`Tamanho da fonte: ${Math.round(nova * 100)}%`);
  };
  const pilula = (rotulo: string, aoTocar: () => void, opcoes: { ativo?: boolean; dica?: string } = {}) => (
    <Pressable
      key={rotulo}
      accessibilityRole="button"
      accessibilityLabel={opcoes.dica ?? rotulo}
      accessibilityState={{ selected: !!opcoes.ativo }}
      onPress={() => {
        tick();
        aoTocar();
      }}
      className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-item active:opacity-70"
      style={{
        backgroundColor: opcoes.ativo ? t.c.primaria : t.c.cartao,
        borderColor: opcoes.ativo ? t.c.primaria : t.c.borda,
        borderWidth: t.destacar ? 2.5 : 1,
      }}
    >
      <T t={13} p="semi" cor={opcoes.ativo ? t.c.sobrePrimaria : t.c.texto}>
        {rotulo}
      </T>
    </Pressable>
  );
  return (
    <View style={{ backgroundColor: t.c.fundo }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        accessibilityLabel="Barra de acessibilidade"
        contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 6, gap: 8, alignItems: "center" }}
      >
        {pilula("A-", () => escala(-0.05), { dica: "Diminuir o tamanho da fonte" })}
        {pilula("A+", () => escala(0.05), { dica: "Aumentar o tamanho da fonte" })}
        {pilula(
          "Contraste",
          () => {
            mudarPref({ contraste: !prefs.contraste });
            avisar(prefs.contraste ? "Alto Contraste (AAA) desativado." : "Alto Contraste (AAA) ativado.");
          },
          { ativo: prefs.contraste },
        )}
        {pilula(falando ? "Parar" : "Ouvir", () => (falando ? parar() : ouvir(resumo())), {
          ativo: falando,
          dica: falando ? "Parar a leitura em voz alta" : "Ouvir um resumo desta tela",
        })}
        {pilula("VLibras", () => abrirJanela({ tipo: "acessibilidade" }), {
          dica: "Central de Acessibilidade e VLibras",
        })}
        {pilula(
          prefs.simples ? "Modo Técnico" : "Modo Cidadão",
          () => {
            mudarPref({ simples: !prefs.simples });
            avisar(prefs.simples ? "Modo Técnico restaurado." : "Modo Cidadão ativado!");
          },
          { dica: prefs.simples ? "Voltar ao Modo Técnico" : "Ativar o Modo Cidadão, em linguagem simples" },
        )}
      </ScrollView>
    </View>
  );
}

export function Bandeira({ tamanho = 52 }: { tamanho?: number }) {
  const t = useTema();
  const { prefs, snapshot } = useLoja();
  const url = bandeiraUrl(prefs.municipio, snapshot.flagUrl);
  const [falhou, setFalhou] = useState(false);
  useEffect(() => setFalhou(false), [url]);
  const largura = Math.round(tamanho * 1.4);
  return (
    <View
      accessibilityLabel={`Bandeira de ${prefs.municipio}`}
      className="items-center justify-center overflow-hidden rounded-[10px]"
      style={{ width: largura, height: tamanho, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#FFFFFF55" }}
    >
      {url && !falhou ? (
        <Image
          source={{ uri: url }}
          style={{ width: largura, height: tamanho }}
          contentFit="cover"
          transition={200}
          cachePolicy="disk"
          onError={() => setFalhou(true)}
        />
      ) : (
        <T t={20} p="tituloForte" cor={t.c.cabecalhoDe === "#000000" ? "#000000" : t.c.cabecalhoDe}>
          {iniciais(prefs.municipio)}
        </T>
      )}
    </View>
  );
}

export function Cabecalho() {
  const t = useTema();
  const { prefs, abrirJanela } = useLoja();
  const entidade = entidadeDe(prefs.entidade);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${entidade.prefixo} ${prefs.municipio}, Amazonas. Trocar cidade`}
      onPress={() => abrirJanela({ tipo: "municipio" })}
      className="active:opacity-90"
    >
      <LinearGradient
        colors={[t.c.cabecalhoDe, t.c.cabecalhoAte]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 20,
          borderBottomWidth: t.hc ? 2 : 0,
          borderColor: t.c.destaque,
        }}
      >
        <View className="flex-row items-center gap-item">
          <Bandeira />
          <View className="flex-1">
            <T t={13} p="forte" cor={t.c.destaque} style={{ letterSpacing: 0.8 }}>
              {entidade.prefixo}
            </T>
            <T t={21} p="tituloForte" cor={t.c.sobreCabecalho}>
              {prefs.municipio} - AM
            </T>
          </View>
        </View>
        <View
          className="mt-item min-h-[36px] flex-row items-center gap-inline self-start rounded-full px-item"
          style={{ backgroundColor: "#FFFFFF24", borderWidth: t.destacar ? 2 : 1, borderColor: "#FFFFFF66" }}
        >
          <Icone nome="trocar" tamanho={15} cor={t.c.sobreCabecalho} />
          <T t={13} p="semi" cor={t.c.sobreCabecalho}>
            Trocar cidade
          </T>
          <Icone nome="seta" tamanho={15} cor={t.c.sobreCabecalho} />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

/** De onde vêm os dados na tela, de quando são, e o botão para sincronizar. */
export function FonteDados() {
  const t = useTema();
  const { snapshot, sinc, sincronizar } = useLoja();
  const demo = snapshot.origem === "demo";
  const sincronizando = sinc.estado === "sincronizando";
  return (
    <View
      className="gap-stack rounded-[14px] p-item"
      style={{
        backgroundColor: demo ? t.c.avisoFundo : t.c.cartao,
        borderColor: demo ? t.c.avisoBorda : t.c.borda,
        borderWidth: 1,
      }}
    >
      <View className="flex-row items-start gap-stack">
        <Icone nome={demo ? "aviso" : "certo"} tamanho={18} cor={demo ? t.c.avisoTexto : t.c.sucessoTexto} />
        <View className="flex-1 gap-inline">
          <T t={14} p="forte" cor={demo ? t.c.avisoTexto : t.c.texto}>
            {demo ? "Dados de demonstração" : "Dados do Portal do Gestor"}
          </T>
          <T t={13} cor={demo ? t.c.avisoTexto : t.c.texto2}>
            {demo
              ? "Nomes, empresas e valores são fictícios. O órgão ainda não publicou dados neste aplicativo."
              : `Publicado em ${snapshot.updatedAt ?? "data não informada"}. Recebido neste aparelho em ${dataHora(snapshot.recebidoEm)}.`}
          </T>
          {sinc.estado === "erro" ? (
            <T t={13} p="medio" cor={demo ? t.c.avisoTexto : t.c.perigoTexto} accessibilityLiveRegion="polite">
              {sinc.mensagem} {demo ? "Exibindo dados de demonstração." : "Exibindo dados salvos."}
            </T>
          ) : null}
        </View>
      </View>
      {sincronizando ? <Progresso /> : null}
      <Botao
        rotulo={sincronizando ? "Sincronizando…" : "Sincronizar agora"}
        icone="sincronizar"
        variante="contorno"
        ocupado={sincronizando}
        aoTocar={sincronizar}
        className="self-start"
      />
    </View>
  );
}

export function SeloRadar() {
  const t = useTema();
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel="Radar da Transparência. Abrir o site"
      onPress={() => Linking.openURL("https://radardatransparencia.atricon.org.br/").catch(() => {})}
      className="min-h-[56px] flex-row items-center gap-item rounded-[14px] px-inset py-item active:opacity-70"
      style={{ backgroundColor: t.c.indFundo, borderWidth: t.destacar ? 2.5 : 1, borderColor: t.c.borda }}
    >
      <Icone nome="radar" tamanho={24} cor={t.c.indTexto} />
      <View className="flex-1">
        <T t={15} p="forte" cor={t.c.indTexto} style={{ textDecorationLine: t.destacar ? "underline" : "none" }}>
          Radar da Transparência
        </T>
        <T t={13} cor={t.c.indTexto}>
          Programa Nacional de Transparência Pública (PNTP)
        </T>
      </View>
      <Icone nome="externo" tamanho={16} cor={t.c.indTexto} />
    </Pressable>
  );
}

export function RedesSociais() {
  const t = useTema();
  const { snapshot } = useLoja();
  const redes = redesAtivas(snapshot);
  if (redes.length === 0) return null;
  return (
    <View className="gap-stack">
      <T t={16} p="titulo">
        Redes Sociais Oficiais
      </T>
      <View className="flex-row flex-wrap gap-stack">
        {redes.map((r) => (
          <Pressable
            key={r.rede}
            accessibilityRole="link"
            accessibilityLabel={`Abrir ${r.rede}`}
            onPress={() => Linking.openURL(r.url).catch(() => {})}
            className="min-h-[44px] flex-row items-center gap-inline rounded-full px-inset active:opacity-70"
            style={{ backgroundColor: t.c.cartao, borderColor: t.c.borda, borderWidth: t.destacar ? 2.5 : 1 }}
          >
            <T t={13} p="semi" style={{ textDecorationLine: t.destacar ? "underline" : "none" }}>
              {r.rede}
            </T>
            <Icone nome="externo" tamanho={14} cor={t.c.texto3} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function Rodape({ aoTopo }: { aoTopo: () => void }) {
  const t = useTema();
  const { snapshot } = useLoja();
  const r = rodapeDe(snapshot);
  const linha = (rotulo: string, valor: string, aoTocar?: () => void) =>
    valor ? (
      <View key={rotulo} className="flex-row flex-wrap gap-inline">
        <T t={13} p="forte" cor={t.c.texto2}>
          {rotulo}
        </T>
        {aoTocar ? (
          <Pressable accessibilityRole="link" accessibilityLabel={`${rotulo} ${valor}`} onPress={aoTocar} hitSlop={12}>
            <T t={13} p="semi" cor={t.c.primariaTexto} style={{ textDecorationLine: "underline" }}>
              {valor}
            </T>
          </Pressable>
        ) : (
          <T t={13} cor={t.c.texto2} style={{ flexShrink: 1 }}>
            {valor}
          </T>
        )}
      </View>
    ) : null;
  const email = texto(r.email);
  return (
    <Cartao className="mt-group gap-stack" accessibilityLabel="Rodapé institucional">
      <T t={13} p="forte" cor={t.c.texto3} style={{ letterSpacing: 1 }}>
        ESTADO DO AMAZONAS
      </T>
      <T t={16} p="titulo">
        {texto(r.orgao)}
      </T>
      {linha("Endereço:", texto(r.endereco))}
      {linha("Contatos:", texto(r.contatos))}
      {linha("E-mail:", email, () => Linking.openURL(`mailto:${email}`).catch(() => {}))}
      {linha("Horário:", texto(r.horario))}
      {extrasVisiveis(r).map((e, i) => linha(`${texto(e.label) || "Info"}:`, texto(e.value)) && (
        <View key={i}>{linha(`${texto(e.label) || "Info"}:`, texto(e.value))}</View>
      ))}
      {texto(r.copyright) ? (
        <T t={13} cor={t.c.texto3}>
          {texto(r.copyright)}
        </T>
      ) : null}
      {snapshot.origem === "demo" ? (
        <T t={13} cor={t.c.texto3}>
          Contatos de demonstração, fictícios.
        </T>
      ) : null}
      <Botao rotulo="Voltar ao topo" icone="topo" variante="suave" aoTocar={aoTopo} className="mt-stack self-start" />
    </Cartao>
  );
}

export const ABAS: { id: Aba; rotulo: string; icone: NomeIcone }[] = [
  { id: "inicio", rotulo: "Início", icone: "inicio" },
  { id: "institucional", rotulo: "Institucional", icone: "organograma" },
  { id: "consulta", rotulo: "Consulta", icone: "consulta" },
  { id: "servicos", rotulo: "Serviços", icone: "servicos" },
  { id: "sobre", rotulo: "Sobre/FAQ", icone: "faq" },
];

/** Barra inferior no celular; trilho lateral em telas de 600 pt ou mais. */
export function Navegacao({ lateral }: { lateral: boolean }) {
  const t = useTema();
  const insets = useSafeAreaInsets();
  const { aba, modulo, irAba } = useLoja();
  return (
    <View
      accessibilityRole="tablist"
      className={lateral ? "items-center gap-stack px-stack pt-inset" : "flex-row px-inline pt-inline"}
      style={{
        backgroundColor: t.c.cartao,
        borderColor: t.c.borda,
        borderTopWidth: lateral ? 0 : 1,
        borderRightWidth: lateral ? 1 : 0,
        paddingBottom: lateral ? 16 : Math.max(insets.bottom, 6),
        paddingLeft: lateral ? Math.max(insets.left, 8) : 4,
        width: lateral ? 96 + insets.left : undefined,
      }}
    >
      {ABAS.map((a) => {
        const ativa = aba === a.id && !modulo;
        const cor = ativa ? t.c.primariaTexto : t.c.texto3;
        return (
          <Pressable
            key={a.id}
            accessibilityRole="tab"
            accessibilityLabel={a.rotulo}
            accessibilityState={{ selected: ativa }}
            onPress={() => {
              tick();
              irAba(a.id);
            }}
            className={lateral ? "min-h-[64px] w-full items-center justify-center gap-inline rounded-control active:opacity-60" : "min-h-[56px] flex-1 items-center justify-center gap-[2px] active:opacity-60"}
          >
            <View
              className="h-[30px] min-w-[52px] items-center justify-center rounded-full"
              style={{ backgroundColor: ativa ? t.c.clara : "transparent", borderWidth: ativa && t.hc ? 1.5 : 0, borderColor: t.c.destaque }}
            >
              <Icone nome={a.icone} tamanho={21} cor={cor} />
            </View>
            <T
              t={11}
              p={ativa ? "forte" : "medio"}
              cor={cor}
              numberOfLines={1}
              maxFontSizeMultiplier={1.2}
              style={{ textAlign: "center", fontSize: Math.min(t.fs(11), 13) }}
            >
              {a.rotulo}
            </T>
          </Pressable>
        );
      })}
    </View>
  );
}
