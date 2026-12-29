import { Pressable, View } from "react-native";

import { entidadeDe } from "@/lib/data/entidades";
import { moduloAtivo, moduloDe, registrosDe } from "@/lib/logic/snapshot";
import { type Registro, texto } from "@/lib/logic/types";
import { dataHora, plural } from "@/lib/logic/format";
import { useLoja } from "@/lib/store";
import { useTema } from "@/lib/tema";

import { Botao, Cartao, Faixa, Icone, type NomeIcone, T } from "./base";
import { SeloRadar } from "./chrome";
import { CardFAQ } from "./modulo";

export function Institucional() {
  const t = useTema();
  const { prefs, snapshot, abrirModulo } = useLoja();
  const itens = [
    { id: "organograma", titulo: "Estrutura Organizacional", descricao: "Quem governa, secretarias, coordenadorias e contatos" },
    { id: "legislacao", titulo: "Legislação Municipal", descricao: "Leis, decretos, portarias e atos normativos oficiais" },
    { id: "lgpd", titulo: "LGPD & Privacidade", descricao: "Encarregado de Dados (DPO) e política de proteção" },
    { id: "redes_sociais", titulo: "Redes Sociais Oficiais", descricao: "Perfis institucionais e canais de comunicação" },
  ];
  return (
    <View className="gap-group">
      <Faixa rotulo={`Institucional • ${prefs.municipio}`} texto="Conheça a estrutura administrativa, leis municipais, proteção de dados (LGPD) e canais oficiais." />
      <View className="gap-item">
        {itens.filter((i) => moduloAtivo(snapshot, i.id)).map((i) => (
          <Pressable key={i.id} accessibilityRole="button" accessibilityLabel={i.titulo} onPress={() => abrirModulo(i.id)} className="active:opacity-70">
            <Cartao className="gap-item">
              <View className="flex-row items-start gap-item">
                <View className="h-[44px] w-[44px] items-center justify-center rounded-control" style={{ backgroundColor: t.c.clara }}>
                  <Icone nome={i.id as NomeIcone} tamanho={24} />
                </View>
                <View className="flex-1 gap-inline">
                  <T t={18} p="titulo">{i.titulo}</T>
                  <T t={14} cor={t.c.texto2}>{i.descricao}</T>
                </View>
                <Icone nome="seta" tamanho={18} cor={t.c.texto3} />
              </View>
              <T t={13} p="semi" cor={t.c.primariaTexto}>{plural(registrosDe(snapshot, i.id).length, "item", "itens")}</T>
            </Cartao>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function Servicos() {
  const t = useTema();
  const { snapshot, protocolos, prefs, abrirJanela, abrirModulo } = useLoja();
  const n = (id: string) => registrosDe(snapshot, id).length;
  const recentes = protocolos.filter((p) => p.municipio === prefs.municipio && p.entidade === prefs.entidade).slice(0, 5);
  const itens = [
    {
      titulo: "e-SIC (Pedido de Informação)", descricao: "Solicite documentos e informações públicas pela Lei de Acesso à Informação (prazo de 20 dias).",
      acao: "Solicitar agora →", icone: "esic" as NomeIcone, tocar: () => abrirJanela({ tipo: "esic" }),
    },
    {
      titulo: "Ouvidoria Municipal", descricao: "Registre denúncias (com opção anônima), reclamações, sugestões ou elogios sobre serviços.",
      acao: "Enviar relato →", icone: "ouvidoria" as NomeIcone, tocar: () => abrirJanela({ tipo: "ouvidoria" }),
    },
    {
      titulo: "Carta de Serviços ao Usuário", descricao: "Consulte prazos, locais de atendimento, documentos necessários e canais presenciais.",
      acao: "Ver serviços →", icone: "doc" as NomeIcone, tocar: () => abrirModulo("ouvidoria"),
    },
    ...(moduloAtivo(snapshot, "almoxarifado") ? [{
      titulo: "Saúde: Estoque de Medicamentos", descricao: "Verifique a disponibilidade de remédios e materiais nas farmácias e UBS do município.",
      acao: `${plural(n("almoxarifado"), "item", "itens")} →`, icone: "almoxarifado" as NomeIcone, tocar: () => abrirModulo("almoxarifado"),
    }] : []),
    ...(moduloAtivo(snapshot, "conselhos") ? [{
      titulo: "Conselhos Municipais & Creches", descricao: "Acompanhe atas dos conselhos (FUNDEB, Saúde) e a lista de espera em creches.",
      acao: `${plural(n("conselhos"), "registro", "registros")} →`, icone: "conselhos" as NomeIcone, tocar: () => abrirModulo("conselhos"),
    }] : []),
  ];
  return (
    <View className="gap-group">
      <Faixa rotulo="ATENDIMENTO & UTILIDADE PÚBLICA" titulo="Serviços ao Cidadão" texto="Envie pedidos de informação, manifestações na Ouvidoria e consulte serviços de saúde e educação." />
      <View className="gap-item">
        {itens.map((i) => (
          <Cartao key={i.titulo} className="gap-item">
            <View className="flex-row items-center gap-item">
              <View className="h-[44px] w-[44px] items-center justify-center rounded-control" style={{ backgroundColor: t.c.clara }}>
                <Icone nome={i.icone === ("doc" as NomeIcone) ? "contratos" : i.icone} tamanho={24} />
              </View>
              <T t={18} p="titulo" style={{ flex: 1 }}>{i.titulo}</T>
            </View>
            <T t={15} cor={t.c.texto2}>{i.descricao}</T>
            <Botao rotulo={i.acao} variante="suave" aoTocar={i.tocar} className="self-start" />
          </Cartao>
        ))}
      </View>
      {recentes.length > 0 ? (
        <View className="gap-item">
          <T t={18} p="titulo" accessibilityRole="header">Meus Protocolos Registrados</T>
          {recentes.map((p) => (
            <Pressable key={p.id} accessibilityRole="button" accessibilityLabel={`Acompanhar ${p.protocolo || p.id}`} onPress={() => abrirJanela({ tipo: "protocolos" })} className="active:opacity-70">
              <Cartao className="gap-inline">
                <T t={15} p="forte" cor={t.c.primariaTexto}>{p.protocolo || p.id}</T>
                <T t={14}>{p.assunto}</T>
                <T t={13} cor={p.status === "pendente" ? t.c.avisoTexto : t.c.sucessoTexto}>{p.status === "pendente" ? "Pendente de envio" : "Enviado ao Portal do Gestor via API"} • {dataHora(p.criadoEm)}</T>
              </Cartao>
            </Pressable>
          ))}
        </View>
      ) : null}
      <Botao rotulo="Acompanhar protocolo" icone="relogio" variante="contorno" aoTocar={() => abrirJanela({ tipo: "protocolos" })} />
    </View>
  );
}

export function SobreInicio() {
  return <Faixa rotulo="SOBRE O PORTAL & DÚVIDAS FREQUENTES" titulo="Sobre / FAQ" texto="Entenda como acompanhar o dinheiro público, seus direitos pela LAI e tire dúvidas rápidas." />;
}

export function SobreFim() {
  const t = useTema();
  const { prefs, abrirJanela } = useLoja();
  return (
    <View className="gap-group">
      <Cartao className="gap-item">
        <T t={18} p="titulo" accessibilityRole="header">Sobre o Transparência AM</T>
        <T t={15} cor={t.c.texto2}>Aplicativo público e gratuito desenvolvido para garantir acesso simples e transparente às contas, obras, compras e serviços municipais em todo o Amazonas, em conformidade com a Lei de Acesso à Informação (LAI), Lei 14.133/2021 e critérios do Programa Nacional de Transparência Pública (PNTP).</T>
        <SeloRadar />
        <Botao rotulo="Central de Acessibilidade & VLibras" icone="acessibilidade" variante="suave" aoTocar={() => abrirJanela({ tipo: "acessibilidade" })} />
      </Cartao>
      <Cartao className="gap-item">
        <T t={18} p="titulo">{entidadeDe(prefs.entidade).contato}</T>
        <T t={15} cor={t.c.texto2}>Fale diretamente com nossa equipe pelos canais oficiais gratuitos.</T>
        <View className="flex-row flex-wrap gap-stack">
          <Botao rotulo="Pedido e-SIC" aoTocar={() => abrirJanela({ tipo: "esic" })} className="flex-1" />
          <Botao rotulo="Ouvidoria" variante="contorno" aoTocar={() => abrirJanela({ tipo: "ouvidoria" })} className="flex-1" />
        </View>
      </Cartao>
      <Cartao className="gap-item">
        <T t={18} p="titulo">Privacidade no aplicativo</T>
        <T t={14} cor={t.c.texto2}>A consulta é gratuita e não exige cadastro. A sua cidade, entidade e escolhas de acessibilidade ficam guardadas neste aparelho. Ao enviar um pedido e-SIC ou uma manifestação, o assunto, o relato e o contato opcional são enviados ao órgão selecionado pelo Portal do Gestor. No anonimato, nenhum contato é enviado.</T>
        <T t={14} cor={t.c.texto2}>Se o órgão não responder, o pedido fica pendente neste aparelho. Ele será reenviado quando o aplicativo conseguir se conectar. Só a resposta do órgão gera um protocolo oficial e inicia o prazo legal. Não inclua dados pessoais de terceiros sem necessidade.</T>
        <T t={14} cor={t.c.texto2}>Os protocolos guardados neste aparelho são privados; proteja o acesso ao celular. Links externos abrem sites com suas próprias regras de privacidade.</T>
        <Botao rotulo="LGPD & Privacidade" variante="suave" aoTocar={() => { /* Navigation supplied by module button below */ }} desabilitado />
      </Cartao>
    </View>
  );
}

export function AindaDuvida() {
  const t = useTema();
  const { abrirJanela } = useLoja();
  return (
    <Cartao className="gap-item">
      <T t={18} p="titulo">Ainda ficou com alguma dúvida?</T>
      <T t={15} cor={t.c.texto2}>Fale diretamente com nossa equipe pelos canais oficiais gratuitos.</T>
      <Botao rotulo="Pedido e-SIC" variante="suave" aoTocar={() => abrirJanela({ tipo: "esic" })} />
    </Cartao>
  );
}
