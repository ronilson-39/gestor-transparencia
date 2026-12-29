export type Entidade = {
  id: string;
  rotulo: string;
  curto: string;
  prefixo: string;
  desativados: string[];
  contato: string;
};

export const ENTIDADES: Entidade[] = [
  {
    id: "Poder Executivo",
    rotulo: "Poder Executivo (Prefeitura)",
    curto: "Prefeitura Municipal",
    prefixo: "PREFEITURA DE",
    desativados: ["legislativo"],
    contato: "Precisa falar com a Prefeitura?",
  },
  {
    id: "Poder Legislativo",
    rotulo: "Poder Legislativo (Câmara)",
    curto: "Câmara Municipal",
    prefixo: "CÂMARA MUNICIPAL DE",
    desativados: ["obras", "almoxarifado", "renuncias", "conselhos", "convenios"],
    contato: "Precisa falar com a Câmara?",
  },
  {
    id: "Autarquia",
    rotulo: "Autarquia / Instituto",
    curto: "Autarquia Municipal",
    prefixo: "AUTARQUIA MUNICIPAL DE",
    desativados: ["legislativo", "obras", "almoxarifado", "renuncias", "emendas", "conselhos"],
    contato: "Precisa falar com a Autarquia?",
  },
  {
    id: "Fundos Municipais",
    rotulo: "Fundos Municipais",
    curto: "Fundos Municipais",
    prefixo: "FUNDOS MUNICIPAIS DE",
    desativados: ["legislativo", "renuncias", "obras"],
    contato: "Precisa falar com os Fundos Municipais?",
  },
  {
    id: "Secretarias",
    rotulo: "Secretarias Municipais",
    curto: "Secretarias Municipais",
    prefixo: "SECRETARIAS DE",
    desativados: ["legislativo", "receitas", "bancos", "renuncias", "emendas", "planejamento"],
    contato: "Precisa falar com as Secretarias?",
  },
];

export function entidadeDe(id: string): Entidade {
  return ENTIDADES.find((e) => e.id === id) ?? ENTIDADES[0];
}
