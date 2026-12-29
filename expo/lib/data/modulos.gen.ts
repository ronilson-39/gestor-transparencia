// Gerado a partir do documento de especificação (seção 7 e Apêndice A). Não editar à mão.
import type { ModuloConfig } from "../logic/types";

export const MODULOS: ModuloConfig[] = [
  {
    "id": "receitas",
    "categoria": "FISCAL",
    "nome": "Receitas",
    "colunas": [
      {
        "key": "fonte",
        "tec": "Fonte",
        "cid": "De onde veio?"
      },
      {
        "key": "classificacao",
        "tec": "Classificação / Natureza",
        "cid": "Tipo de receita"
      },
      {
        "key": "previsao_anual",
        "tec": "Previsão (R$)",
        "cid": "Esperado no ano (R$)",
        "moeda": true
      },
      {
        "key": "arrecadado",
        "tec": "Arrecadado (R$)",
        "cid": "Já entrou (R$)",
        "moeda": true
      },
      {
        "key": "pct_realizado",
        "tec": "% Realizado",
        "cid": "% já recebido"
      },
      {
        "key": "data_ref",
        "tec": "Data",
        "cid": "Atualizado em"
      }
    ],
    "filtros": [
      {
        "label": "Fonte / Natureza",
        "tipo": "lista",
        "campo": "fonte"
      },
      {
        "label": "Período / Data",
        "tipo": "texto",
        "campo": "data_ref",
        "placeholder": "Ex: 2026 ou 11/2026"
      },
      {
        "label": "Arrecadado Mín. (R$)",
        "tipo": "min",
        "campo": "arrecadado",
        "placeholder": "Mínimo"
      },
      {
        "label": "Arrecadado Máx. (R$)",
        "tipo": "max",
        "campo": "arrecadado",
        "placeholder": "Máximo"
      }
    ],
    "nomeCidadao": "Dinheiro que Entra",
    "natureza": "ESSENCIAL",
    "dimensao": "Receitas Públicas",
    "descricao": "Previsão anual e arrecadação (FPM, ICMS, FUNDEB, SUS, Convênios, Própria).",
    "descricaoCidada": "Quanto dinheiro entrou de impostos e repasses."
  },
  {
    "id": "despesas",
    "categoria": "FISCAL",
    "nome": "Despesas e Empenhos",
    "colunas": [
      {
        "key": "numero_empenho",
        "tec": "Nº Empenho",
        "cid": "Nº da reserva"
      },
      {
        "key": "contrato_origem",
        "tec": "Contrato Vinculado",
        "cid": "Qual contrato?",
        "vinculo": {
          "mod": "contratos",
          "campo": "numero"
        }
      },
      {
        "key": "solicitacao_origem",
        "tec": "Solicitação (SF/OS)",
        "cid": "Qual pedido de entrega?",
        "vinculo": {
          "mod": "solicitacoes",
          "campo": "numero_sf"
        },
        "opcional": true
      },
      {
        "key": "licitacao_originaria",
        "tec": "Licitação Originária",
        "cid": "Qual compra gerou?",
        "vinculo": {
          "mod": "licitacoes",
          "campo": "numero"
        }
      },
      {
        "key": "credor",
        "tec": "Credor",
        "cid": "Quem recebe?"
      },
      {
        "key": "cnpj_credor",
        "tec": "CPF / CNPJ",
        "cid": "CNPJ do fornecedor"
      },
      {
        "key": "unidade_funcao",
        "tec": "Unidade / Função",
        "cid": "Qual secretaria/área?"
      },
      {
        "key": "data_empenho",
        "tec": "Data",
        "cid": "Data do registro"
      },
      {
        "key": "valor",
        "tec": "Valor (R$)",
        "cid": "Quanto custou (R$)?",
        "moeda": true
      },
      {
        "key": "objeto",
        "tec": "Bem / Serviço",
        "cid": "O que foi comprado?"
      },
      {
        "key": "estagio",
        "tec": "Estágio",
        "cid": "Situação"
      }
    ],
    "filtros": [
      {
        "label": "Nº do Empenho",
        "tipo": "texto",
        "campo": "numero_empenho",
        "placeholder": "Ex: 2026NE00142"
      },
      {
        "label": "Credor / Favorecido",
        "tipo": "texto",
        "campo": "credor",
        "placeholder": "Nome ou empresa..."
      },
      {
        "label": "Estágio da Despesa",
        "tipo": "lista",
        "campo": "estagio"
      },
      {
        "label": "Licitação Originária",
        "tipo": "texto",
        "campo": "licitacao_originaria",
        "placeholder": "Ex: PE-014/2026"
      },
      {
        "label": "Contrato Vinculado",
        "tipo": "lista",
        "campo": "contrato_origem"
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor",
        "placeholder": "Mínimo"
      },
      {
        "label": "Valor Máx. (R$)",
        "tipo": "max",
        "campo": "valor",
        "placeholder": "Máximo"
      }
    ],
    "nomeCidadao": "Gastos e Pagamentos",
    "natureza": "ESSENCIAL",
    "dimensao": "Execução Orçamentária",
    "descricao": "Consulta individual de empenhos com credor, valor, bem/serviço e licitação originária.",
    "descricaoCidada": "Para quem o dinheiro foi reservado, o que chegou e o que foi pago."
  },
  {
    "id": "bancos",
    "categoria": "FISCAL",
    "nome": "Tesouraria / Bancos (OFX)",
    "colunas": [
      {
        "key": "banco",
        "tec": "Banco",
        "cid": "Banco"
      },
      {
        "key": "conta",
        "tec": "Conta",
        "cid": "Finalidade da conta"
      },
      {
        "key": "saldo",
        "tec": "Saldo (R$)",
        "cid": "Saldo hoje (R$)",
        "moeda": true
      },
      {
        "key": "data_extrato",
        "tec": "Data",
        "cid": "Data do saldo"
      }
    ],
    "filtros": [
      {
        "label": "Instituição Bancária",
        "tipo": "lista",
        "campo": "banco"
      },
      {
        "label": "Finalidade da Conta",
        "tipo": "lista",
        "campo": "conta"
      },
      {
        "label": "Data do Extrato",
        "tipo": "texto",
        "campo": "data_extrato",
        "placeholder": "Ex: 11/2026"
      },
      {
        "label": "Saldo Mín. (R$)",
        "tipo": "min",
        "campo": "saldo",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Dinheiro nos Bancos",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Disponibilidade Financeira",
    "descricao": "Saldos conciliados por banco (Banco do Brasil, Caixa, Bradesco) via extrato OFX.",
    "descricaoCidada": "Quanto dinheiro a cidade tem hoje em cada conta bancária."
  },
  {
    "id": "convenios",
    "categoria": "FISCAL",
    "nome": "Convênios",
    "colunas": [
      {
        "key": "numero",
        "tec": "Nº Convênio",
        "cid": "Nº da parceria"
      },
      {
        "key": "concedente",
        "tec": "Concedente",
        "cid": "Quem enviou?"
      },
      {
        "key": "objeto",
        "tec": "Objeto",
        "cid": "Para que serve?"
      },
      {
        "key": "valor_previsto",
        "tec": "Previsto (R$)",
        "cid": "Valor total (R$)",
        "moeda": true
      },
      {
        "key": "valor_recebido",
        "tec": "Recebido (R$)",
        "cid": "Quanto chegou (R$)?",
        "moeda": true
      },
      {
        "key": "vigencia",
        "tec": "Vigência",
        "cid": "Prazo"
      },
      {
        "key": "prestacao_contas",
        "tec": "Prestação de Contas",
        "cid": "Situação das contas"
      }
    ],
    "filtros": [
      {
        "label": "Nº do Convênio",
        "tipo": "texto",
        "campo": "numero",
        "placeholder": "Ex: CONV-941202"
      },
      {
        "label": "Órgão Concedente",
        "tipo": "lista",
        "campo": "concedente"
      },
      {
        "label": "Objeto do Convênio",
        "tipo": "texto",
        "campo": "objeto",
        "placeholder": "Buscar objeto..."
      },
      {
        "label": "Recebido Mín. (R$)",
        "tipo": "min",
        "campo": "valor_recebido",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Parcerias e Verbas",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Transferências e Convênios",
    "descricao": "Convênios celebrados, valores recebidos e prestação de contas.",
    "descricaoCidada": "Parcerias com o Governo Federal ou Estadual."
  },
  {
    "id": "renuncias",
    "categoria": "FISCAL",
    "nome": "Renúncias de Receitas",
    "colunas": [
      {
        "key": "tributo",
        "tec": "Tributo",
        "cid": "Qual imposto?"
      },
      {
        "key": "modalidade_benef",
        "tec": "Modalidade / Beneficiário",
        "cid": "Quem recebe o benefício?"
      },
      {
        "key": "base_legal",
        "tec": "Base Legal",
        "cid": "Qual lei autorizou?"
      },
      {
        "key": "valor_previsto",
        "tec": "Previsto LDO (R$)",
        "cid": "Estimado (R$)",
        "moeda": true
      },
      {
        "key": "valor_realizado",
        "tec": "Renunciado (R$)",
        "cid": "Valor isento (R$)",
        "moeda": true
      }
    ],
    "filtros": [
      {
        "label": "Tributo",
        "tipo": "lista",
        "campo": "tributo"
      },
      {
        "label": "Base Legal / Lei",
        "tipo": "texto",
        "campo": "base_legal",
        "placeholder": "Ex: Lei Mun."
      },
      {
        "label": "Renunciado Mín. (R$)",
        "tipo": "min",
        "campo": "valor_realizado",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Isenções de Impostos",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Desonerações Tributárias",
    "descricao": "Desonerações tributárias, base legal e valores previstos x renunciados.",
    "descricaoCidada": "Impostos que a cidade deixou de cobrar (isenções) e a lei que autorizou."
  },
  {
    "id": "emendas",
    "categoria": "FISCAL",
    "nome": "Emendas Parlamentares",
    "colunas": [
      {
        "key": "numero_emenda",
        "tec": "Nº Emenda",
        "cid": "Nº da emenda"
      },
      {
        "key": "parlamentar",
        "tec": "Parlamentar",
        "cid": "Quem enviou?"
      },
      {
        "key": "esfera_mod",
        "tec": "Esfera / Modalidade",
        "cid": "Origem e tipo"
      },
      {
        "key": "objeto",
        "tec": "Objeto",
        "cid": "Para que serve?"
      },
      {
        "key": "valor_recebido",
        "tec": "Recebido (R$)",
        "cid": "Quanto chegou (R$)?",
        "moeda": true
      },
      {
        "key": "valor_executado",
        "tec": "Executado (R$)",
        "cid": "Quanto já foi usado (R$)?",
        "moeda": true
      }
    ],
    "filtros": [
      {
        "label": "Nº da Emenda",
        "tipo": "texto",
        "campo": "numero_emenda",
        "placeholder": "Ex: EM-2026"
      },
      {
        "label": "Parlamentar / Esfera",
        "tipo": "lista",
        "campo": "parlamentar"
      },
      {
        "label": "Objeto / Destinação",
        "tipo": "texto",
        "campo": "objeto",
        "placeholder": "Buscar objeto..."
      },
      {
        "label": "Recebido Mín. (R$)",
        "tipo": "min",
        "campo": "valor_recebido",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Verbas de Parlamentares",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Transferências Parlamentares",
    "descricao": "Emendas federais, estaduais e municipais (inclusive Pix) e execução.",
    "descricaoCidada": "Dinheiro enviado por deputados e senadores e onde está sendo usado."
  },
  {
    "id": "licitacoes",
    "categoria": "OPERACIONAL",
    "nome": "Licitações",
    "colunas": [
      {
        "key": "numero",
        "tec": "Nº Processo",
        "cid": "Número da compra"
      },
      {
        "key": "modalidade",
        "tec": "Modalidade",
        "cid": "Como escolheu?"
      },
      {
        "key": "objeto",
        "tec": "Objeto",
        "cid": "O que está comprando?"
      },
      {
        "key": "situacao",
        "tec": "Situação",
        "cid": "Fase atual"
      },
      {
        "key": "data_abertura",
        "tec": "Data Abertura",
        "cid": "Data da disputa"
      },
      {
        "key": "vencedor",
        "tec": "Vencedor / Resultado",
        "cid": "Empresa vencedora"
      },
      {
        "key": "valor_estimado",
        "tec": "Valor (R$)",
        "cid": "Quanto custa (R$)?",
        "moeda": true
      },
      {
        "key": "link_pncp",
        "tec": "ID PNCP",
        "cid": "Código PNCP"
      }
    ],
    "filtros": [
      {
        "label": "Nº do Processo",
        "tipo": "texto",
        "campo": "numero",
        "placeholder": "Ex: PE-014/2026"
      },
      {
        "label": "Modalidade",
        "tipo": "lista",
        "campo": "modalidade"
      },
      {
        "label": "Situação / Fase",
        "tipo": "lista",
        "campo": "situacao"
      },
      {
        "label": "Objeto da Compra",
        "tipo": "texto",
        "campo": "objeto",
        "placeholder": "Buscar objeto..."
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor_estimado",
        "placeholder": "Mínimo"
      },
      {
        "label": "Valor Máx. (R$)",
        "tipo": "max",
        "campo": "valor_estimado",
        "placeholder": "Máximo"
      }
    ],
    "nomeCidadao": "Compras da Cidade",
    "natureza": "ESSENCIAL",
    "dimensao": "Compras Públicas",
    "descricao": "Editais, modalidades, fases, resultados, dispensas e inexigibilidades (PNCP).",
    "descricaoCidada": "O que está sendo comprado, como a empresa foi escolhida e quanto custa."
  },
  {
    "id": "contratos",
    "categoria": "OPERACIONAL",
    "nome": "Contratos",
    "colunas": [
      {
        "key": "numero",
        "tec": "Nº Contrato",
        "cid": "Nº do contrato"
      },
      {
        "key": "processo_origem",
        "tec": "Processo / Licitação",
        "cid": "Qual compra gerou este contrato?",
        "vinculo": {
          "mod": "licitacoes",
          "campo": "numero"
        }
      },
      {
        "key": "contratado",
        "tec": "Contratado",
        "cid": "Empresa contratada"
      },
      {
        "key": "cnpj",
        "tec": "CNPJ",
        "cid": "CNPJ"
      },
      {
        "key": "valor",
        "tec": "Valor (R$)",
        "cid": "Valor total (R$)",
        "moeda": true
      },
      {
        "key": "objeto",
        "tec": "Objeto",
        "cid": "O que foi contratado?"
      },
      {
        "key": "vigencia",
        "tec": "Vigência",
        "cid": "Validade"
      },
      {
        "key": "fiscal",
        "tec": "Fiscal",
        "cid": "Quem fiscaliza?"
      },
      {
        "key": "aditivos",
        "tec": "Aditivos / Situação",
        "cid": "Teve alteração?"
      }
    ],
    "filtros": [
      {
        "label": "Nº do Contrato",
        "tipo": "texto",
        "campo": "numero",
        "placeholder": "Ex: CT-045/2026"
      },
      {
        "label": "Processo / Licitação",
        "tipo": "lista",
        "campo": "processo_origem"
      },
      {
        "label": "Contratado ou CNPJ",
        "tipo": "texto",
        "campo": "contratado",
        "placeholder": "Nome ou CNPJ..."
      },
      {
        "label": "Fiscal do Contrato",
        "tipo": "lista",
        "campo": "fiscal"
      },
      {
        "label": "Vigência",
        "tipo": "texto",
        "campo": "vigencia",
        "placeholder": "Ex: 2026"
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Contratos Assinados",
    "natureza": "ESSENCIAL",
    "dimensao": "Gestão Contratual",
    "descricao": "Íntegra de contratos, aditivos, vigência, valores e fiscais designados.",
    "descricaoCidada": "Quem foi contratado, valor total, prazo e quem fiscaliza a entrega."
  },
  {
    "id": "solicitacoes",
    "categoria": "OPERACIONAL",
    "nome": "Solicitações de Fornecimento (SF/OS)",
    "colunas": [
      {
        "key": "numero_sf",
        "tec": "Nº Solicitação / OS",
        "cid": "Nº do pedido de entrega"
      },
      {
        "key": "contrato_origem",
        "tec": "Contrato Vinculado",
        "cid": "Qual contrato autorizou?",
        "vinculo": {
          "mod": "contratos",
          "campo": "numero"
        }
      },
      {
        "key": "descricao",
        "tec": "Itens / Serviço Solicitado",
        "cid": "O que foi pedido para entregar?"
      },
      {
        "key": "valor_sf",
        "tec": "Valor Solicitado (R$)",
        "cid": "Valor deste pedido (R$)",
        "moeda": true
      },
      {
        "key": "status_sf",
        "tec": "Situação",
        "cid": "Já virou empenho?"
      }
    ],
    "filtros": [
      {
        "label": "Nº Solicitação / OS",
        "tipo": "texto",
        "campo": "numero_sf",
        "placeholder": "Ex: SF-088/2026"
      },
      {
        "label": "Contrato Vinculado",
        "tipo": "lista",
        "campo": "contrato_origem"
      },
      {
        "label": "Situação",
        "tipo": "lista",
        "campo": "status_sf"
      },
      {
        "label": "Itens / Descrição",
        "tipo": "texto",
        "campo": "descricao",
        "placeholder": "Buscar itens..."
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor_sf",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Pedidos de Entrega / Serviço",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Cadeia Contratual • Lei 14.133",
    "descricao": "Ordens de fornecimento e ordens de serviço emitidas a partir dos contratos antes do empenho.",
    "descricaoCidada": "Pedido oficial enviado à empresa contratada para entregar o produto ou iniciar o serviço."
  },
  {
    "id": "obras",
    "categoria": "OPERACIONAL",
    "nome": "Obras Públicas",
    "colunas": [
      {
        "key": "obra",
        "tec": "Obra / Objeto",
        "cid": "O que está construindo?"
      },
      {
        "key": "empresa",
        "tec": "Empresa",
        "cid": "Quem faz a obra?"
      },
      {
        "key": "valor_contratado",
        "tec": "Contratado (R$)",
        "cid": "Valor total (R$)",
        "moeda": true
      },
      {
        "key": "valor_pago",
        "tec": "Valor Pago (R$)",
        "cid": "Já pago (R$)",
        "moeda": true
      },
      {
        "key": "execucao_pct",
        "tec": "% Executado",
        "cid": "Quanto já ficou pronto?"
      },
      {
        "key": "situacao",
        "tec": "Situação",
        "cid": "Como está hoje?"
      },
      {
        "key": "prazo_justif",
        "tec": "Previsão / Justificativa",
        "cid": "Prazo ou motivo de parada"
      },
      {
        "key": "contrato_origem",
        "tec": "Contrato Vinculado",
        "cid": "Qual contrato?",
        "vinculo": {
          "mod": "contratos",
          "campo": "numero"
        },
        "opcional": true
      }
    ],
    "filtros": [
      {
        "label": "Objeto / Local da Obra",
        "tipo": "texto",
        "campo": "obra",
        "placeholder": "Nome da obra..."
      },
      {
        "label": "Empresa Executora",
        "tipo": "lista",
        "campo": "empresa"
      },
      {
        "label": "Situação da Obra",
        "tipo": "lista",
        "campo": "situacao"
      },
      {
        "label": "Contrato Vinculado",
        "tipo": "lista",
        "campo": "contrato_origem"
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor_contratado",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Construções e Reformas",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Infraestrutura Municipal",
    "descricao": "Cronograma físico-financeiro, valores, andamento e justificativas de paralisação.",
    "descricaoCidada": "O que está sendo construído, quanto custa, quanto já ficou pronto e situação."
  },
  {
    "id": "almoxarifado",
    "categoria": "OPERACIONAL",
    "nome": "Almoxarifado & Medicamentos",
    "colunas": [
      {
        "key": "unidade",
        "tec": "Unidade",
        "cid": "Onde está guardado?"
      },
      {
        "key": "tipo",
        "tec": "Tipo",
        "cid": "Remédio ou material?"
      },
      {
        "key": "item",
        "tec": "Item",
        "cid": "Nome do item"
      },
      {
        "key": "quantidade",
        "tec": "Saldo",
        "cid": "Quantidade hoje"
      },
      {
        "key": "validade",
        "tec": "Lote / Validade",
        "cid": "Validade"
      },
      {
        "key": "status",
        "tec": "Situação",
        "cid": "Disponibilidade"
      },
      {
        "key": "data_atualizacao",
        "tec": "Atualizado em",
        "cid": "Data da conferência"
      },
      {
        "key": "contrato_origem",
        "tec": "Contrato / Empenho",
        "cid": "De qual contrato veio?",
        "vinculo": {
          "mod": "contratos",
          "campo": "numero"
        },
        "opcional": true
      }
    ],
    "filtros": [
      {
        "label": "Tipo (Medicamento/Material)",
        "tipo": "lista",
        "campo": "tipo"
      },
      {
        "label": "Unidade / Farmácia / Setor",
        "tipo": "lista",
        "campo": "unidade"
      },
      {
        "label": "Situação do Estoque",
        "tipo": "lista",
        "campo": "status"
      },
      {
        "label": "Nome do Item / Remédio",
        "tipo": "texto",
        "campo": "item",
        "placeholder": "Ex: Dipirona..."
      }
    ],
    "nomeCidadao": "Estoque de Remédios e Materiais",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Saúde e Suprimentos",
    "descricao": "Estoque de medicamentos por unidade de saúde e materiais de consumo.",
    "descricaoCidada": "Remédios e materiais disponíveis em cada posto ou secretaria."
  },
  {
    "id": "patrimonio",
    "categoria": "OPERACIONAL",
    "nome": "Patrimônio",
    "colunas": [
      {
        "key": "tombamento",
        "tec": "Tombamento",
        "cid": "Etiqueta do bem"
      },
      {
        "key": "descricao",
        "tec": "Descrição",
        "cid": "O que é o bem?"
      },
      {
        "key": "secretaria",
        "tec": "Secretaria",
        "cid": "Onde fica?"
      },
      {
        "key": "valor",
        "tec": "Valor (R$)",
        "cid": "Valor (R$)",
        "moeda": true
      },
      {
        "key": "estado",
        "tec": "Conservação",
        "cid": "Estado de uso"
      },
      {
        "key": "contrato_origem",
        "tec": "Contrato Vinculado",
        "cid": "Qual contrato comprou este bem?",
        "vinculo": {
          "mod": "contratos",
          "campo": "numero"
        },
        "opcional": true
      }
    ],
    "filtros": [
      {
        "label": "Tombamento / Bem",
        "tipo": "texto",
        "campo": "tombamento",
        "placeholder": "Ex: PAT-2026 ou Ambulância"
      },
      {
        "label": "Secretaria / Lotação",
        "tipo": "lista",
        "campo": "secretaria"
      },
      {
        "label": "Estado de Conservação",
        "tipo": "lista",
        "campo": "estado"
      },
      {
        "label": "Contrato Vinculado",
        "tipo": "lista",
        "campo": "contrato_origem"
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Bens da Cidade",
    "natureza": "RECOMENDADO",
    "dimensao": "Bens Municipais",
    "descricao": "Inventário de bens móveis e imóveis, tombamento e conservação.",
    "descricaoCidada": "Bens duráveis da cidade (ambulâncias, computadores), onde ficam e quanto valem."
  },
  {
    "id": "frotas",
    "categoria": "OPERACIONAL",
    "nome": "Frotas",
    "colunas": [
      {
        "key": "placa",
        "tec": "Placa",
        "cid": "Placa"
      },
      {
        "key": "modelo",
        "tec": "Modelo",
        "cid": "Veículo"
      },
      {
        "key": "vinculo",
        "tec": "Vínculo",
        "cid": "Próprio ou alugado?"
      },
      {
        "key": "secretaria",
        "tec": "Secretaria",
        "cid": "Serviço atendido"
      },
      {
        "key": "gasto_mes",
        "tec": "Combustível/Mês (R$)",
        "cid": "Combustível mês (R$)",
        "moeda": true
      }
    ],
    "filtros": [
      {
        "label": "Placa / Modelo",
        "tipo": "texto",
        "campo": "placa",
        "placeholder": "Ex: PHN-8B10"
      },
      {
        "label": "Vínculo (Próprio/Locado)",
        "tipo": "lista",
        "campo": "vinculo"
      },
      {
        "label": "Secretaria",
        "tipo": "lista",
        "campo": "secretaria"
      },
      {
        "label": "Combustível Mín. (R$)",
        "tipo": "min",
        "campo": "gasto_mes",
        "placeholder": "Mínimo"
      }
    ],
    "nomeCidadao": "Carros e Combustível",
    "natureza": "RECOMENDADO",
    "dimensao": "Gestão de Veículos",
    "descricao": "Veículos próprios e locados, secretaria e gastos mensais de combustível.",
    "descricaoCidada": "Veículos oficiais, em qual serviço atuam e gasto mensal de combustível."
  },
  {
    "id": "organograma",
    "categoria": "INSTITUCIONAL",
    "nome": "Estrutura Organizacional",
    "colunas": [
      {
        "key": "unidade",
        "tec": "Órgão / Unidade",
        "cid": "Nome da Secretaria ou Setor"
      },
      {
        "key": "nivel",
        "tec": "Nível",
        "cid": "Tipo de setor"
      },
      {
        "key": "superior",
        "tec": "Unidade Superior",
        "cid": "Ligado a qual órgão?"
      },
      {
        "key": "titular",
        "tec": "Titular / Responsável",
        "cid": "Quem é o responsável?"
      },
      {
        "key": "competencias",
        "tec": "Competências / Atribuições",
        "cid": "O que esse setor faz pela população?"
      },
      {
        "key": "norma",
        "tec": "Norma Vigente",
        "cid": "Lei que criou o setor"
      },
      {
        "key": "contato",
        "tec": "Endereço, Telefone e Horário",
        "cid": "Onde fica, telefone e horário"
      },
      {
        "key": "link_externo",
        "tec": "Link Externo",
        "cid": "Site oficial",
        "opcional": true
      }
    ],
    "filtros": [
      {
        "label": "Nível Hierárquico",
        "tipo": "lista",
        "campo": "nivel"
      },
      {
        "label": "Unidade Superior",
        "tipo": "lista",
        "campo": "superior"
      },
      {
        "label": "Órgão, Titular ou Competência",
        "tipo": "texto",
        "campo": "unidade",
        "placeholder": "Ex: Saúde, Licitações..."
      },
      {
        "label": "Norma Legal",
        "tipo": "texto",
        "campo": "norma",
        "placeholder": "Ex: LC 018/2025"
      }
    ],
    "nomeCidadao": "Quem Governa e Organograma",
    "natureza": "ESSENCIAL",
    "dimensao": "Governança e Organograma",
    "descricao": "Governança da entidade, secretarias, diretorias e coordenadorias com competências, norma legal e contatos.",
    "descricaoCidada": "Veja quem comanda a cidade, quais são as secretarias e coordenadorias e onde encontrar atendimento."
  },
  {
    "id": "legislacao",
    "categoria": "INSTITUCIONAL",
    "nome": "Legislação",
    "colunas": [
      {
        "key": "numero_ato",
        "tec": "Número do Ato",
        "cid": "Número da Lei ou Decreto"
      },
      {
        "key": "especie",
        "tec": "Espécie Normativa",
        "cid": "Tipo de regra"
      },
      {
        "key": "ementa",
        "tec": "Ementa / Assunto",
        "cid": "Sobre o que trata?"
      },
      {
        "key": "data_pub",
        "tec": "Data de Publicação",
        "cid": "Quando foi publicado?"
      },
      {
        "key": "situacao",
        "tec": "Situação",
        "cid": "Está valendo hoje?"
      },
      {
        "key": "texto_resumo",
        "tec": "Detalhamento / Texto do Ato",
        "cid": "Explicação simples do que diz a lei"
      }
    ],
    "filtros": [
      {
        "label": "Número do Ato",
        "tipo": "texto",
        "campo": "numero_ato",
        "placeholder": "Ex: Decreto 042"
      },
      {
        "label": "Espécie Normativa",
        "tipo": "lista",
        "campo": "especie"
      },
      {
        "label": "Situação",
        "tipo": "lista",
        "campo": "situacao"
      },
      {
        "label": "Ementa / Assunto",
        "tipo": "texto",
        "campo": "ementa",
        "placeholder": "Ex: Transparência, LAI..."
      },
      {
        "label": "Data de Publicação",
        "tipo": "texto",
        "campo": "data_pub",
        "placeholder": "Ex: 2026"
      }
    ],
    "nomeCidadao": "Leis, Decretos e Regras",
    "natureza": "ESSENCIAL",
    "dimensao": "Atos Normativos",
    "descricao": "Atos normativos oficiais: Leis Municipais, Leis Complementares, Decretos, Portarias e anexos em PDF.",
    "descricaoCidada": "Consulte as leis, decretos e portarias que definem as regras da cidade, com resumo fácil e PDF."
  },
  {
    "id": "faq",
    "categoria": "INSTITUCIONAL",
    "nome": "Perguntas Frequentes",
    "colunas": [
      {
        "key": "pergunta",
        "tec": "Pergunta",
        "cid": "Qual é a dúvida?"
      },
      {
        "key": "categoria_faq",
        "tec": "Tema",
        "cid": "Assunto"
      },
      {
        "key": "esfera_faq",
        "tec": "Poder / Entidade",
        "cid": "Vale para qual órgão?"
      },
      {
        "key": "resposta",
        "tec": "Resposta",
        "cid": "Explicação fácil para o cidadão"
      }
    ],
    "filtros": [
      {
        "label": "Tema",
        "tipo": "lista",
        "campo": "categoria_faq"
      },
      {
        "label": "Buscar dúvida ou palavra-chave",
        "tipo": "texto",
        "campo": "pergunta",
        "placeholder": "Ex: ouvidoria, prazo, obra..."
      }
    ],
    "nomeCidadao": "Dúvidas Frequentes (FAQ)",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Atendimento ao Cidadão",
    "descricao": "Respostas simples e diretas sobre o Portal da Transparência, e-SIC, Ouvidoria e cada Poder.",
    "descricaoCidada": "Tire suas dúvidas de forma rápida e fácil sobre como usar o portal e acompanhar o dinheiro público."
  },
  {
    "id": "redes_sociais",
    "categoria": "INSTITUCIONAL",
    "nome": "Redes Sociais",
    "colunas": [
      {
        "key": "rede",
        "tec": "Rede Social",
        "cid": "Qual rede social?"
      },
      {
        "key": "perfil",
        "tec": "Perfil / Canal",
        "cid": "Nome do perfil ou número"
      },
      {
        "key": "url",
        "tec": "Link Oficial (URL)",
        "cid": "Endereço do perfil"
      },
      {
        "key": "situacao",
        "tec": "Situação",
        "cid": "Está ativo?"
      },
      {
        "key": "finalidade",
        "tec": "Finalidade",
        "cid": "O que é divulgado lá?",
        "opcional": true
      }
    ],
    "filtros": [
      {
        "label": "Rede Social",
        "tipo": "lista",
        "campo": "rede"
      },
      {
        "label": "Situação",
        "tipo": "lista",
        "campo": "situacao"
      },
      {
        "label": "Buscar Perfil ou Finalidade",
        "tipo": "texto",
        "campo": "perfil",
        "placeholder": "Ex: Instagram, WhatsApp..."
      }
    ],
    "nomeCidadao": "Redes Sociais Oficiais",
    "natureza": "RECOMENDADO",
    "dimensao": "Comunicação Institucional",
    "descricao": "Divulgação dos canais e links oficiais do Poder ou órgão nas redes sociais.",
    "descricaoCidada": "Acesse as redes sociais oficiais da entidade para acompanhar avisos e serviços."
  },
  {
    "id": "rodape",
    "categoria": "INSTITUCIONAL",
    "nome": "Rodapé Institucional",
    "colunas": [
      {
        "key": "orgao",
        "tec": "Órgão / Entidade",
        "cid": "Nome do Órgão"
      },
      {
        "key": "endereco",
        "tec": "Endereço Completo",
        "cid": "Onde fica a sede?"
      },
      {
        "key": "contatos",
        "tec": "Contatos / Telefones",
        "cid": "Telefones de contato"
      },
      {
        "key": "email",
        "tec": "E-mail Oficial",
        "cid": "E-mail de contato"
      },
      {
        "key": "horario",
        "tec": "Horário de Funcionamento",
        "cid": "Horário de atendimento"
      },
      {
        "key": "versao",
        "tec": "Versão do Portal",
        "cid": "Versão",
        "opcional": true
      },
      {
        "key": "copyright",
        "tec": "Direitos Autorais",
        "cid": "Texto final",
        "opcional": true
      }
    ],
    "filtros": [],
    "nomeCidadao": "Rodapé do Site e App",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Identidade & Contato Institucional",
    "descricao": "Informações institucionais exibidas no rodapé (órgão, endereço, contatos, e-mail e horário).",
    "descricaoCidada": "Dados de contato, endereço e horário exibidos no rodapé oficial."
  },
  {
    "id": "esic",
    "categoria": "INSTITUCIONAL",
    "nome": "e-SIC (Acesso à Informação)",
    "colunas": [
      {
        "key": "referencia",
        "tec": "Referência / Relatório",
        "cid": "Período ou Informação"
      },
      {
        "key": "recebidos_resp",
        "tec": "Recebidos / Respondidos",
        "cid": "Pedidos recebidos e respondidos"
      },
      {
        "key": "prazo_medio",
        "tec": "Prazo Médio",
        "cid": "Tempo médio de resposta"
      },
      {
        "key": "sic_presencial",
        "tec": "SIC Presencial",
        "cid": "Onde pedir pessoalmente?"
      },
      {
        "key": "rol_sigilo",
        "tec": "Rol de Sigilo",
        "cid": "Há documentos sigilosos?"
      }
    ],
    "filtros": [
      {
        "label": "Relatório / Referência",
        "tipo": "texto",
        "campo": "referencia",
        "placeholder": "Buscar relatório..."
      },
      {
        "label": "Rol de Sigilo",
        "tipo": "lista",
        "campo": "rol_sigilo"
      },
      {
        "label": "Atendimento Presencial",
        "tipo": "texto",
        "campo": "sic_presencial",
        "placeholder": "Buscar endereço..."
      }
    ],
    "nomeCidadao": "Pedidos de Informação (e-SIC)",
    "natureza": "ESSENCIAL",
    "dimensao": "Acesso à Informação • LAI",
    "descricao": "Serviço de Informação ao Cidadão, relatórios estatísticos da LAI e rol de informações classificadas.",
    "descricaoCidada": "Veja quantos pedidos foram feitos, o prazo médio de resposta e onde pedir pessoalmente."
  },
  {
    "id": "ouvidoria",
    "categoria": "INSTITUCIONAL",
    "nome": "Ouvidoria & Carta de Serviços",
    "colunas": [
      {
        "key": "servico_canal",
        "tec": "Canal / Serviço",
        "cid": "Qual serviço ou canal?"
      },
      {
        "key": "tipo",
        "tec": "Tipo",
        "cid": "Categoria"
      },
      {
        "key": "prazo",
        "tec": "Prazo de Atendimento",
        "cid": "Em quanto tempo responde?"
      },
      {
        "key": "responsavel",
        "tec": "Ouvidor / Setor",
        "cid": "Quem atende?"
      },
      {
        "key": "contato",
        "tec": "Local, Telefone e E-mail",
        "cid": "Como falar?"
      }
    ],
    "filtros": [
      {
        "label": "Categoria (Ouvidoria / Carta)",
        "tipo": "lista",
        "campo": "tipo"
      },
      {
        "label": "Responsável / Setor",
        "tipo": "lista",
        "campo": "responsavel"
      },
      {
        "label": "Serviço ou Canal",
        "tipo": "texto",
        "campo": "servico_canal",
        "placeholder": "Ex: IPTU, Ouvidoria..."
      }
    ],
    "nomeCidadao": "Ouvidoria e Serviços ao Cidadão",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Ouvidoria e Participação",
    "descricao": "Canais de ouvidoria (denúncias, reclamações, sugestões e elogios) e Carta de Serviços ao Usuário.",
    "descricaoCidada": "Saiba como registrar reclamações ou denúncias anônimas e confira a lista de serviços da cidade."
  },
  {
    "id": "lgpd",
    "categoria": "INSTITUCIONAL",
    "nome": "LGPD (Proteção de Dados)",
    "colunas": [
      {
        "key": "item_lgpd",
        "tec": "Item de Conformidade LGPD",
        "cid": "Qual informação de privacidade?"
      },
      {
        "key": "dpo_resp",
        "tec": "Encarregado (DPO) / Setor",
        "cid": "Quem é o responsável?"
      },
      {
        "key": "ato_norma",
        "tec": "Ato de Nomeação / Norma",
        "cid": "Qual portaria ou decreto?"
      },
      {
        "key": "canal_titular",
        "tec": "Canal do Titular",
        "cid": "Onde falar sobre seus dados?"
      },
      {
        "key": "situacao",
        "tec": "Situação",
        "cid": "Está ativo?"
      }
    ],
    "filtros": [
      {
        "label": "Situação",
        "tipo": "lista",
        "campo": "situacao"
      },
      {
        "label": "Encarregado (DPO) / Setor",
        "tipo": "lista",
        "campo": "dpo_resp"
      },
      {
        "label": "Item ou Norma LGPD",
        "tipo": "texto",
        "campo": "item_lgpd",
        "placeholder": "Ex: DPO, Privacidade..."
      }
    ],
    "nomeCidadao": "Privacidade e Proteção de Dados (LGPD)",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Proteção de Dados • LGPD",
    "descricao": "Identificação do Encarregado pelo Tratamento de Dados (DPO), política de privacidade e canal do titular.",
    "descricaoCidada": "Veja como a cidade protege seus dados pessoais e quem é o responsável pela privacidade (DPO)."
  },
  {
    "id": "rh",
    "categoria": "GOVERNANCA",
    "nome": "RH e Folha de Pagamento",
    "colunas": [
      {
        "key": "servidor",
        "tec": "Servidor",
        "cid": "Nome"
      },
      {
        "key": "cargo",
        "tec": "Cargo",
        "cid": "Função"
      },
      {
        "key": "lotacao",
        "tec": "Lotação",
        "cid": "Onde trabalha?"
      },
      {
        "key": "vinculo",
        "tec": "Vínculo",
        "cid": "Tipo de contrato"
      },
      {
        "key": "remuneracao",
        "tec": "Bruto (R$)",
        "cid": "Salário bruto (R$)",
        "moeda": true
      },
      {
        "key": "liquido",
        "tec": "Líquido (R$)",
        "cid": "Salário líquido (R$)",
        "moeda": true
      }
    ],
    "filtros": [
      {
        "label": "Nome do Servidor",
        "tipo": "texto",
        "campo": "servidor",
        "placeholder": "Buscar servidor..."
      },
      {
        "label": "Cargo / Função",
        "tipo": "lista",
        "campo": "cargo"
      },
      {
        "label": "Lotação / Secretaria",
        "tipo": "lista",
        "campo": "lotacao"
      },
      {
        "label": "Remuneração Mín. (R$)",
        "tipo": "min",
        "campo": "remuneracao",
        "placeholder": "Mínimo"
      },
      {
        "label": "Remuneração Máx. (R$)",
        "tipo": "max",
        "campo": "remuneracao",
        "placeholder": "Máximo"
      }
    ],
    "nomeCidadao": "Servidores e Salários",
    "natureza": "ESSENCIAL",
    "dimensao": "Gestão de Pessoas",
    "descricao": "Relação nominal de servidores, remuneração e tabela salarial de cargos.",
    "descricaoCidada": "Quem trabalha na cidade, cargo, local e salário bruto."
  },
  {
    "id": "diarias",
    "categoria": "GOVERNANCA",
    "nome": "Diárias",
    "colunas": [
      {
        "key": "beneficiario",
        "tec": "Beneficiário",
        "cid": "Quem viajou?"
      },
      {
        "key": "cargo",
        "tec": "Cargo / Função",
        "cid": "Cargo"
      },
      {
        "key": "destino",
        "tec": "Destino",
        "cid": "Cidade destino"
      },
      {
        "key": "qtd_periodo",
        "tec": "Qtd. / Período",
        "cid": "Dias e datas"
      },
      {
        "key": "valor_total",
        "tec": "Valor (R$)",
        "cid": "Custo total (R$)",
        "moeda": true
      },
      {
        "key": "motivo",
        "tec": "Motivo",
        "cid": "Objetivo"
      }
    ],
    "filtros": [
      {
        "label": "Beneficiário",
        "tipo": "texto",
        "campo": "beneficiario",
        "placeholder": "Nome do servidor..."
      },
      {
        "label": "Destino",
        "tipo": "lista",
        "campo": "destino"
      },
      {
        "label": "Motivo da Viagem",
        "tipo": "texto",
        "campo": "motivo",
        "placeholder": "Buscar motivo..."
      },
      {
        "label": "Valor Mín. (R$)",
        "tipo": "min",
        "campo": "valor_total",
        "placeholder": "Mínimo"
      },
      {
        "label": "Valor Máx. (R$)",
        "tipo": "max",
        "campo": "valor_total",
        "placeholder": "Máximo"
      }
    ],
    "nomeCidadao": "Viagens a Trabalho",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Despesas de Viagem",
    "descricao": "Beneficiário, destino, valor e motivo da viagem.",
    "descricaoCidada": "Quem viajou a serviço, destino, motivo e valor."
  },
  {
    "id": "planejamento",
    "categoria": "GOVERNANCA",
    "nome": "Planejamento e Contas",
    "colunas": [
      {
        "key": "documento",
        "tec": "Relatório / Lei",
        "cid": "Documento"
      },
      {
        "key": "periodo",
        "tec": "Período",
        "cid": "Época"
      },
      {
        "key": "indice_chave",
        "tec": "Indicador",
        "cid": "Resumo para o cidadão"
      },
      {
        "key": "data_pub",
        "tec": "Publicação",
        "cid": "Data de publicação"
      },
      {
        "key": "parecer_tce",
        "tec": "Situação / TCE-AM",
        "cid": "Envio ao Tribunal"
      }
    ],
    "filtros": [
      {
        "label": "Instrumento (PPA/LDO/LOA/RREO)",
        "tipo": "lista",
        "campo": "documento"
      },
      {
        "label": "Período / Exercício",
        "tipo": "texto",
        "campo": "periodo",
        "placeholder": "Ex: 2026"
      },
      {
        "label": "Indicador / Conteúdo",
        "tipo": "texto",
        "campo": "indice_chave",
        "placeholder": "Ex: Educação, Saúde..."
      }
    ],
    "nomeCidadao": "Orçamento e Contas",
    "natureza": "ESSENCIAL",
    "dimensao": "Planejamento Fiscal",
    "descricao": "PPA, LDO, LOA, RREO, RGF (Educação 25%, Saúde 15%, LRF 54%, FUNDEB 70%).",
    "descricaoCidada": "Plano de gastos do ano e cumprimento dos mínimos de Educação e Saúde."
  },
  {
    "id": "conselhos",
    "categoria": "GOVERNANCA",
    "nome": "Conselhos & Creches",
    "colunas": [
      {
        "key": "conselho_area",
        "tec": "Conselho / Área",
        "cid": "Conselho ou serviço"
      },
      {
        "key": "documento",
        "tec": "Documento",
        "cid": "Publicação"
      },
      {
        "key": "composicao",
        "tec": "Composição / Detalhes",
        "cid": "Membros ou situação"
      },
      {
        "key": "ultima_ata",
        "tec": "Data",
        "cid": "Data"
      }
    ],
    "filtros": [
      {
        "label": "Conselho / Área",
        "tipo": "lista",
        "campo": "conselho_area"
      },
      {
        "label": "Documento / Ata",
        "tipo": "texto",
        "campo": "documento",
        "placeholder": "Buscar ata..."
      },
      {
        "label": "Data",
        "tipo": "texto",
        "campo": "ultima_ata",
        "placeholder": "Ex: 11/2026"
      }
    ],
    "nomeCidadao": "Conselhos e Creches",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Controle Social",
    "descricao": "Conselhos Municipais (FUNDEB, Saúde e Assistência Social) e lista de espera em creches.",
    "descricaoCidada": "Atas dos conselhos populares e lista de espera de creches."
  },
  {
    "id": "legislativo",
    "categoria": "GOVERNANCA",
    "nome": "Atividade Legislativa (Câmara)",
    "colunas": [
      {
        "key": "sessao_prop",
        "tec": "Proposição / Sessão",
        "cid": "Projeto ou Sessão"
      },
      {
        "key": "assunto",
        "tec": "Ementa / Assunto",
        "cid": "Sobre o que trata?"
      },
      {
        "key": "votacao",
        "tec": "Resultado / Votação",
        "cid": "Foi aprovado?"
      },
      {
        "key": "presenca",
        "tec": "Presença / Data",
        "cid": "Presença e data"
      }
    ],
    "filtros": [
      {
        "label": "Proposição / Sessão",
        "tipo": "texto",
        "campo": "sessao_prop",
        "placeholder": "Ex: PL 022/2026"
      },
      {
        "label": "Resultado / Votação",
        "tipo": "lista",
        "campo": "votacao"
      },
      {
        "label": "Ementa / Assunto",
        "tipo": "texto",
        "campo": "assunto",
        "placeholder": "Buscar projeto..."
      },
      {
        "label": "Presença / Data",
        "tipo": "texto",
        "campo": "presenca",
        "placeholder": "Ex: 2026"
      }
    ],
    "nomeCidadao": "Leis, Sessões e Votações",
    "natureza": "OBRIGATÓRIO",
    "dimensao": "Poder Legislativo",
    "descricao": "Proposições, pautas, atas das sessões, votações nominais, presença dos vereadores e comissões.",
    "descricaoCidada": "Projetos de lei, presença dos vereadores e como cada um votou nas sessões."
  }
];
