// Gerado a partir do documento de especificação (seção 7 e Apêndice A). Não editar à mão.
import type { Pdf, Registro } from "../logic/types";

// Todos os nomes, empresas, CNPJs e valores são fictícios.
export const DEMO_DADOS: Record<string, Registro[]> = {
  "receitas": [
    {
      "fonte": "FPM",
      "classificacao": "1.7.1.1.51 — Cota-Parte FPM",
      "previsao_anual": 62000000,
      "arrecadado": 54800000,
      "pct_realizado": "88,4%",
      "data_ref": "18/11/2026",
      "ano": "2026"
    },
    {
      "fonte": "FUNDEB",
      "classificacao": "1.7.5.1.50 — Transferência FUNDEB",
      "previsao_anual": 48000000,
      "arrecadado": 43100000,
      "pct_realizado": "89,8%",
      "data_ref": "18/11/2026",
      "ano": "2026"
    },
    {
      "fonte": "SUS",
      "classificacao": "1.7.1.3.50 — Repasse FNS/SUS",
      "previsao_anual": 24000000,
      "arrecadado": 21200000,
      "pct_realizado": "88,3%",
      "data_ref": "18/11/2026",
      "ano": "2026"
    }
  ],
  "despesas": [
    {
      "numero_empenho": "2026NE00142",
      "contrato_origem": "CT-045/2026",
      "solicitacao_origem": "SF-088/2026",
      "licitacao_originaria": "PE-014/2026",
      "credor": "Amazônia Med Distribuidora Ltda",
      "cnpj_credor": "12.345.678/0001-90",
      "unidade_funcao": "SEMSA • 10-Saúde",
      "data_empenho": "05/03/2026",
      "valor": 385000,
      "objeto": "Medicamentos farmácia básica",
      "estagio": "Pago",
      "ano": "2026"
    },
    {
      "numero_empenho": "2026NE00219",
      "contrato_origem": "CT-051/2026",
      "solicitacao_origem": "OS-019/2026",
      "licitacao_originaria": "CE-003/2026",
      "credor": "Rio Negro Engenharia S/A",
      "cnpj_credor": "23.456.789/0001-12",
      "unidade_funcao": "SEMINF • 15-Urbanismo",
      "data_empenho": "14/04/2026",
      "valor": 920000,
      "objeto": "Pavimentação Av. Central — Trecho II",
      "estagio": "Liquidado",
      "ano": "2026"
    },
    {
      "numero_empenho": "2026NE00315",
      "contrato_origem": "CT-062/2026",
      "solicitacao_origem": "SF-104/2026",
      "licitacao_originaria": "PE-027/2026",
      "credor": "Norte Veículos Especiais Ltda",
      "cnpj_credor": "34.567.890/0001-44",
      "unidade_funcao": "SEMSA • 10-Saúde",
      "data_empenho": "16/05/2026",
      "valor": 312000,
      "objeto": "Aquisição de bem patrimonial: Ambulância Tipo B Sprinter 0km",
      "estagio": "Pago",
      "ano": "2026"
    }
  ],
  "bancos": [
    {
      "banco": "Banco do Brasil",
      "conta": "Movimento",
      "saldo": 11450000,
      "data_extrato": "18/11/2026",
      "ano": "2026"
    },
    {
      "banco": "Caixa Econômica",
      "conta": "Convênios",
      "saldo": 7620000,
      "data_extrato": "18/11/2026",
      "ano": "2026"
    },
    {
      "banco": "Bradesco",
      "conta": "Arrecadação",
      "saldo": 4180000,
      "data_extrato": "18/11/2026",
      "ano": "2026"
    }
  ],
  "convenios": [
    {
      "numero": "CONV-941202/2026",
      "concedente": "Ministério da Saúde",
      "objeto": "Equipamentos para Policlínica",
      "valor_previsto": 1200000,
      "valor_recebido": 850000,
      "vigencia": "01/02/2026 a 31/12/2026",
      "prestacao_contas": "Em Execução (Regular)",
      "ano": "2026"
    }
  ],
  "renuncias": [
    {
      "tributo": "IPTU",
      "modalidade_benef": "Isenção — Famílias Baixa Renda e Idosos",
      "base_legal": "Lei Mun. 412/2023",
      "valor_previsto": 180000,
      "valor_realizado": 162400,
      "ano": "2026"
    }
  ],
  "emendas": [
    {
      "numero_emenda": "EM-2026-4102",
      "parlamentar": "Bancada Federal AM",
      "esfera_mod": "Federal • Transferência Especial (Pix)",
      "objeto": "Patrulha mecanizada rural",
      "valor_recebido": 600000,
      "valor_executado": 490000,
      "ano": "2026"
    }
  ],
  "licitacoes": [
    {
      "numero": "PE-014/2026",
      "modalidade": "Pregão Eletrônico",
      "objeto": "Aquisição de medicamentos para postos de saúde",
      "situacao": "Homologada",
      "data_abertura": "18/02/2026",
      "vencedor": "Amazônia Med Distribuidora Ltda",
      "valor_estimado": 420000,
      "link_pncp": "PNCP-2026-0014",
      "ano": "2026"
    },
    {
      "numero": "CE-003/2026",
      "modalidade": "Concorrência Eletrônica",
      "objeto": "Pavimentação Av. Central — Trecho II",
      "situacao": "Homologada",
      "data_abertura": "12/03/2026",
      "vencedor": "Rio Negro Engenharia S/A",
      "valor_estimado": 1450000,
      "link_pncp": "PNCP-2026-0003",
      "ano": "2026"
    },
    {
      "numero": "PE-027/2026",
      "modalidade": "Pregão Eletrônico",
      "objeto": "Aquisição de bem patrimonial: Ambulância Tipo B Sprinter 0km (PA-027/2026)",
      "situacao": "Homologada",
      "data_abertura": "10/04/2026",
      "vencedor": "Norte Veículos Especiais Ltda",
      "valor_estimado": 312000,
      "link_pncp": "PNCP-2026-0027",
      "ano": "2026"
    }
  ],
  "contratos": [
    {
      "numero": "CT-045/2026",
      "processo_origem": "PE-014/2026",
      "contratado": "Amazônia Med Distribuidora Ltda",
      "cnpj": "12.345.678/0001-90",
      "valor": 385000,
      "objeto": "Fornecimento de medicamentos básicos para UBS",
      "vigencia": "01/03/2026 a 28/02/2027",
      "fiscal": "Maria Silva",
      "aditivos": "Vigente • Sem aditivos",
      "ano": "2026"
    },
    {
      "numero": "CT-051/2026",
      "processo_origem": "CE-003/2026",
      "contratado": "Rio Negro Engenharia S/A",
      "cnpj": "23.456.789/0001-12",
      "valor": 1450000,
      "objeto": "Pavimentação e drenagem Av. Central — Trecho II",
      "vigencia": "01/04/2026 a 30/03/2027",
      "fiscal": "Eng. Paulo Rocha",
      "aditivos": "Vigente • 1º Aditivo Prazo",
      "ano": "2026"
    },
    {
      "numero": "CT-062/2026",
      "processo_origem": "PE-027/2026",
      "contratado": "Norte Veículos Especiais Ltda",
      "cnpj": "34.567.890/0001-44",
      "valor": 312000,
      "objeto": "Aquisição de Ambulância Tipo B Sprinter 0km",
      "vigencia": "10/05/2026 a 10/11/2026",
      "fiscal": "José Augusto (Patrimônio)",
      "aditivos": "Concluído / Entregue",
      "ano": "2026"
    }
  ],
  "solicitacoes": [
    {
      "numero_sf": "SF-088/2026",
      "contrato_origem": "CT-045/2026",
      "descricao": "1ª Remessa de medicamentos da farmácia básica",
      "valor_sf": 385000,
      "status_sf": "Empenhada",
      "ano": "2026"
    },
    {
      "numero_sf": "OS-019/2026",
      "contrato_origem": "CT-051/2026",
      "descricao": "Ordem de Serviço — Pavimentação Trecho II",
      "valor_sf": 920000,
      "status_sf": "Empenhada",
      "ano": "2026"
    },
    {
      "numero_sf": "SF-104/2026",
      "contrato_origem": "CT-062/2026",
      "descricao": "Fornecimento de 01 Ambulância Tipo B Sprinter 0km para incorporação patrimonial",
      "valor_sf": 312000,
      "status_sf": "Empenhada",
      "ano": "2026"
    }
  ],
  "obras": [
    {
      "obra": "Pavimentação Av. Central — Trecho II",
      "empresa": "Rio Negro Engenharia S/A",
      "valor_contratado": 1450000,
      "valor_pago": 920000,
      "execucao_pct": "68%",
      "situacao": "Em Execução",
      "prazo_justif": "Previsão: 30/03/2027 • Cronograma regular",
      "contrato_origem": "CT-051/2026",
      "ano": "2026"
    }
  ],
  "almoxarifado": [
    {
      "unidade": "Farmácia Básica Central",
      "tipo": "Medicamento",
      "item": "Dipirona Sódica 500mg",
      "quantidade": 14200,
      "validade": "L26A • 08/2027",
      "status": "Disponível",
      "data_atualizacao": "18/11/2026",
      "contrato_origem": "CT-045/2026",
      "ano": "2026"
    },
    {
      "unidade": "Almoxarifado Educação",
      "tipo": "Material",
      "item": "Kit Escolar Fundamental",
      "quantidade": 1200,
      "validade": "N/A",
      "status": "Disponível",
      "data_atualizacao": "18/11/2026",
      "ano": "2026"
    }
  ],
  "patrimonio": [
    {
      "tombamento": "PAT-2026-00182",
      "descricao": "Ambulância Tipo B Sprinter 0km",
      "secretaria": "Saúde",
      "valor": 312000,
      "estado": "Novo",
      "contrato_origem": "CT-062/2026",
      "ano": "2026"
    }
  ],
  "frotas": [
    {
      "placa": "PHN-8B10",
      "modelo": "Ônibus Escolar Volare 2023",
      "vinculo": "Próprio (FNDE)",
      "secretaria": "Educação",
      "gasto_mes": 4820,
      "ano": "2026"
    }
  ],
  "organograma": [
    {
      "unidade": "Gabinete do Prefeito e Vice-Prefeito",
      "nivel": "Governança",
      "superior": "Poder Executivo Municipal",
      "titular": "Chefe do Poder Executivo Municipal",
      "competencias": "Direção superior da administração pública, coordenação política, sanção de leis e articulação institucional.",
      "norma": "Lei Orgânica Municipal / LC 018/2025",
      "contato": "Paço Municipal • Centro • 08h às 14h • gabinete@{slug}.am.gov.br",
      "link_externo": "https://aam.org.br/municipios/",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "unidade": "Secretaria Municipal de Saúde (SEMSA)",
      "nivel": "Secretaria",
      "superior": "Gabinete do Prefeito e Vice-Prefeito",
      "titular": "Secretário(a) Municipal de Saúde",
      "competencias": "Gestão do SUS municipal, Unidades Básicas de Saúde, vigilância epidemiológica e assistência farmacêutica.",
      "norma": "LC Mun. nº 018/2025",
      "contato": "Rua da Saúde, 210 • Centro • 08h às 14h • semsa@{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "unidade": "Secretaria Municipal de Educação (SEMED)",
      "nivel": "Secretaria",
      "superior": "Gabinete do Prefeito e Vice-Prefeito",
      "titular": "Secretário(a) Municipal de Educação",
      "competencias": "Gestão da rede municipal de ensino infantil e fundamental, transporte escolar, merenda e FUNDEB.",
      "norma": "LC Mun. nº 018/2025",
      "contato": "Av. Educação, 45 • Centro • 08h às 14h • semed@{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "unidade": "Secretaria Municipal de Administração e Fazenda (SEMAF)",
      "nivel": "Secretaria",
      "superior": "Gabinete do Prefeito e Vice-Prefeito",
      "titular": "Secretário(a) de Administração e Fazenda",
      "competencias": "Arrecadação tributária, contabilidade pública, tesouraria, folha de pagamento, compras e patrimônio.",
      "norma": "LC Mun. nº 018/2025",
      "contato": "Paço Municipal, Térreo • 08h às 14h • semaf@{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "unidade": "Coordenadoria de Atenção Básica e Farmácia",
      "nivel": "Coordenadoria",
      "superior": "Secretaria Municipal de Saúde (SEMSA)",
      "titular": "Coordenador(a) de Atenção Básica",
      "competencias": "Coordenação das equipes de Saúde da Família (ESF), vacinação e controle de estoque de medicamentos.",
      "norma": "Decreto Mun. nº 042/2025",
      "contato": "Anexo SEMSA • 08h às 14h • atencaobasica@{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "unidade": "Coordenadoria de Licitações e Contratos (CPL)",
      "nivel": "Coordenadoria",
      "superior": "Secretaria Municipal de Administração e Fazenda (SEMAF)",
      "titular": "Agente de Contratação / Pregoeiro(a)",
      "competencias": "Condução de pregões, dispensas, contratos administrativos e publicação no PNCP (Lei 14.133/2021).",
      "norma": "Decreto Mun. nº 015/2025",
      "contato": "Paço Municipal, Sala 04 • 08h às 14h • licitacao@{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "unidade": "Presidência da Câmara e Mesa Diretora",
      "nivel": "Governança",
      "superior": "Poder Legislativo Municipal",
      "titular": "Presidente da Câmara Municipal",
      "competencias": "Direção dos trabalhos legislativos, representação do Legislativo e ordenação de despesas da Câmara.",
      "norma": "Regimento Interno / Lei Orgânica",
      "contato": "Plenário Municipal • 08h às 14h • presidencia@camara.{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Legislativo"
    },
    {
      "unidade": "Diretoria Geral e Controladoria Legislativa",
      "nivel": "Secretaria",
      "superior": "Presidência da Câmara e Mesa Diretora",
      "titular": "Diretor(a) Geral / Controlador(a)",
      "competencias": "Gestão administrativa, financeira, transparência ativa e controle interno do Poder Legislativo.",
      "norma": "Resolução Legislativa nº 04/2025",
      "contato": "Câmara Municipal, Sala 02 • 08h às 14h • controle@camara.{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Legislativo"
    },
    {
      "unidade": "Coordenadoria de Apoio às Comissões e Plenário",
      "nivel": "Coordenadoria",
      "superior": "Diretoria Geral e Controladoria Legislativa",
      "titular": "Coordenador(a) Legislativo(a)",
      "competencias": "Elaboração de pautas, atas das sessões, tramitação de projetos de lei e registro de votações.",
      "norma": "Resolução Legislativa nº 04/2025",
      "contato": "Câmara Municipal • 08h às 14h • plenario@camara.{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Poder Legislativo"
    },
    {
      "unidade": "Superintendência / Presidência da Autarquia",
      "nivel": "Governança",
      "superior": "Autarquia Municipal",
      "titular": "Diretor-Presidente",
      "competencias": "Gestão autárquica, política previdenciária ou de serviços delegados e prestação de contas ao TCE-AM.",
      "norma": "Lei Municipal de Criação da Autarquia",
      "contato": "Sede da Autarquia • 08h às 14h • contato@autarquia.{slug}.am.gov.br",
      "ano": "2026",
      "_ent": "Autarquia"
    },
    {
      "unidade": "Coordenadoria de Benefícios e Finanças",
      "nivel": "Coordenadoria",
      "superior": "Superintendência / Presidência da Autarquia",
      "titular": "Coordenador(a) Financeiro(a)",
      "competencias": "Gestão de concessões, folha de benefícios e controle contábil-financeiro da autarquia.",
      "norma": "Regimento Interno da Autarquia",
      "contato": "Sede da Autarquia • 08h às 14h",
      "ano": "2026",
      "_ent": "Autarquia"
    },
    {
      "unidade": "Gestão do Fundo Municipal (Saúde / Educação / Assist.)",
      "nivel": "Governança",
      "superior": "Fundos Municipais",
      "titular": "Gestor(a) do Fundo Municipal",
      "competencias": "Ordenação de despesas vinculadas, execução de repasses federais/estaduais e prestação de contas aos Conselhos.",
      "norma": "Lei Municipal do Fundo",
      "contato": "Sede da Secretaria Gestora • 08h às 14h",
      "ano": "2026",
      "_ent": "Fundos Municipais"
    },
    {
      "unidade": "Gabinete da Secretaria Municipal",
      "nivel": "Governança",
      "superior": "Secretarias Municipais",
      "titular": "Secretário(a) Municipal",
      "competencias": "Execução setorial de políticas públicas, gestão de contratos, estoque e equipe técnica da pasta.",
      "norma": "LC Mun. nº 018/2025",
      "contato": "Sede da Secretaria • 08h às 14h",
      "ano": "2026",
      "_ent": "Secretarias"
    }
  ],
  "legislacao": [
    {
      "numero_ato": "LC Mun. nº 018/2025",
      "especie": "Lei Complementar",
      "ementa": "Dispõe sobre a Estrutura Organizacional da Administração Pública Municipal e competências das Secretarias.",
      "data_pub": "15/01/2025",
      "situacao": "Vigente",
      "texto_resumo": "Define o organograma oficial, competências de cada secretaria e cargos de governança municipal.",
      "ano": "2026"
    },
    {
      "numero_ato": "Decreto nº 042/2026",
      "especie": "Decreto",
      "ementa": "Regulamenta a Lei de Acesso à Informação (LAI), o e-SIC, a Ouvidoria e a LGPD no âmbito municipal.",
      "data_pub": "10/02/2026",
      "situacao": "Vigente",
      "texto_resumo": "Estabelece prazos de resposta de 20 dias (prorrogáveis por mais 10), transparência ativa e proteção de dados pessoais.",
      "ano": "2026"
    },
    {
      "numero_ato": "Portaria nº 044/2026",
      "especie": "Portaria",
      "ementa": "Designa o Encarregado pelo Tratamento de Dados Pessoais (DPO) e a comissão de transparência.",
      "data_pub": "12/02/2026",
      "situacao": "Vigente",
      "texto_resumo": "Nomeia a Controladoria Geral como responsável pelo canal de privacidade e atendimento ao cidadão.",
      "ano": "2026"
    }
  ],
  "faq": [
    {
      "esfera_faq": "Todos",
      "categoria_faq": "Portal e Contato",
      "pergunta": "Preciso fazer cadastro ou pagar para consultar o Portal da Transparência?",
      "resposta": "Não. O acesso é 100% gratuito, aberto a qualquer pessoa e não exige senha nem cadastro. Você pode consultar os dados 24 horas por dia pelo celular ou computador e baixar planilhas em CSV ou JSON.",
      "ano": "2026"
    },
    {
      "esfera_faq": "Todos",
      "categoria_faq": "Ouvidoria e e-SIC",
      "pergunta": "Quem pode fazer um pedido de informação (e-SIC) e qual o prazo de resposta?",
      "resposta": "Qualquer cidadão ou empresa pode pedir informações públicas pelo botão 'e-SIC / LAI' sem precisar explicar o motivo. O órgão tem até 20 dias corridos para responder (prorrogáveis por mais 10 dias com justificativa).",
      "ano": "2026"
    },
    {
      "esfera_faq": "Todos",
      "categoria_faq": "Ouvidoria e e-SIC",
      "pergunta": "Como falar com a Ouvidoria ou fazer uma denúncia sem me identificar?",
      "resposta": "Toque no botão 'Ouvidoria' na tela inicial do aplicativo. Você pode enviar elogios, sugestões, reclamações ou denúncias — marcando a opção 'Registrar de forma anônima' para proteger sua identidade.",
      "ano": "2026"
    },
    {
      "esfera_faq": "Todos",
      "categoria_faq": "Portal e Contato",
      "pergunta": "Como entrar em contato ou tirar dúvidas pessoalmente?",
      "resposta": "Você pode comparecer ao atendimento presencial do SIC/Ouvidoria na sede do órgão (segunda a sexta, das 08h às 14h), enviar e-mail para ouvidoria@{slug}.am.gov.br ou falar com o responsável pela LGPD em dpo@{slug}.am.gov.br.",
      "ano": "2026"
    },
    {
      "esfera_faq": "Todos",
      "categoria_faq": "Portal e Contato",
      "pergunta": "O que significam Empenho, Liquidação e Pagamento nos gastos públicos?",
      "resposta": "Funciona como uma compra em casa: Empenho é reservar o dinheiro antes de comprar; Liquidação é conferir se o produto chegou ou o serviço foi feito; Pagamento é quando o dinheiro sai da conta para a empresa.",
      "ano": "2026"
    },
    {
      "esfera_faq": "Poder Executivo",
      "categoria_faq": "Sobre o Poder Executivo",
      "pergunta": "Como acompanho obras, reformas e o estoque de remédios nos postos de saúde?",
      "resposta": "Abra 'Obras Públicas' para ver o valor, o percentual pronto e o prazo de cada obra, ou abra 'Almoxarifado & Medicamentos' para conferir os remédios disponíveis nas farmácias e UBS.",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "esfera_faq": "Poder Executivo",
      "categoria_faq": "Sobre o Poder Executivo",
      "pergunta": "Como sei se a Prefeitura está investindo o mínimo exigido em Educação e Saúde?",
      "resposta": "Em 'Planejamento e Contas', você consulta os relatórios oficiais (RREO e RGF) que mostram o percentual aplicado em Educação (mínimo 25%), Saúde (mínimo 15%) e FUNDEB (70%).",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "esfera_faq": "Poder Executivo",
      "categoria_faq": "Sobre o Poder Executivo",
      "pergunta": "Como descubro qual empresa ganhou uma compra da Prefeitura e quanto ela recebeu?",
      "resposta": "Abra 'Licitações' ou 'Contratos' e toque no botão 'Rastrear'. O sistema mostra toda a linha do tempo: da escolha da empresa até o contrato, o pedido de entrega e o pagamento.",
      "ano": "2026",
      "_ent": "Poder Executivo"
    },
    {
      "esfera_faq": "Poder Legislativo",
      "categoria_faq": "Sobre o Poder Legislativo",
      "pergunta": "Como acompanho os projetos de lei, as sessões e como cada vereador votou?",
      "resposta": "Abra 'Atividade Legislativa (Câmara)'. Lá você encontra a pauta das sessões, os projetos de lei, a lista de presença dos vereadores, o resultado das votações e as atas em PDF.",
      "ano": "2026",
      "_ent": "Poder Legislativo"
    },
    {
      "esfera_faq": "Poder Legislativo",
      "categoria_faq": "Sobre o Poder Legislativo",
      "pergunta": "Onde consulto os gastos, diárias e salários da Câmara Municipal?",
      "resposta": "Em 'Despesas e Empenhos' você acompanha todos os gastos da Câmara, e em 'RH e Folha de Pagamento' e 'Diárias' consulta os salários e as viagens a serviço.",
      "ano": "2026",
      "_ent": "Poder Legislativo"
    },
    {
      "esfera_faq": "Autarquia",
      "categoria_faq": "Sobre a Autarquia",
      "pergunta": "O que faz a Autarquia e como acompanho suas contas e contratos?",
      "resposta": "A Autarquia presta serviços especializados (como previdência própria ou saneamento) com orçamento próprio. Você pode consultar receitas, empenhos, contratos, patrimônio e folha de pagamento diretamente no app.",
      "ano": "2026",
      "_ent": "Autarquia"
    },
    {
      "esfera_faq": "Fundos Municipais",
      "categoria_faq": "Sobre os Fundos Municipais",
      "pergunta": "De onde vem o dinheiro dos Fundos (Saúde, Educação) e quem fiscaliza?",
      "resposta": "Os recursos vêm de impostos municipais e repasses do SUS, FUNDEB e convênios. Além da população pelo aplicativo, os Conselhos Municipais (com atas publicadas em 'Conselhos & Creches') fiscalizam cada aplicação.",
      "ano": "2026",
      "_ent": "Fundos Municipais"
    },
    {
      "esfera_faq": "Secretarias",
      "categoria_faq": "Sobre as Secretarias",
      "pergunta": "Como vejo os bens, veículos, obras e materiais usados por uma Secretaria?",
      "resposta": "Use os filtros por Secretaria dentro dos módulos de 'Patrimônio', 'Frotas', 'Almoxarifado & Medicamentos' e 'Obras Públicas' para ver exatamente o que pertence à pasta.",
      "ano": "2026",
      "_ent": "Secretarias"
    }
  ],
  "redes_sociais": [
    {
      "rede": "Instagram",
      "perfil": "@{slug}.am.oficial",
      "url": "https://www.instagram.com/",
      "situacao": "Ativo",
      "finalidade": "Notícias, campanhas de saúde/educação e prestação de contas",
      "ano": "2026"
    },
    {
      "rede": "Facebook",
      "perfil": "fb.com/{slug}.am.oficial",
      "url": "https://www.facebook.com/",
      "situacao": "Ativo",
      "finalidade": "Transmissões ao vivo de audiências públicas e avisos",
      "ano": "2026"
    },
    {
      "rede": "WhatsApp",
      "perfil": "Canal Oficial (92) 99999-0000",
      "url": "https://www.whatsapp.com/",
      "situacao": "Ativo",
      "finalidade": "Atendimento rápido ao cidadão e envio de alertas",
      "ano": "2026"
    },
    {
      "rede": "X (Twitter)",
      "perfil": "@{slug}_am",
      "url": "https://x.com/",
      "situacao": "Ativo",
      "finalidade": "Comunicados urgentes e notas oficiais",
      "ano": "2026"
    },
    {
      "rede": "TikTok",
      "perfil": "@{slug}.am",
      "url": "https://www.tiktok.com/",
      "situacao": "Ativo",
      "finalidade": "Vídeos curtos em linguagem simples sobre serviços públicos",
      "ano": "2026"
    }
  ],
  "rodape": [
    {
      "orgao": "Controladoria-Geral / Prefeitura Municipal de Iranduba",
      "endereco": "Praça dos Três Poderes, nº 100, Centro, CEP 69415-000, Iranduba/AM — Sede Administrativa",
      "contatos": "(92) 3367-1020 / (92) 3367-1045 / (92) 99100-2026",
      "email": "transparencia@iranduba.am.gov.br",
      "horario": "de Segunda à Sexta-feira das 08:00 às 14:00",
      "versao": "v1.0",
      "copyright": "© 2026 Prefeitura Municipal de Iranduba. Todos os direitos reservados.",
      "ano": "2026",
      "_mun": "Iranduba",
      "_ent": "Poder Executivo"
    }
  ],
  "rh": [
    {
      "servidor": "João Carlos Mendes",
      "cargo": "Professor Nível II",
      "lotacao": "SEMED",
      "vinculo": "Efetivo",
      "remuneracao": 5480,
      "liquido": 4610,
      "ano": "2026"
    },
    {
      "servidor": "Ana Paula Costa",
      "cargo": "Enfermeira ESF",
      "lotacao": "SEMSA",
      "vinculo": "Efetivo",
      "remuneracao": 6890,
      "liquido": 5740,
      "ano": "2026"
    }
  ],
  "diarias": [
    {
      "beneficiario": "Carlos Eduardo Lima",
      "cargo": "Controlador Interno",
      "destino": "Manaus - AM",
      "qtd_periodo": "3 diárias • 12 a 14/11/2026",
      "valor_total": 960,
      "motivo": "Capacitação no TCE-AM",
      "ano": "2026"
    }
  ],
  "planejamento": [
    {
      "documento": "RREO 5º Bimestre",
      "periodo": "Set-Out/2026",
      "indice_chave": "Educação 26,8% / Saúde 17,4% / FUNDEB 73,5%",
      "data_pub": "15/11/2026",
      "parecer_tce": "Homologado no SICONFI / TCE-AM",
      "ano": "2026"
    }
  ],
  "conselhos": [
    {
      "conselho_area": "Conselho do FUNDEB",
      "documento": "Ata Reunião Ordinária 09/2026",
      "composicao": "12 membros (Gov., Professores, Pais e Alunos)",
      "ultima_ata": "04/11/2026",
      "ano": "2026"
    },
    {
      "conselho_area": "Lista de Espera — Creches",
      "documento": "Relação Anonimizada (LGPD)",
      "composicao": "38 crianças cadastradas • Ordem cronológica",
      "ultima_ata": "12/11/2026",
      "ano": "2026"
    }
  ],
  "esic": [
    {
      "referencia": "Relatório Estatístico e-SIC 2026",
      "recebidos_resp": "42 recebidos • 40 respondidos • 0 indeferidos",
      "prazo_medio": "6 dias",
      "sic_presencial": "Sede da Entidade — Seg. a Sex., 08h às 14h",
      "rol_sigilo": "Nenhum documento classificado em sigilo",
      "ano": "2026"
    }
  ],
  "ouvidoria": [
    {
      "servico_canal": "Ouvidoria Geral (Eletrônica e Presencial)",
      "tipo": "Ouvidoria",
      "prazo": "Até 20 dias (denúncia anônima permitida)",
      "responsavel": "Ouvidor(a) Geral Municipal",
      "contato": "Sede da Entidade • ouvidoria@{slug}.am.gov.br • 08h às 14h",
      "ano": "2026"
    },
    {
      "servico_canal": "Carta de Serviços ao Usuário 2026",
      "tipo": "Carta de Serviços",
      "prazo": "Consulta imediata online",
      "responsavel": "Secretaria de Administração",
      "contato": "IPTU, Alvará, Matrícula Escolar e Agendamento UBS",
      "ano": "2026"
    }
  ],
  "lgpd": [
    {
      "item_lgpd": "Encarregado pelo Tratamento de Dados (DPO)",
      "dpo_resp": "Controladoria Geral do Município",
      "ato_norma": "Portaria nº 044/2026",
      "canal_titular": "dpo@{slug}.am.gov.br",
      "situacao": "Vigente",
      "ano": "2026"
    },
    {
      "item_lgpd": "Política de Privacidade e Anonimização",
      "dpo_resp": "Comitê Municipal de LGPD",
      "ato_norma": "Decreto nº 042/2026",
      "canal_titular": "CPF parcialmente oculto e proteção a dados sensíveis",
      "situacao": "Vigente",
      "ano": "2026"
    }
  ],
  "legislativo": [
    {
      "sessao_prop": "PL 022/2026 • 34ª Sessão",
      "assunto": "Ampliação de rotas do transporte escolar ribeirinho",
      "votacao": "Aprovado (Unanimidade)",
      "presenca": "100% • 12/11/2026",
      "ano": "2026"
    },
    {
      "sessao_prop": "PL 048/2025 • 40ª Sessão",
      "assunto": "Lei Orçamentária Anual (LOA 2026)",
      "votacao": "Aprovado (10x1)",
      "presenca": "100% • 10/12/2025",
      "ano": "2025"
    }
  ]
};

export const DEMO_PDFS: Record<string, Pdf[]> = {
  "licitacoes": [
    {
      "recordRef": "PE-014/2026",
      "slot": "ETP (Estudo Técnico Preliminar)",
      "label": "ETP Medicamentos 2026",
      "name": "ETP_PE_014_2026.pdf",
      "date": "10/02/2026"
    },
    {
      "recordRef": "PE-014/2026",
      "slot": "TR / Projeto Básico (Termo de Referência)",
      "label": "Termo de Referência Farmácia Básica",
      "name": "TR_PE_014_2026.pdf",
      "date": "12/02/2026"
    },
    {
      "recordRef": "PE-014/2026",
      "slot": "Edital na Íntegra",
      "label": "Edital Pregão 014/2026",
      "name": "Edital_PE_014_2026.pdf",
      "date": "18/02/2026"
    },
    {
      "recordRef": "PE-027/2026",
      "slot": "ETP (Estudo Técnico Preliminar)",
      "label": "ETP Aquisição Ambulância Sprinter",
      "name": "ETP_PE_027_2026.pdf",
      "date": "02/04/2026"
    },
    {
      "recordRef": "PE-027/2026",
      "slot": "Edital na Íntegra",
      "label": "Edital PE 027/2026 + Minuta",
      "name": "Edital_PE_027_2026.pdf",
      "date": "10/04/2026"
    }
  ],
  "contratos": [
    {
      "recordRef": "CT-045/2026",
      "slot": "Íntegra do Contrato Assinado",
      "label": "Contrato 045/2026 Assinado",
      "name": "Contrato_045_2026.pdf",
      "date": "01/03/2026"
    },
    {
      "recordRef": "CT-062/2026",
      "slot": "Íntegra do Contrato Assinado",
      "label": "Contrato 062/2026 Ambulância",
      "name": "Contrato_062_2026.pdf",
      "date": "10/05/2026"
    },
    {
      "recordRef": "CT-062/2026",
      "slot": "Portaria de Designação do Fiscal",
      "label": "Portaria Fiscal José Augusto",
      "name": "Portaria_Fiscal_CT062.pdf",
      "date": "10/05/2026"
    }
  ],
  "solicitacoes": [
    {
      "recordRef": "SF-104/2026",
      "slot": "Ordem de Fornecimento (SF/OS)",
      "label": "Solicitação de Fornecimento 104/2026",
      "name": "SF_104_2026.pdf",
      "date": "15/05/2026"
    }
  ],
  "despesas": [
    {
      "recordRef": "2026NE00315",
      "slot": "Nota de Empenho (NE)",
      "label": "Nota de Empenho 2026NE00315",
      "name": "NE_2026_00315.pdf",
      "date": "16/05/2026"
    },
    {
      "recordRef": "2026NE00142",
      "slot": "Nota de Empenho (NE)",
      "label": "Nota de Empenho 2026NE00142",
      "name": "NE_2026_00142.pdf",
      "date": "05/03/2026"
    }
  ],
  "patrimonio": [
    {
      "recordRef": "PAT-2026-00182",
      "slot": "Termo de Tombamento",
      "label": "Termo de Tombamento PAT-2026-00182",
      "name": "Termo_Tombamento_Ambulancia_2026.pdf",
      "date": "18/11/2026"
    }
  ],
  "organograma": [
    {
      "recordRef": "Gabinete do Prefeito e Vice-Prefeito",
      "slot": "Norma da Estrutura Organizacional Vigente",
      "label": "Lei da Estrutura Organizacional (LC 018/2025)",
      "name": "LC_018_2025_Organograma.pdf",
      "date": "15/01/2026"
    }
  ],
  "legislacao": [
    {
      "recordRef": "LC Mun. nº 018/2025",
      "slot": "Texto Integral do Ato Normativo (PDF)",
      "label": "LC 018/2025 — Estrutura Organizacional",
      "name": "LC_018_2025_Integral.pdf",
      "date": "15/01/2025"
    },
    {
      "recordRef": "Decreto nº 042/2026",
      "slot": "Texto Integral do Ato Normativo (PDF)",
      "label": "Decreto 042/2026 — Regulamento LAI e LGPD",
      "name": "Decreto_042_2026_LAI.pdf",
      "date": "10/02/2026"
    }
  ],
  "planejamento": [
    {
      "recordRef": "RREO 5º Bimestre",
      "slot": "PPA / LDO / LOA (Leis Orçamentárias)",
      "label": "LOA 2026 Pesquisável",
      "name": "LOA_2026.pdf",
      "date": "05/01/2026"
    }
  ],
  "esic": [
    {
      "recordRef": "Relatório Estatístico e-SIC 2026",
      "slot": "Relatório Estatístico Anual do e-SIC (PDF)",
      "label": "Relatório Estatístico LAI 2026",
      "name": "Relatorio_eSIC_2026.pdf",
      "date": "18/11/2026"
    }
  ],
  "ouvidoria": [
    {
      "recordRef": "Carta de Serviços ao Usuário 2026",
      "slot": "Carta de Serviços ao Usuário Atualizada (PDF)",
      "label": "Carta de Serviços ao Usuário 2026",
      "name": "Carta_Servicos_2026.pdf",
      "date": "10/02/2026"
    }
  ],
  "lgpd": [
    {
      "recordRef": "Encarregado pelo Tratamento de Dados (DPO)",
      "slot": "Portaria de Nomeação do Encarregado — DPO (PDF)",
      "label": "Portaria 044/2026 — Nomeação DPO",
      "name": "Portaria_DPO_044_2026.pdf",
      "date": "12/02/2026"
    }
  ],
  "legislativo": [
    {
      "recordRef": "PL 022/2026 • 34ª Sessão",
      "slot": "Pauta e Ata da Sessão Plenária",
      "label": "Ata 34ª Sessão Ordinária",
      "name": "Ata_34_Sessao_2026.pdf",
      "date": "12/11/2026"
    }
  ]
};
