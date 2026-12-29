import { useMemo, useState } from "react";
import { Linking, Pressable, View } from "react-native";

import { exportarArquivo } from "@/lib/exportar";
import { gerarCSV, gerarJSON, nomeArquivo } from "@/lib/logic/export";
import { extrasVisiveis, filtroAtivo, referencia, temAno, TODOS, valoresDistintos, type EstadoFiltro } from "@/lib/logic/filters";
import { moeda, plural } from "@/lib/logic/format";
import { anosDisponiveis, colunasVisiveis, moduloDe, registrosDe } from "@/lib/logic/snapshot";
import { MODS_RASTREAVEIS } from "@/lib/logic/trace";
import { type ModuloConfig, type Registro, texto } from "@/lib/logic/types";
import { useLoja } from "@/lib/store";
import { useTema } from "@/lib/tema";

import { Botao, Campo, Cartao, Icone, type NomeIcone, T } from "./base";

export function CartaoModulo({ mod, compactar = false }: { mod: ModuloConfig; compactar?: boolean }) {
  const t = useTema();
  const { snapshot, abrirModulo } = useLoja();
  const n = registrosDe(snapshot, mod.id).length;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${t.simples ? mod.nomeCidadao : mod.nome}. ${plural(n, "item", "itens")}`}
      onPress={() => abrirModulo(mod.id)}
      className="flex-1 active:opacity-70"
    >
      <Cartao className={compactar ? "h-full gap-stack p-item" : "h-full gap-item"}>
        <View className="flex-row items-center justify-between">
          <View className="h-[40px] w-[40px] items-center justify-center rounded-control" style={{ backgroundColor: t.c.clara }}>
            <Icone nome={mod.id as NomeIcone} tamanho={22} />
          </View>
          <Icone nome="seta" tamanho={16} cor={t.c.texto3} />
        </View>
        <T t={compactar ? 15 : 16} p="titulo">
          {t.simples ? mod.nomeCidadao : mod.nome}
        </T>
        {!compactar ? (
          <T t={13} cor={t.c.texto2}>
            {t.simples ? mod.descricaoCidada : mod.descricao}
          </T>
        ) : null}
        <View className="mt-auto self-start rounded-full px-stack py-inline" style={{ backgroundColor: t.c.clara }}>
          <T t={13} p="semi" cor={t.c.primariaTexto}>
            {plural(n, "item", "itens")}
          </T>
        </View>
      </Cartao>
    </Pressable>
  );
}

export function CabecalhoModulo({ mod }: { mod: ModuloConfig }) {
  const t = useTema();
  const { fecharModulo } = useLoja();
  return (
    <View className="gap-item">
      <Botao rotulo="Voltar" icone="voltar" variante="suave" aoTocar={fecharModulo} className="self-start" />
      <View className="flex-row items-start gap-item">
        <View className="h-[48px] w-[48px] items-center justify-center rounded-[14px]" style={{ backgroundColor: t.c.clara }}>
          <Icone nome={mod.id as NomeIcone} tamanho={26} />
        </View>
        <View className="flex-1 gap-inline">
          <T t={21} p="tituloForte" accessibilityRole="header">
            {t.simples ? mod.nomeCidadao : mod.nome}
          </T>
          <T t={13} p="semi" cor={t.c.primariaTexto}>
            {mod.dimensao}
          </T>
        </View>
      </View>
      <T t={15} cor={t.c.texto2}>
        {t.simples ? mod.descricaoCidada : mod.descricao}
      </T>
    </View>
  );
}

export function PainelFiltros({
  mod, estado, mudar, total, exibidos, anoPadrao,
}: {
  mod: ModuloConfig;
  estado: EstadoFiltro;
  mudar: (novo: EstadoFiltro) => void;
  total: number;
  exibidos: Registro[];
  anoPadrao: string;
}) {
  const t = useTema();
  const { snapshot, prefs, abrirJanela, avisar } = useLoja();
  const [aberto, setAberto] = useState(true);
  const registros = registrosDe(snapshot, mod.id);
  const ativo = filtroAtivo(mod, estado, anoPadrao);
  const escolher = (titulo: string, opcoes: string[], valor: string, aoEscolher: (v: string) => void) =>
    abrirJanela({ tipo: "opcoes", titulo, opcoes, valor, aoEscolher });
  const exportar = async (ext: "csv" | "json") => {
    if (exibidos.length === 0) {
      avisar("Nenhum registro para exportar.");
      return;
    }
    const colunas = colunasVisiveis(snapshot, mod);
    const conteudo = ext === "csv" ? gerarCSV(exibidos, colunas) : gerarJSON(exibidos, colunas);
    try {
      await exportarArquivo(
        nomeArquivo(mod, prefs.municipio, estado.ano, ext),
        conteudo,
        ext === "csv" ? "text/csv" : "application/json",
        `Exportar ${t.simples ? mod.nomeCidadao : mod.nome} (${ext.toUpperCase()})`,
      );
    } catch {
      avisar("Não foi possível exportar o arquivo.");
    }
  };
  return (
    <Cartao className="gap-item">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={aberto ? "Recolher filtros" : "Expandir filtros"}
        accessibilityState={{ expanded: aberto }}
        onPress={() => setAberto(!aberto)}
        className="min-h-[44px] flex-row items-center gap-stack active:opacity-70"
      >
        <Icone nome="filtro" tamanho={19} />
        <T t={13} p="forte" cor={t.c.primariaTexto} style={{ flex: 1, letterSpacing: 0.6 }}>
          FILTROS
        </T>
        <Icone nome={aberto ? "acima" : "abaixo"} tamanho={18} />
      </Pressable>
      {aberto ? (
        <View className="gap-item">
          {temAno(mod.id) ? (
            <Seletor
              rotulo="Exercício / Ano"
              valor={estado.ano}
              aoTocar={() => escolher("Selecionar ano", [TODOS, ...anosDisponiveis(registros, new Date().getFullYear())], estado.ano, (ano) => mudar({ ...estado, ano }))}
            />
          ) : null}
          {mod.filtros.map((f, i) => {
            const valor = estado.valores[i] ?? "";
            const set = (v: string) => {
              const valores = [...estado.valores];
              valores[i] = v;
              mudar({ ...estado, valores });
            };
            return f.tipo === "lista" ? (
              <Seletor
                key={i}
                rotulo={f.label}
                valor={valor || TODOS}
                aoTocar={() => escolher(f.label, [TODOS, ...valoresDistintos(registros, f.campo)], valor || TODOS, (v) => set(v === TODOS ? "" : v))}
              />
            ) : (
              <Campo
                key={i}
                rotulo={f.label}
                placeholder={f.placeholder}
                value={valor}
                onChangeText={set}
                aoLimpar={() => set("")}
                keyboardType={f.tipo === "min" || f.tipo === "max" ? "decimal-pad" : "default"}
              />
            );
          })}
          <Campo placeholder="Buscar em todos os campos..." value={estado.busca} onChangeText={(busca) => mudar({ ...estado, busca })} aoLimpar={() => mudar({ ...estado, busca: "" })} />
        </View>
      ) : null}
      <View className="flex-row gap-stack">
        <Botao rotulo="CSV" icone="baixar" variante="contorno" aoTocar={() => exportar("csv")} className="flex-1" />
        <Botao rotulo="JSON" icone="baixar" variante="contorno" aoTocar={() => exportar("json")} className="flex-1" />
      </View>
      <T t={13} p="medio" cor={t.c.texto2} accessibilityLiveRegion="polite">
        Exibindo {exibidos.length} de {total} registro(s)
      </T>
      {ativo ? (
        <Botao rotulo="Limpar filtros" variante="suave" aoTocar={() => mudar({ ano: temAno(mod.id) ? anoPadrao : TODOS, busca: "", valores: mod.filtros.map(() => "") })} />
      ) : null}
    </Cartao>
  );
}

export function Seletor({ rotulo, valor, aoTocar }: { rotulo: string; valor: string; aoTocar: () => void }) {
  const t = useTema();
  return (
    <View className="gap-inline">
      <T t={13} p="semi" cor={t.c.texto2}>
        {rotulo}
      </T>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${rotulo}: ${valor}`}
        onPress={aoTocar}
        className="min-h-[48px] flex-row items-center gap-stack rounded-control px-item py-stack active:opacity-70"
        style={{ backgroundColor: t.c.fundo, borderColor: t.c.borda, borderWidth: t.destacar ? 2.5 : 1 }}
      >
        <T t={15} style={{ flex: 1 }}>
          {valor}
        </T>
        <Icone nome="abaixo" tamanho={18} cor={t.c.texto3} />
      </Pressable>
    </View>
  );
}

export function CartaoRegistro({ mod, registro }: { mod: ModuloConfig; registro: Registro }) {
  const t = useTema();
  const { snapshot, abrirJanela, abrirModulo } = useLoja();
  const ref = referencia(mod, registro);
  const colunas = colunasVisiveis(snapshot, mod);
  const pdfs = (snapshot.pdfsByMod[mod.id] ?? []).filter((p) => p.recordRef === ref);
  const extras = extrasVisiveis(registro);
  return (
    <Cartao className="gap-item">
      <View className="flex-row items-center gap-stack">
        <View className="h-[32px] w-[32px] items-center justify-center rounded-full" style={{ backgroundColor: t.c.clara }}>
          <Icone nome={mod.id as NomeIcone} tamanho={18} />
        </View>
        <T t={15} p="forte" cor={t.c.primariaTexto} style={{ flex: 1 }}>
          {ref || "Registro"}
        </T>
        {texto(registro.ano) ? (
          <T t={13} p="semi" cor={t.c.texto3}>{texto(registro.ano)}</T>
        ) : null}
      </View>
      {colunas.length === 0 ? (
        <T t={15} cor={t.c.texto2}>Todos os campos padronizados estão ocultos pelo gestor.</T>
      ) : colunas.map((c) => {
        const valor = c.moeda ? moeda(registro[c.key]) : texto(registro[c.key]) || "—";
        const raw = texto(registro[c.key]);
        const temLink = c.vinculo && raw;
        const http = /^http/i.test(raw);
        return (
          <View key={c.key} className="gap-inline">
            <T t={13} p="semi" cor={t.c.texto3}>{t.simples ? c.cid : c.tec}</T>
            {http ? (
              <Botao rotulo="Acessar" iconeDepois="externo" variante="suave" aoTocar={() => Linking.openURL(raw).catch(() => {})} className="self-start" />
            ) : temLink ? (
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={`${t.simples ? c.cid : c.tec}: ${valor}. Abrir registro vinculado`}
                onPress={() => abrirModulo(c.vinculo!.mod, { busca: raw, todosOsAnos: true })}
                className="min-h-[44px] flex-row items-center gap-stack self-start active:opacity-60"
              >
                <T t={15} p="semi" cor={t.c.primariaTexto} style={{ flexShrink: 1, textDecorationLine: "underline" }}>{valor}</T>
                <Icone nome="seta" tamanho={15} />
              </Pressable>
            ) : <T t={15} p={c.moeda ? "forte" : "corpo"}>{valor}</T>}
          </View>
        );
      })}
      {extras.map((e, i) => (
        <View key={i} className="gap-inline">
          <T t={13} p="semi" cor={t.c.texto3}>{texto(e.label) || "Info"}</T>
          {/^http/i.test(texto(e.value)) ? (
            <Botao rotulo="Acessar" variante="suave" iconeDepois="externo" aoTocar={() => Linking.openURL(texto(e.value)).catch(() => {})} className="self-start" />
          ) : <T t={15}>{texto(e.value)}</T>}
        </View>
      ))}
      {pdfs.length > 0 ? (
        <View className="flex-row flex-wrap gap-stack">
          {pdfs.map((p, i) => (
            <Botao key={i} rotulo={`PDF: ${p.slot}`} variante="suave" icone="pdf" aoTocar={() => abrirJanela({ tipo: "pdf", pdf: p })} />
          ))}
        </View>
      ) : null}
      {MODS_RASTREAVEIS.includes(mod.id) ? (
        <Botao rotulo="Rastrear" icone="rastrear" variante="contorno" aoTocar={() => abrirJanela({ tipo: "rastreio", modId: mod.id, registro })} />
      ) : null}
    </Cartao>
  );
}

export function CartaoUnidade({ registro, grupo }: { registro: Registro; grupo?: string }) {
  const t = useTema();
  const { abrirJanela } = useLoja();
  return (
    <View className="gap-item">
      {grupo ? <T t={18} p="titulo" accessibilityRole="header">{grupo}</T> : null}
      <Cartao className="gap-stack">
        <View className="self-start rounded-full px-stack py-inline" style={{ backgroundColor: t.c.clara }}>
          <T t={13} p="semi" cor={t.c.primariaTexto}>{texto(registro.nivel)}</T>
        </View>
        <T t={16} p="titulo">{texto(registro.unidade)}</T>
        <T t={14} p="semi" cor={t.c.texto2}>{texto(registro.titular)}</T>
        <T t={14} cor={t.c.texto2}>{texto(registro.competencias)}</T>
        <T t={13} cor={t.c.texto3}>{texto(registro.norma)}</T>
        <Botao rotulo="Ver detalhes" variante="suave" iconeDepois="seta" aoTocar={() => abrirJanela({ tipo: "unidade", registro })} />
      </Cartao>
    </View>
  );
}

export function CardFAQ({ registro }: { registro: Registro }) {
  const t = useTema();
  const [aberto, setAberto] = useState(false);
  return (
    <Cartao className="gap-stack">
      <T t={13} p="semi" cor={t.c.primariaTexto}>{texto(registro.categoria_faq)}</T>
      <T t={16} p="titulo">{texto(registro.pergunta)}</T>
      {aberto ? <T t={15} cor={t.c.texto2}>{texto(registro.resposta)}</T> : null}
      <Botao rotulo={aberto ? "Recolher resposta" : "Ver resposta"} variante="suave" iconeDepois={aberto ? "acima" : "abaixo"} aoTocar={() => setAberto(!aberto)} className="self-start" />
    </Cartao>
  );
}
