import { useMemo, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { chave, moedaCurta, plural } from "@/lib/logic/format";
import { extrasVisiveis, referencia } from "@/lib/logic/filters";
import { indicadores, moduloAtivo, moduloDe, modulosVisiveis, registrosDe } from "@/lib/logic/snapshot";
import { type ModuloConfig, type Registro, texto } from "@/lib/logic/types";
import { useLoja } from "@/lib/store";
import { useTema } from "@/lib/tema";

import { Botao, Campo, Cartao, Chip, Icone, T, TituloSecao } from "./base";
import { SeloRadar } from "./chrome";
import { CartaoModulo } from "./modulo";

export function ConteudoInicio({ ano, largura }: { ano: string; largura: number }) {
  const t = useTema();
  const { snapshot, abrirModulo, abrirJanela, irAba } = useLoja();
  const [busca, setBusca] = useState("");
  const i = indicadores(snapshot, ano);
  const resultado = useMemo(() => {
    if (!busca.trim()) return { areas: [] as ModuloConfig[], registros: [] as { mod: ModuloConfig; registro: Registro }[] };
    const q = chave(busca);
    const ativos = modulosVisiveis(snapshot);
    const areas = ativos.filter((m) => [m.nome, m.nomeCidadao, m.descricao, m.descricaoCidada, m.dimensao].some((v) => chave(v).includes(q)));
    const registros: { mod: ModuloConfig; registro: Registro }[] = [];
    if (q.length >= 2) {
      for (const mod of ativos) {
        const ocultos = snapshot.hiddenFields[mod.id] ?? {};
        for (const r of registrosDe(snapshot, mod.id)) {
          const valores = mod.colunas.filter((c) => !ocultos[c.key]).map((c) => texto(r[c.key]));
          valores.push(...extrasVisiveis(r).flatMap((e) => [texto(e.label), texto(e.value)]));
          if (valores.some((v) => chave(v).includes(q))) registros.push({ mod, registro: r });
          if (registros.length === 8) break;
        }
        if (registros.length === 8) break;
      }
    }
    return { areas, registros };
  }, [busca, snapshot]);
  const cols = largura >= 900 ? 3 : 2;
  const rapidos = ["receitas", "despesas", "licitacoes", "contratos", "obras", "rh"]
    .filter((id) => moduloAtivo(snapshot, id))
    .map((id) => moduloDe(id)!);
  const indicadoresItens = [
    { label: t.simples ? "Dinheiro que Entrou" : `Receitas (${ano})`, valor: moedaCurta(i.receitas), id: "receitas", icone: "receitas" as const },
    { label: t.simples ? "Saldo nos Bancos" : "Bancos", valor: moedaCurta(i.bancos), id: "bancos", icone: "bancos" as const },
    { label: "Empenhos & Licitações", valor: `${i.empenhos} reg.`, id: "despesas", icone: "despesas" as const },
    { label: "Obras, Estoque & Frotas", valor: `${i.itens} itens`, id: "obras", icone: "obras" as const },
  ];
  return (
    <View className="gap-group">
      {t.simples ? (
        <View className="rounded-control p-item" style={{ backgroundColor: t.c.seloFundo }}>
          <T t={13} p="medio" cor={t.c.seloTexto}>Modo Cidadão ativo: exibindo títulos e campos em linguagem fácil.</T>
        </View>
      ) : null}
      <View className="gap-item">
        <T t={21} p="tituloForte" accessibilityRole="header">Pesquisa Rápida no Portal</T>
        <Campo placeholder="O que você deseja consultar?" value={busca} onChangeText={setBusca} aoLimpar={() => setBusca("")} returnKeyType="search" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 8 }}>
          {["Empenhos", "Obras", "Remédios", "Licitações", "Salários"].map((r) => <Chip key={r} rotulo={r} aoTocar={() => setBusca(r)} />)}
        </ScrollView>
      </View>
      {busca.trim() ? (
        <View className="gap-item">
          <T t={18} p="titulo" accessibilityRole="header">Resultados para "{busca}"</T>
          {resultado.areas.length > 0 ? (
            <View className="gap-stack">
              <T t={15} p="forte" cor={t.c.texto2}>Áreas de Consulta</T>
              {resultado.areas.slice(0, 26).map((m) => (
                <Botao key={m.id} rotulo={t.simples ? m.nomeCidadao : m.nome} variante="suave" iconeDepois="seta" aoTocar={() => abrirModulo(m.id)} />
              ))}
            </View>
          ) : null}
          {resultado.registros.length > 0 ? (
            <View className="gap-stack">
              <T t={15} p="forte" cor={t.c.texto2}>Registros Encontrados</T>
              {resultado.registros.map(({ mod, registro }, j) => (
                <Pressable key={j} accessibilityRole="button" accessibilityLabel={`Abrir ${referencia(mod, registro)}`} onPress={() => abrirModulo(mod.id, { busca: referencia(mod, registro), todosOsAnos: true })} className="active:opacity-70">
                  <Cartao className="flex-row items-center gap-item p-item">
                    <View className="flex-1 gap-inline">
                      <T t={15} p="forte">{referencia(mod, registro)}</T>
                      <T t={13} cor={t.c.texto2}>{t.simples ? mod.nomeCidadao : mod.nome} • {texto(registro[mod.colunas[1]?.key ?? ""])}</T>
                    </View>
                    <Icone nome="seta" tamanho={16} />
                  </Cartao>
                </Pressable>
              ))}
            </View>
          ) : null}
          {resultado.areas.length === 0 && resultado.registros.length === 0 ? (
            <T t={15} cor={t.c.texto2}>Nenhum módulo ou registro encontrado. Tente palavras como obras, saúde, contrato ou diárias.</T>
          ) : null}
        </View>
      ) : null}
      <View className="gap-item">
        <View className="flex-row gap-item">
          <Botao rotulo="Ouvidoria" icone="ouvidoria" variante="contorno" aoTocar={() => abrirJanela({ tipo: "ouvidoria" })} className="flex-1" />
          <Botao rotulo="e-SIC / LAI" icone="esic" aoTocar={() => abrirJanela({ tipo: "esic" })} className="flex-1" />
        </View>
        <SeloRadar />
      </View>
      <View className="gap-item">
        <View className="flex-row items-center justify-between">
          <T t={18} p="titulo" accessibilityRole="header">Panorama do município</T>
          <T t={13} p="semi" cor={t.c.texto3}>Exercício {ano}</T>
        </View>
        <View className="flex-row flex-wrap gap-item">
          {indicadoresItens.map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`${item.label}: ${item.valor}. Abrir consulta`}
              onPress={() => abrirModulo(item.id)}
              className="active:opacity-70"
              style={{ width: (largura - 40 - 12) / 2 }}
            >
              <Cartao className="h-full gap-stack p-item" style={{ backgroundColor: t.c.indFundo }}>
                <Icone nome={item.icone} tamanho={22} cor={t.c.indTexto} />
                <T t={21} p="tituloForte" cor={t.c.indTexto}>{item.valor}</T>
                <T t={13} p="semi" cor={t.c.indTexto}>{item.label}</T>
              </Cartao>
            </Pressable>
          ))}
        </View>
      </View>
      <View className="gap-item">
        <TituloSecao acao={
          <Pressable accessibilityRole="button" accessibilityLabel="Ver todas as consultas" onPress={() => irAba("consulta")} className="min-h-[44px] justify-center active:opacity-70">
            <T t={13} p="forte" cor={t.c.primariaTexto}>Ver todas →</T>
          </Pressable>
        }>{t.simples ? "Principais Consultas" : "Acesso Rápido"}</TituloSecao>
        <View className="flex-row flex-wrap gap-item">
          {rapidos.map((mod) => (
            <View key={mod.id} style={{ width: (largura - 40 - 12 * (cols - 1)) / cols }}>
              <CartaoModulo mod={mod} compactar />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
