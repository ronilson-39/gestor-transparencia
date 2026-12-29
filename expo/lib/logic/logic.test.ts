import { describe, expect, test } from "bun:test";

import { MODULOS } from "../data/modulos.gen";
import { MUNICIPIOS, PALETAS_RESERVA, iniciais, paletaDe, slug } from "../data/municipios";
import { gerarCSV } from "./export";
import { estadoInicial, filtrar } from "./filters";
import { moeda } from "./format";
import { guardar, type Protocolo } from "./protocolos";
import {
  colunasVisiveis, indicadores, moduloAtivo, modulosVisiveis, moduloDe, publicado, snapshotDaApi, snapshotDemo,
} from "./snapshot";
import { montarTrilha } from "./trace";

const demo = snapshotDemo("Iranduba", "Poder Executivo");

describe("módulos e municípios", () => {
  test("são 62 municípios e 26 módulos", () => {
    expect(MUNICIPIOS.length).toBe(62);
    expect(new Set(MUNICIPIOS).size).toBe(62);
    expect(MODULOS.length).toBe(26);
  });

  test("município sem paleta própria usa a reserva pelo resto da soma dos caracteres", () => {
    expect(paletaDe("Iranduba").primary).toBe("#007a3d");
    let soma = 0;
    for (const ch of "Anori") soma += ch.charCodeAt(0);
    expect(paletaDe("Anori")).toEqual(PALETAS_RESERVA[soma % 3]);
  });

  test("a paleta da API substitui a do município", () => {
    const api = { primary: "#111111", dark: "#222222", accent: "#333333", light: "#eeeeee" };
    expect(paletaDe("Iranduba", api).primary).toBe("#111111");
  });

  test("slug e iniciais", () => {
    expect(slug("Santo Antônio do Içá")).toBe("santoantoniodoica");
    expect(iniciais("São Gabriel da Cachoeira")).toBe("SG");
    expect(iniciais("Manaus")).toBe("MA");
  });
});

describe("disponibilidade de módulos", () => {
  test("Executivo não tem o módulo legislativo; a Câmara tem e perde obras", () => {
    expect(moduloAtivo(demo, "legislativo")).toBe(false);
    const camara = snapshotDemo("Iranduba", "Poder Legislativo");
    expect(moduloAtivo(camara, "legislativo")).toBe(true);
    expect(moduloAtivo(camara, "obras")).toBe(false);
  });

  test("o valor do gestor vence o padrão e o rodapé nunca aparece nas listas", () => {
    const s = { ...demo, disabledMods: { legislativo: false, rh: true } };
    expect(moduloAtivo(s, "legislativo")).toBe(true);
    expect(moduloAtivo(s, "rh")).toBe(false);
    expect(modulosVisiveis(demo).some((m) => m.id === "rodape")).toBe(false);
  });
});

describe("filtros", () => {
  const despesas = moduloDe("despesas")!;
  const registros = demo.dataByMod.despesas;

  test("ano, lista e valor mínimo combinam com E", () => {
    const e = estadoInicial(despesas, "2026");
    expect(filtrar(despesas, registros, e).length).toBe(3);
    e.valores[2] = "pago";
    expect(filtrar(despesas, registros, e).length).toBe(2);
    e.valores[5] = "350000";
    expect(filtrar(despesas, registros, e).map((r) => r.numero_empenho)).toEqual(["2026NE00142"]);
  });

  test("filtro de texto procura no campo indicado ou em qualquer campo", () => {
    const e = estadoInicial(despesas, "Todos");
    e.valores[1] = "ambulância";
    expect(filtrar(despesas, registros, e).map((r) => r.numero_empenho)).toEqual(["2026NE00315"]);
  });

  test("registro sem número fica fora do filtro de valor", () => {
    const e = estadoInicial(despesas, "Todos");
    e.valores[5] = "1";
    expect(filtrar(despesas, [{ ano: "2026", valor: "" }], e).length).toBe(0);
  });
});

describe("rastreabilidade", () => {
  test("CT-062/2026 mostra as 5 etapas", () => {
    const contrato = demo.dataByMod.contratos.find((r) => r.numero === "CT-062/2026")!;
    const etapas = montarTrilha("contratos", contrato, demo.dataByMod, demo.pdfsByMod);
    expect(etapas.map((e) => e.itens.map((i) => i.ref))).toEqual([
      ["PE-027/2026"], ["CT-062/2026"], ["SF-104/2026"], ["2026NE00315"], ["PAT-2026-00182"],
    ]);
    expect(etapas[4].modId).toBe("patrimonio");
    expect(etapas[1].itens[0].pdfs.length).toBe(2);
  });

  test("partindo do bem patrimonial chega à mesma licitação", () => {
    const bem = demo.dataByMod.patrimonio[0];
    const etapas = montarTrilha("patrimonio", bem, demo.dataByMod);
    expect(etapas[0].itens[0].ref).toBe("PE-027/2026");
    expect(etapas[3].itens[0].ref).toBe("2026NE00315");
  });
});

describe("indicadores e dados da API", () => {
  test("os quatro indicadores usam o mesmo exercício", () => {
    const i = indicadores(demo, "2026");
    expect(i.receitas).toBe(54800000 + 43100000 + 21200000);
    expect(i.bancos).toBe(11450000 + 7620000 + 4180000);
    expect(i.empenhos).toBe(6);
    expect(i.itens).toBe(4);
  });

  test("módulo que não veio da API fica vazio, sem dado de demonstração", () => {
    const s = snapshotDaApi(
      { dataByMod: { contratos: [{ ano: "2026", numero: "CT-001/2026" }] }, hiddenFields: { rh: { liquido: true } } },
      "Iranduba", "Poder Executivo", "2026-12-28T10:00:00Z",
    );
    expect(s.dataByMod.contratos.length).toBe(1);
    expect(s.dataByMod.receitas).toBeUndefined();
    expect(publicado(s, "receitas")).toBe(false);
    expect(colunasVisiveis(s, moduloDe("rh")!).some((c) => c.key === "liquido")).toBe(false);
  });
});

describe("exportação e protocolos", () => {
  test("CSV tem BOM, separador ;, ano e campos adicionais", () => {
    const mod = moduloDe("bancos")!;
    const csv = gerarCSV(
      [{ ano: "2026", banco: 'Banco "X"', conta: "Movimento", saldo: 10, data_extrato: "1/1/2026",
         _customFields: [{ label: "Obs", value: "ok", visibility: "exibir" }, { label: "Y", value: "z", visibility: "nao_exibir" }] }],
      mod.colunas,
    );
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    const [cab, linha] = csv.slice(1).split("\r\n");
    expect(cab).toBe('"ano";"banco";"conta";"saldo";"data_extrato";"informacoes_adicionais"');
    expect(linha).toBe('"2026";"Banco ""X""";"Movimento";"10";"1/1/2026";"Obs: ok"');
  });

  test("moeda em R$ sem centavos", () => {
    expect(moeda(385000)).toBe("R$ 385.000");
    expect(moeda("")).toBe("—");
  });

  test("o aparelho guarda só os 50 protocolos mais recentes", () => {
    let lista: Protocolo[] = [];
    for (let i = 0; i < 60; i++) {
      lista = guardar(lista, {
        id: String(i), canal: "esic", categoria: "e-SIC", assunto: "a", descricao: "d", anonimo: false,
        municipio: "Iranduba", entidade: "Poder Executivo", criadoEm: "", status: "pendente",
      });
    }
    expect(lista.length).toBe(50);
    expect(lista[0].id).toBe("59");
  });
});
