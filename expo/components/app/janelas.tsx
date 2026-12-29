import { type ReactNode, useMemo, useState } from "react";
import { FlatList, Linking, Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ENTIDADES, entidadeDe } from "@/lib/data/entidades";
import { MUNICIPIOS } from "@/lib/data/municipios";
import { referencia } from "@/lib/logic/filters";
import { chave, dataHora } from "@/lib/logic/format";
import type { Protocolo } from "@/lib/logic/protocolos";
import { moduloDe, registrosDe } from "@/lib/logic/snapshot";
import { montarTrilha } from "@/lib/logic/trace";
import { type Pdf, type Registro, texto } from "@/lib/logic/types";
import { success, tick } from "@/lib/haptics";
import { tempo, useReduceMotion } from "@/lib/motion";
import { type Janela, useLoja } from "@/lib/store";
import { useTema } from "@/lib/tema";

import { Botao, Campo, Cartao, Chip, Faixa, Icone, T, Vazio } from "./base";

const VLIBRAS = "https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras";
// Véu atrás da janela, igual em todos os temas.
const SOMBRA = "rgba(0,0,0,0.55)";
const abrir = (url: string) => Linking.openURL(url).catch(() => {});

/** Janela que sobe da base da tela; em telas largas fica centralizada. */
function Folha({
  titulo, subtitulo, children, rodape, rolar = true,
}: { titulo: string; subtitulo?: string; children: ReactNode; rodape?: ReactNode; rolar?: boolean }) {
  const t = useTema();
  const { fecharJanela } = useLoja();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reduzir = useReduceMotion();
  const largo = width >= 600;
  return (
    <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, justifyContent: largo ? "center" : "flex-end", alignItems: "center" }}>
      <Animated.View
        entering={reduzir ? undefined : FadeIn.duration(tempo.press)}
        exiting={reduzir ? undefined : FadeOut.duration(tempo.press)}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: SOMBRA }}
      >
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar janela" onPress={fecharJanela} style={{ flex: 1 }} />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        entering={reduzir ? undefined : SlideInDown.duration(tempo.card)}
        exiting={reduzir ? undefined : SlideOutDown.duration(tempo.press)}
        style={{
          width: largo ? Math.min(width - 48, 560) : width,
          maxHeight: height - insets.top - (largo ? 48 : 24),
          backgroundColor: t.c.fundo,
          borderTopLeftRadius: 24, borderTopRightRadius: 24,
          borderBottomLeftRadius: largo ? 24 : 0, borderBottomRightRadius: largo ? 24 : 0,
          borderColor: t.c.borda, borderWidth: t.hc ? 1.5 : 0,
          overflow: "hidden",
        }}
      >
        <View className="flex-row items-start gap-item px-margin pt-inset pb-item" style={{ borderBottomWidth: 1, borderBottomColor: t.c.borda }}>
          <View className="flex-1 gap-inline">
            <T t={18} p="titulo" accessibilityRole="header">{titulo}</T>
            {subtitulo ? <T t={13} cor={t.c.texto2}>{subtitulo}</T> : null}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fechar"
            onPress={() => { tick(); fecharJanela(); }}
            className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:opacity-60"
            style={{ backgroundColor: t.c.cartao, borderColor: t.c.borda, borderWidth: 1 }}
          >
            <Icone nome="fechar" tamanho={18} cor={t.c.texto} />
          </Pressable>
        </View>
        {rolar ? (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: rodape ? 20 : 20 + (largo ? 0 : insets.bottom) }}
          >
            {children}
          </ScrollView>
        ) : <View style={{ flexShrink: 1 }}>{children}</View>}
        {rodape ? (
          <View className="gap-stack px-margin pt-item" style={{ paddingBottom: 16 + (largo ? 0 : insets.bottom), borderTopWidth: 1, borderTopColor: t.c.borda }}>
            {rodape}
          </View>
        ) : null}
      </Animated.View>
    </View>
  );
}

function LinhaOpcao({ rotulo, ativo, aoTocar }: { rotulo: string; ativo: boolean; aoTocar: () => void }) {
  const t = useTema();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityState={{ selected: ativo }}
      onPress={() => { tick(); aoTocar(); }}
      className="min-h-[48px] flex-row items-center gap-item rounded-control px-item py-stack active:opacity-70"
      style={{ backgroundColor: ativo ? t.c.clara : "transparent", borderWidth: t.destacar ? 2.5 : 0, borderColor: t.c.borda }}
    >
      <T t={15} p={ativo ? "semi" : "corpo"} cor={ativo ? t.c.primariaTexto : t.c.texto} style={{ flex: 1 }}>{rotulo}</T>
      {ativo ? <Icone nome="marcado" tamanho={18} /> : null}
    </Pressable>
  );
}

function JanelaMunicipio() {
  const t = useTema();
  const { prefs, aplicarMunicipio } = useLoja();
  const [municipio, setMunicipio] = useState(prefs.municipio);
  const [entidade, setEntidade] = useState(prefs.entidade);
  const [busca, setBusca] = useState("");
  const lista = useMemo(() => MUNICIPIOS.filter((m) => chave(m).includes(chave(busca))), [busca]);
  return (
    <Folha
      titulo="Selecionar Município e Entidade"
      subtitulo="Escolha entre os 62 municípios do Amazonas"
      rolar={false}
      rodape={<Botao rotulo={`Aplicar ${municipio} (${entidade})`} aoTocar={() => aplicarMunicipio(municipio, entidade)} />}
    >
      <FlatList
        data={lista}
        keyExtractor={(m) => m}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 4 }}
        initialNumToRender={14}
        ListHeaderComponent={
          <View className="gap-item pb-stack">
            <T t={13} p="semi" cor={t.c.texto2}>Entidade / Poder</T>
            <View className="flex-row flex-wrap gap-stack">
              {ENTIDADES.map((e) => <Chip key={e.id} rotulo={e.rotulo} ativo={entidade === e.id} aoTocar={() => setEntidade(e.id)} />)}
            </View>
            <Campo placeholder="Buscar município (62 do AM)..." value={busca} onChangeText={setBusca} aoLimpar={() => setBusca("")} />
          </View>
        }
        ListEmptyComponent={<Vazio texto={`Nenhum município encontrado para "${busca}".`} />}
        renderItem={({ item }) => <LinhaOpcao rotulo={item} ativo={item === municipio} aoTocar={() => setMunicipio(item)} />}
      />
    </Folha>
  );
}

function JanelaOpcoes({ j }: { j: Extract<Janela, { tipo: "opcoes" }> }) {
  const { fecharJanela } = useLoja();
  return (
    <Folha titulo={j.titulo} rolar={false}>
      <FlatList
        data={j.opcoes}
        keyExtractor={(o) => o}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 4 }}
        renderItem={({ item }) => (
          <LinhaOpcao rotulo={item} ativo={item === j.valor} aoTocar={() => { j.aoEscolher(item); fecharJanela(); }} />
        )}
      />
    </Folha>
  );
}

function CartaoProtocolo({ p }: { p: Protocolo }) {
  const t = useTema();
  const enviado = p.status === "enviado";
  return (
    <Cartao className="gap-inline">
      <View className="flex-row items-center gap-stack">
        <Icone nome={enviado ? "certo" : "relogio"} tamanho={18} cor={enviado ? t.c.sucessoTexto : t.c.avisoTexto} />
        <T t={15} p="forte" style={{ flex: 1 }}>{enviado ? `Protocolo ${p.protocolo}` : `Pendente de envio • ${p.id}`}</T>
      </View>
      <T t={14} p="semi">{p.assunto}</T>
      <T t={13} cor={t.c.texto2}>
        {p.canal === "esic" ? "e-SIC" : "Ouvidoria"} • {p.categoria}{p.anonimo ? " • Anônimo" : ""} • {p.municipio}
      </T>
      <T t={13} cor={t.c.texto3}>
        {enviado ? `Enviado ao Portal do Gestor via API • ${dataHora(p.enviadoEm)}` : `Registrado localmente • ${dataHora(p.criadoEm)}`}
      </T>
      {enviado && (p.situacao || p.mensagem) ? (
        <T t={13} cor={t.c.texto2}>{[p.situacao, p.mensagem].filter(Boolean).join(" — ")}</T>
      ) : null}
      {!enviado ? (
        <T t={13} cor={t.c.avisoTexto}>Ainda não chegou ao órgão. O protocolo oficial e o prazo legal só começam quando o envio for confirmado.</T>
      ) : null}
    </Cartao>
  );
}

function Confirmacao({ p }: { p: Protocolo }) {
  const t = useTema();
  const enviado = p.status === "enviado";
  return (
    <View
      accessibilityLiveRegion="polite"
      className="gap-stack rounded-[18px] p-inset"
      style={{ backgroundColor: enviado ? t.c.clara : t.c.avisoFundo, borderColor: enviado ? t.c.primariaTexto : t.c.avisoBorda, borderWidth: 1 }}
    >
      <View className="flex-row items-center gap-stack">
        <Icone nome={enviado ? "certo" : "relogio"} tamanho={22} cor={enviado ? t.c.primariaTexto : t.c.avisoTexto} />
        <T t={17} p="titulo" cor={enviado ? t.c.primariaTexto : t.c.avisoTexto} style={{ flex: 1 }}>
          {enviado ? `Protocolo ${p.protocolo}` : "Pendente de envio"}
        </T>
      </View>
      <T t={14} cor={enviado ? t.c.texto : t.c.avisoTexto}>
        {enviado
          ? p.mensagem || "Seu pedido foi recebido pelo órgão. Guarde o número do protocolo para acompanhar."
          : `Seu texto está guardado neste aparelho (referência ${p.id}) e será enviado automaticamente assim que houver conexão com o órgão. Ainda não há protocolo oficial nem prazo legal em andamento.`}
      </T>
    </View>
  );
}

const TIPOS_OUVIDORIA = [
  "Denúncia (permite sigilo/anonimato)",
  "Reclamação sobre serviço público",
  "Solicitação de providência",
  "Sugestão ou Elogio",
];

function JanelaPedido({ canal }: { canal: "esic" | "ouvidoria" }) {
  const t = useTema();
  const { registrar, protocolos, abrirJanela } = useLoja();
  const esic = canal === "esic";
  const [tipo, setTipo] = useState(TIPOS_OUVIDORIA[0]);
  const [assunto, setAssunto] = useState("");
  const [descricao, setDescricao] = useState("");
  const [contato, setContato] = useState("");
  const [anonimo, setAnonimo] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [feitoId, setFeitoId] = useState<string | null>(null);
  const feito = protocolos.find((p) => p.id === feitoId);
  const recentes = protocolos.filter((p) => p.canal === canal && p.id !== feitoId).slice(0, 5);
  const pronto = assunto.trim().length > 0 && descricao.trim().length > 0;

  const enviar = async () => {
    setOcupado(true);
    const p = await registrar({
      canal, categoria: esic ? "Pedido de Informação (LAI)" : tipo, assunto, descricao,
      anonimo: !esic && anonimo, contato,
    });
    setOcupado(false);
    setFeitoId(p.id);
    setAssunto("");
    setDescricao("");
    if (p.status === "enviado") success();
  };

  return (
    <Folha
      titulo={esic ? "e-SIC / Acesso à Informação (LAI)" : "Ouvidoria Municipal"}
      subtitulo={esic ? "Peça documentos e informações públicas. Não pedimos nome nem CPF." : "Denúncias, reclamações, solicitações, sugestões e elogios."}
    >
      {feito ? <Confirmacao p={feito} /> : null}
      {!esic ? (
        <View className="gap-stack">
          <T t={13} p="semi" cor={t.c.texto2}>Tipo de manifestação</T>
          {TIPOS_OUVIDORIA.map((o) => <LinhaOpcao key={o} rotulo={o} ativo={tipo === o} aoTocar={() => setTipo(o)} />)}
        </View>
      ) : null}
      <Campo rotulo={esic ? "Assunto da solicitação" : "Assunto da manifestação"} value={assunto} onChangeText={setAssunto} maxLength={160} />
      <Campo
        rotulo={esic ? "Descreva a informação desejada (prazo legal: 20 dias)" : "Relate os fatos com local e data..."}
        value={descricao} onChangeText={setDescricao} multilinha maxLength={4000}
      />
      {!esic ? (
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: anonimo }}
          accessibilityLabel="Registrar de forma anônima (proteção ao denunciante)"
          onPress={() => { tick(); setAnonimo(!anonimo); }}
          className="min-h-[48px] flex-row items-center gap-item active:opacity-70"
        >
          <View
            className="h-[26px] w-[26px] items-center justify-center rounded-[7px]"
            style={{ backgroundColor: anonimo ? t.c.primaria : t.c.cartao, borderColor: anonimo ? t.c.primaria : t.c.texto3, borderWidth: 1.5 }}
          >
            {anonimo ? <Icone nome="marcado" tamanho={16} cor={t.c.sobrePrimaria} /> : null}
          </View>
          <T t={15} style={{ flex: 1 }}>Registrar de forma anônima (proteção ao denunciante)</T>
        </Pressable>
      ) : null}
      {esic || !anonimo ? (
        <View className="gap-inline">
          <Campo
            rotulo="E-mail ou telefone para resposta (opcional)" value={contato} onChangeText={setContato}
            keyboardType="email-address" autoCapitalize="none" autoCorrect={false} maxLength={120}
          />
          <T t={13} cor={t.c.texto3}>Informe apenas se quiser receber a resposta diretamente. Sem contato, acompanhe pelo protocolo.</T>
        </View>
      ) : null}
      <Botao rotulo={esic ? "Registrar Protocolo" : "Enviar à Ouvidoria"} aoTocar={enviar} desabilitado={!pronto} ocupado={ocupado} />
      {recentes.length > 0 ? (
        <View className="gap-item">
          <T t={16} p="titulo" accessibilityRole="header">{esic ? "Meus Protocolos Recentes" : "Manifestações Recentes"}</T>
          {recentes.map((p) => <CartaoProtocolo key={p.id} p={p} />)}
          <Botao rotulo="Acompanhar protocolo" icone="relogio" variante="contorno" aoTocar={() => abrirJanela({ tipo: "protocolos" })} />
        </View>
      ) : null}
    </Folha>
  );
}

function JanelaProtocolos() {
  const { protocolos, reenviarPendentes, avisar, trocarJanela } = useLoja();
  const [ocupado, setOcupado] = useState(false);
  const pendentes = protocolos.filter((p) => p.status === "pendente").length;
  return (
    <Folha titulo="Acompanhar protocolo" subtitulo="Pedidos e manifestações guardados neste aparelho (até 50).">
      {pendentes > 0 ? (
        <Botao
          rotulo={`Tentar enviar agora (${pendentes})`} icone="sincronizar" variante="contorno" ocupado={ocupado}
          aoTocar={async () => {
            setOcupado(true);
            await reenviarPendentes();
            setOcupado(false);
            avisar("Tentativa de envio concluída.");
          }}
        />
      ) : null}
      {protocolos.length === 0 ? (
        <View className="gap-item">
          <Vazio texto="Seus pedidos e-SIC e manifestações da Ouvidoria aparecerão aqui." />
          <Botao rotulo="Fazer um pedido e-SIC" aoTocar={() => trocarJanela({ tipo: "esic" })} />
        </View>
      ) : protocolos.map((p) => <CartaoProtocolo key={p.id} p={p} />)}
    </Folha>
  );
}

function ChipsPdf({ pdfs }: { pdfs: Pdf[] }) {
  const { abrirJanela } = useLoja();
  if (pdfs.length === 0) return null;
  return (
    <View className="flex-row flex-wrap gap-stack">
      {pdfs.map((p, i) => <Botao key={i} rotulo={`PDF: ${p.slot}`} variante="suave" icone="pdf" aoTocar={() => abrirJanela({ tipo: "pdf", pdf: p })} />)}
    </View>
  );
}

function JanelaRastreio({ j }: { j: Extract<Janela, { tipo: "rastreio" }> }) {
  const t = useTema();
  const { snapshot, abrirModulo } = useLoja();
  const mod = moduloDe(j.modId);
  const ref = mod ? referencia(mod, j.registro) : "";
  const etapas = useMemo(() => montarTrilha(j.modId, j.registro, snapshot.dataByMod, snapshot.pdfsByMod), [j, snapshot]);
  return (
    <Folha titulo={t.simples ? `Caminho do Dinheiro Público (${ref})` : `Trilha de Auditoria — ${ref}`}>
      <Faixa rotulo="RASTREABILIDADE PONTA A PONTA • LEI 14.133/2021" texto="Processo → Contrato → SF → Empenho → Entrega" />
      {etapas.map((e, i) => (
        <View key={e.ordem} className="flex-row gap-item">
          <View className="items-center">
            <View
              className="h-[32px] w-[32px] items-center justify-center rounded-full"
              style={{ backgroundColor: e.itens.length ? t.c.primaria : t.c.cartao, borderColor: e.itens.length ? t.c.primaria : t.c.borda, borderWidth: 1.5 }}
            >
              <T t={14} p="forte" cor={e.itens.length ? t.c.sobrePrimaria : t.c.texto3}>{e.ordem}</T>
            </View>
            {i < etapas.length - 1 ? <View style={{ flex: 1, width: 2, marginTop: 4, backgroundColor: t.c.borda }} /> : null}
          </View>
          <View className="flex-1 gap-stack pb-stack">
            <T t={15} p="titulo" accessibilityRole="header">{t.simples ? e.cidadao : `${e.ordem}. ${e.tecnico}`}</T>
            {e.itens.length === 0 ? (
              <T t={14} cor={t.c.texto3}>Nenhum registro vinculado nesta etapa.</T>
            ) : e.itens.map((it, k) => (
              <Cartao key={k} className="gap-stack">
                <T t={15} p="semi">{it.titulo}</T>
                {it.subtitulo ? <T t={14} cor={t.c.texto2}>{it.subtitulo}</T> : null}
                {it.extra ? <T t={13} cor={t.c.texto3}>{it.extra}</T> : null}
                <ChipsPdf pdfs={it.pdfs} />
              </Cartao>
            ))}
            {e.itens.length > 0 ? (
              <Botao rotulo="Abrir →" variante="suave" className="self-start" dica="Abre a consulta desta etapa" aoTocar={() => abrirModulo(e.modId, { busca: e.itens.length === 1 ? e.itens[0].ref : undefined, todosOsAnos: true })} />
            ) : null}
          </View>
        </View>
      ))}
    </Folha>
  );
}

function Bloco({ tecnico, cidadao, valor }: { tecnico: string; cidadao: string; valor: string }) {
  const t = useTema();
  if (!valor) return null;
  return (
    <Cartao className="gap-inline">
      <T t={13} p="forte" cor={t.c.texto3}>{t.simples ? cidadao : tecnico}</T>
      <T t={15}>{valor}</T>
    </Cartao>
  );
}

function JanelaUnidade({ registro }: { registro: Registro }) {
  const t = useTema();
  const { snapshot, prefs, trocarJanela, fecharJanela } = useLoja();
  const nome = texto(registro.unidade);
  const subs = registrosDe(snapshot, "organograma").filter((r) => texto(r.superior) === nome && texto(r.unidade) !== nome);
  const pdfs = (snapshot.pdfsByMod.organograma ?? []).filter((p) => p.recordRef === nome);
  const site = [texto(registro.link_externo), snapshot.orgExternalUrl ?? ""].find((u) => /^https?:/i.test(u));
  return (
    <Folha
      titulo={nome}
      subtitulo={`${entidadeDe(prefs.entidade).curto} • ${prefs.municipio}`}
      rodape={
        <View className="flex-row gap-item">
          {site ? <Botao rotulo="Site Institucional ↗" variante="contorno" aoTocar={() => abrir(site)} className="flex-1" /> : null}
          <Botao rotulo="Fechar" aoTocar={fecharJanela} className="flex-1" />
        </View>
      }
    >
      {texto(registro.nivel) ? (
        <View className="self-start rounded-full px-item py-inline" style={{ backgroundColor: t.c.clara }}>
          <T t={13} p="semi" cor={t.c.primariaTexto}>{texto(registro.nivel)}</T>
        </View>
      ) : null}
      <Bloco tecnico="Titular / Responsável" cidadao="Quem comanda este setor" valor={texto(registro.titular)} />
      <Bloco tecnico="Unidade Superior" cidadao="Ligado a qual órgão" valor={texto(registro.superior)} />
      <Bloco tecnico="Norma Legal Vigente" cidadao="Lei que criou o setor" valor={texto(registro.norma)} />
      <Bloco tecnico="Endereço, Telefone e Horário" cidadao="Onde encontrar / Atendimento" valor={texto(registro.contato)} />
      <Bloco tecnico="COMPETÊNCIAS E ATRIBUIÇÕES" cidadao="O QUE ESTE SETOR FAZ PELA POPULAÇÃO" valor={texto(registro.competencias)} />
      {pdfs.length > 0 ? (
        <View className="gap-stack">
          <T t={16} p="titulo" accessibilityRole="header">Documentos Oficiais (PDF)</T>
          <ChipsPdf pdfs={pdfs} />
        </View>
      ) : null}
      {subs.length > 0 ? (
        <View className="gap-stack">
          <T t={16} p="titulo" accessibilityRole="header">Subunidades / Coordenadorias Vinculadas ({subs.length})</T>
          {subs.map((s, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${texto(s.unidade)}`}
              onPress={() => { tick(); trocarJanela({ tipo: "unidade", registro: s }); }}
              className="min-h-[48px] flex-row items-center gap-item rounded-control px-item py-stack active:opacity-70"
              style={{ backgroundColor: t.c.cartao, borderColor: t.c.borda, borderWidth: t.destacar ? 2.5 : 1 }}
            >
              <View className="flex-1">
                <T t={15} p="semi">{texto(s.unidade)}</T>
                <T t={13} cor={t.c.texto3}>{texto(s.nivel)}</T>
              </View>
              <Icone nome="seta" tamanho={16} />
            </Pressable>
          ))}
        </View>
      ) : null}
    </Folha>
  );
}

function JanelaPdf({ pdf }: { pdf: Pdf }) {
  const t = useTema();
  const { fecharJanela } = useLoja();
  const url = pdf.url && /^https?:/i.test(pdf.url) ? pdf.url : null;
  return (
    <Folha
      titulo="Documento Público PDF"
      subtitulo={pdf.slot}
      rodape={
        <View className="flex-row gap-item">
          <Botao rotulo="Fechar" variante="contorno" aoTocar={fecharJanela} className="flex-1" />
          {url ? <Botao rotulo="Abrir PDF" icone="externo" aoTocar={() => abrir(url)} className="flex-1" /> : null}
        </View>
      }
    >
      <View className="flex-row items-center gap-item">
        <View className="h-[48px] w-[48px] items-center justify-center rounded-control" style={{ backgroundColor: t.c.clara }}>
          <Icone nome="pdf" tamanho={26} />
        </View>
        <T t={17} p="titulo" style={{ flex: 1 }}>{pdf.label || pdf.name}</T>
      </View>
      <Cartao className="gap-stack">
        <T t={15}>Registro vinculado: {pdf.recordRef}</T>
        <T t={15}>Arquivo: {pdf.name}</T>
        <T t={15}>Publicado em: {pdf.date}</T>
      </Cartao>
      {!url ? <T t={13} cor={t.c.texto3}>O arquivo ainda não foi disponibilizado pelo órgão para abertura.</T> : null}
    </Folha>
  );
}

function Chave({ rotulo, valor, aoMudar }: { rotulo: string; valor: boolean; aoMudar: (v: boolean) => void }) {
  const t = useTema();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={rotulo}
      accessibilityState={{ checked: valor }}
      onPress={() => { tick(); aoMudar(!valor); }}
      className="min-h-[56px] flex-row items-center gap-item rounded-[18px] px-inset py-stack active:opacity-70"
      style={{ backgroundColor: t.c.cartao, borderColor: valor ? t.c.primariaTexto : t.c.borda, borderWidth: t.hc || t.destacar ? 2 : 1 }}
    >
      <View className="flex-1">
        <T t={15} p="semi">{rotulo}</T>
        <T t={13} cor={valor ? t.c.primariaTexto : t.c.texto3}>{valor ? "Ativado" : "Desativado"}</T>
      </View>
      <View className="h-[30px] w-[52px] justify-center rounded-full px-[3px]" style={{ backgroundColor: valor ? t.c.primaria : t.c.borda, alignItems: valor ? "flex-end" : "flex-start" }}>
        <View className="h-[24px] w-[24px] rounded-full" style={{ backgroundColor: valor ? t.c.sobrePrimaria : t.c.cartao }} />
      </View>
    </Pressable>
  );
}

function JanelaAcessibilidade({ resumo }: { resumo: () => string }) {
  const { prefs, mudarPref, restaurarAcessibilidade, falando, ouvir, parar, fecharJanela } = useLoja();
  return (
    <Folha
      titulo="Central de Acessibilidade & VLibras"
      rodape={
        <View className="flex-row gap-item">
          <Botao rotulo="Restaurar Padrão" variante="contorno" aoTocar={restaurarAcessibilidade} className="flex-1" />
          <Botao rotulo="Concluir" aoTocar={fecharJanela} className="flex-1" />
        </View>
      }
    >
      <Faixa rotulo="ACESSIBILIDADE • WCAG 2.1 AA / eMAG" />
      <Chave rotulo="Alto Contraste (AAA)" valor={prefs.contraste} aoMudar={(v) => mudarPref({ contraste: v })} />
      <Chave rotulo="Espaçamento / Dislexia" valor={prefs.dislexia} aoMudar={(v) => mudarPref({ dislexia: v })} />
      <Chave rotulo="Escala de Cinza" valor={prefs.cinza} aoMudar={(v) => mudarPref({ cinza: v })} />
      <Chave rotulo="Destacar Links/Botões" valor={prefs.destacar} aoMudar={(v) => mudarPref({ destacar: v })} />
      <Cartao className="gap-item">
        <T t={16} p="titulo" accessibilityRole="header">VLibras & Leitura em Voz Alta</T>
        <Botao rotulo={falando ? "Parar" : "Ouvir Agora"} icone={falando ? "parar" : "ouvir"} aoTocar={() => (falando ? parar() : ouvir(resumo()))} />
        <Botao rotulo="Acessar VLibras (Gov.br) ↗" icone="libras" variante="suave" aoTocar={() => abrir(VLIBRAS)} />
      </Cartao>
    </Folha>
  );
}

export function Janelas({ resumo }: { resumo: () => string }) {
  const { janelas } = useLoja();
  const j = janelas[janelas.length - 1];
  if (!j) return null;
  const k = `${janelas.length}-${j.tipo}`;
  switch (j.tipo) {
    case "municipio": return <JanelaMunicipio key={k} />;
    case "esic": return <JanelaPedido key={k} canal="esic" />;
    case "ouvidoria": return <JanelaPedido key={k} canal="ouvidoria" />;
    case "acessibilidade": return <JanelaAcessibilidade key={k} resumo={resumo} />;
    case "protocolos": return <JanelaProtocolos key={k} />;
    case "rastreio": return <JanelaRastreio key={k} j={j} />;
    case "unidade": return <JanelaUnidade key={`${k}-${texto(j.registro.unidade)}`} registro={j.registro} />;
    case "pdf": return <JanelaPdf key={k} pdf={j.pdf} />;
    case "opcoes": return <JanelaOpcoes key={k} j={j} />;
  }
}
