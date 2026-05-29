import {
  ABOUT_PATH,
  CONTACT_PATH,
  DISCLAIMER_PATH,
  PRIVACY_PATH,
  TERMS_PATH,
  WAITLIST_PATH,
} from "@/lib/paths";

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  callout?: {
    type: "info" | "warning";
    text: string;
  };
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
  action: string;
  note?: string;
};

export type PageContent = {
  eyebrow: string;
  title: string;
  lead: string;
  kind?: "default" | "legal" | "contact";
  updatedAt?: string;
  sections: ContentSection[];
  contactChannels?: ContactChannel[];
  footerNote?: string;
  cta?: {
    title: string;
    text: string;
    href: string;
    buttonLabel: string;
  };
  relatedLinks?: { href: string; label: string }[];
};

export const aboutPage: PageContent = {
  eyebrow: "Institucional",
  title: "Sobre o AnúncioIA",
  lead:
    "Marca brasileira de produto digital para vendedores de marketplace — copy prática com IA, sem guru e sem promessa vazia de renda.",
  sections: [
    {
      heading: "Nossa missão",
      paragraphs: [
        "O AnúncioIA existe para reduzir o tempo que sellers brasileiros perdem escrevendo título, bullets e descrição — e para substituir o atalho perigoso de copiar concorrente por um método de copy original, revisável e alinhado às regras dos marketplaces.",
        "Acreditamos que quem vende de verdade merece ferramentas diretas: prompts que funcionam, guia em PDF e exemplos reais — não curso de 40 horas nem consultoria cara.",
      ],
    },
    {
      heading: "O que entregamos",
      paragraphs: [
        "O pack é um infoproduto digital vendido na Hotmart (lançamento em fase de lista de espera). Tudo fica na área de membros após a compra:",
      ],
      list: [
        "PDF guia — estrutura completa de anúncio para Mercado Livre, Shopee e catálogo social",
        "50 prompts por categoria + genéricos — eletrônicos, moda, casa, beleza, pet e mais",
        "5 exemplos antes/depois — do rascunho fraco ao texto publicável",
        "Planilha template — controle de SKUs e status de publicação",
        "Bônus checklist de fotos — material educativo para sustentar o título na vitrine",
      ],
    },
    {
      heading: "Como funciona na prática",
      paragraphs: [
        "Você escolhe o prompt na planilha, cola no ChatGPT, Claude ou IA que já usa, informa nome, preço e diferencial do produto, revisa o resultado e publica. O método não exige programação nem ferramenta paga — plano gratuito das IAs já resolve.",
        "Tempo médio por anúncio completo: cerca de 10 minutos, incluindo revisão. Quem tem catálogo grande repete o fluxo SKU a SKU sem recomeçar do zero.",
      ],
    },
    {
      heading: "Para quem é",
      paragraphs: [
        "MEIs, autônomos e pequenos sellers sem equipe de redação. Se você trava na página em branco ou copia o vizinho por falta de tempo, o pack foi desenhado para o seu dia a dia.",
      ],
      list: [
        "Vendedores Mercado Livre, Shopee e Instagram Shop no Brasil",
        "Lojas com dezenas de SKUs que precisam escalar copy sem contratar redator",
        "Quem quer estrutura profissional, não plágio de anúncio alheio",
      ],
    },
    {
      heading: "O que não somos",
      paragraphs: [
        "Não somos agência de anúncios, consultoria individual nem curso com promessa de faturamento. O AnúncioIA é material educativo digital: você aplica no seu negócio, revisa antes de publicar e assume a responsabilidade pelos anúncios da sua loja.",
        "Resultados de vendas dependem de preço, fotos, reputação, estoque e concorrência — fatores que nenhum pack de prompts controla sozinho.",
      ],
      callout: {
        type: "info",
        text: "Marca anônima por escolha: o foco é o método e o resultado do seller, não a personalidade de um fundador.",
      },
    },
    {
      heading: "Compromissos da marca",
      paragraphs: [
        "Tom direto em português BR. Sem hype de “ficar rico”. Sem garantia de posição em busca ou volume de vendas. Com transparência sobre o que a IA faz (rascunho) e o que você faz (revisão e publicação).",
      ],
      list: [
        "Preço de lançamento previsto: R$ 47, pagamento único na Hotmart",
        "Garantia de 7 dias conforme regras da plataforma após a compra",
        "Programa de afiliados com 50% de comissão após o lançamento oficial",
      ],
    },
  ],
  cta: {
    title: "Quer ser avisado no lançamento?",
    text: "Entre na lista de espera e receba o link de compra com preço de lançamento antes do público geral.",
    href: WAITLIST_PATH,
    buttonLabel: "Garantir meu aviso de lançamento",
  },
  relatedLinks: [
    { href: CONTACT_PATH, label: "Contato" },
    { href: TERMS_PATH, label: "Termos de uso" },
    { href: PRIVACY_PATH, label: "Privacidade" },
  ],
};

export const contactPage: PageContent = {
  eyebrow: "Contato",
  title: "Fale conosco",
  lead:
    "Canal oficial para dúvidas sobre o pack, lista de espera, suporte pós-compra e parcerias de afiliado. Respondemos em dias úteis.",
  kind: "contact",
  contactChannels: [
    {
      label: "E-mail geral",
      value: "contato@anuncioia.com.br",
      href: "mailto:contato@anuncioia.com.br",
      action: "Enviar e-mail",
      note: "Suporte, dúvidas sobre o produto, privacidade (LGPD) e assuntos comerciais.",
    },
    {
      label: "Lista de espera",
      value: "Aviso de lançamento + preço R$ 47",
      href: WAITLIST_PATH,
      action: "Entrar na lista",
      note: "Formulário na home ou página dedicada. Um clique abre seu e-mail com assunto pronto.",
    },
  ],
  sections: [
    {
      heading: "Prazo de resposta",
      paragraphs: [
        "Nosso objetivo é responder em até 2 dias úteis. Mensagens enviadas em finais de semana ou feriados entram na fila do próximo dia útil.",
        "Não operamos WhatsApp, telefone ou chat ao vivo nesta fase — apenas e-mail, para manter registro claro e atendimento enxuto.",
      ],
    },
    {
      heading: "O que incluir no e-mail",
      paragraphs: [
        "Assunto objetivo e corpo com contexto suficiente. Isso acelera a resposta e evita idas e vindas.",
      ],
      list: [
        "Lista de espera: confirme o e-mail que deseja cadastrar",
        "Suporte pós-compra: informe e-mail usado na Hotmart e descreva o problema (download, acesso, conteúdo)",
        "Privacidade (LGPD): indique se deseja acesso, correção ou exclusão de dados",
        "Afiliados: mencione que deseja informações sobre o programa de 50% após o lançamento",
      ],
    },
    {
      heading: "Suporte pós-compra (Hotmart)",
      paragraphs: [
        "Após a compra, o acesso ao pack é pela área de membros Hotmart. Problemas de pagamento, reembolso dentro da garantia de 7 dias ou dados de cobrança devem ser tratados também pelo suporte da Hotmart, conforme as regras da plataforma.",
        "Para dúvidas sobre como usar prompts, planilha ou PDF guia, escreva para contato@anuncioia.com.br com o assunto “Suporte AnúncioIA”.",
      ],
    },
    {
      heading: "Programa de afiliados",
      paragraphs: [
        "Após o lançamento oficial, o produto estará disponível para afiliação na Hotmart com comissão prevista de 50% para afiliados aprovados.",
        "Material de divulgação (argumentos, copy e orientações) será disponibilizado na pasta do produtor. Interessados podem enviar e-mail antecipado com assunto “Afiliado AnúncioIA”.",
      ],
      callout: {
        type: "info",
        text: "Não garantimos aprovação automática como afiliado — a Hotmart aplica seus próprios critérios de cadastro.",
      },
    },
    {
      heading: "Antes de escrever",
      paragraphs: [
        "Muitas dúvidas já estão respondidas na landing principal e no FAQ. Vale conferir seções “Por que funciona”, “Processo”, “O pack” e “Perguntas que travam a compra” antes de enviar mensagem.",
      ],
    },
  ],
  relatedLinks: [
    { href: ABOUT_PATH, label: "Sobre" },
    { href: WAITLIST_PATH, label: "Lista de espera" },
    { href: PRIVACY_PATH, label: "Privacidade" },
  ],
};

export const privacyPage: PageContent = {
  eyebrow: "Legal",
  title: "Política de privacidade",
  lead:
    "Esta política descreve como o AnúncioIA trata dados pessoais no site de divulgação e na relação com compradores do pack digital, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).",
  kind: "legal",
  updatedAt: "29 de maio de 2026",
  sections: [
    {
      heading: "Quem é o controlador",
      paragraphs: [
        "O controlador dos dados tratados neste site e relacionados ao produto AnúncioIA é a marca AnúncioIA, produto digital destinado a vendedores brasileiros de marketplace.",
        "Canal de privacidade e exercício de direitos: contato@anuncioia.com.br (assunto “Privacidade LGPD”).",
      ],
    },
    {
      heading: "Escopo desta política",
      paragraphs: [
        "Aplica-se ao site anuncioia.vercel.app (ou domínio oficial substituto), formulários de lista de espera, comunicações por e-mail e, quando aplicável, interação com a plataforma Hotmart na compra do pack.",
        "Esta política não substitui a política de privacidade da Hotmart, da Vercel ou de ferramentas de IA que você utilizar por conta própria.",
      ],
    },
    {
      heading: "Dados que podemos tratar",
      paragraphs: [
        "Dependendo da sua interação conosco, podemos tratar as categorias abaixo:",
      ],
      list: [
        "Identificação e contato: nome (se informado), endereço de e-mail",
        "Dados de navegação: endereço IP, tipo de navegador, páginas visitadas, data/hora de acesso (via logs ou analytics agregado)",
        "Dados de compra: tratados pela Hotmart (nome, e-mail, CPF quando exigido, dados de pagamento) — recebemos apenas informações necessárias para entrega e suporte",
        "Comunicações: conteúdo de e-mails que você nos envia voluntariamente",
      ],
    },
    {
      heading: "Como coletamos",
      paragraphs: [
        "Lista de espera (fase atual): o formulário abre seu cliente de e-mail (mailto) com assunto pré-preenchido. Nesta fase do site estático, não mantemos banco de dados próprio de e-mails no servidor — o cadastro ocorre quando você envia a mensagem para nossa caixa de entrada.",
        "Compra na Hotmart: ao concluir o checkout, a Hotmart processa pagamento e cadastro conforme sua política. O acesso ao pack é liberado na área de membros da plataforma.",
        "Analytics: podemos utilizar ferramentas como Vercel Analytics ou similares, com dados agregados e sem identificação direta para fins estatísticos de uso do site.",
      ],
    },
    {
      heading: "Finalidades e bases legais",
      paragraphs: [
        "Tratamos dados pessoais para as finalidades abaixo, com fundamento nas bases legais indicadas:",
      ],
      list: [
        "Enviar aviso de lançamento e comunicações sobre o produto — consentimento ou legítimo interesse, conforme o caso",
        "Prestar suporte e responder solicitações — execução de contrato ou procedimentos preliminares / legítimo interesse",
        "Cumprir obrigações legais e regulatórias — obrigação legal",
        "Melhorar segurança e desempenho do site — legítimo interesse",
        "Processar compra e entrega do produto digital — execução de contrato (via Hotmart)",
      ],
    },
    {
      heading: "Compartilhamento com terceiros",
      paragraphs: [
        "Podemos compartilhar dados limitados com prestadores que nos auxiliam na operação, sempre na medida necessária:",
      ],
      list: [
        "Hotmart — processamento de pagamento, área de membros e entrega do infoproduto",
        "Vercel (ou hospedagem equivalente) — infraestrutura do site e logs técnicos",
        "Provedor de e-mail — recebimento e envio de mensagens de suporte",
      ],
      callout: {
        type: "warning",
        text: "Não vendemos, alugamos nem comercializamos sua lista de e-mails para terceiros para marketing alheio.",
      },
    },
    {
      heading: "Retenção",
      paragraphs: [
        "Mantemos dados pelo tempo necessário para cumprir as finalidades descritas, obrigações legais e prazos de prescrição aplicáveis.",
        "E-mails de lista de espera e suporte são mantidos enquanto houver relação comercial ou interesse legítimo documentado, ou até solicitação de exclusão, salvo obrigação legal de retenção.",
      ],
    },
    {
      heading: "Cookies e tecnologias similares",
      paragraphs: [
        "O site pode utilizar cookies estritamente necessários ao funcionamento, preferências (ex.: tema claro/escuro armazenado localmente no navegador) e cookies de medição agregada.",
        "Você pode gerenciar ou bloquear cookies nas configurações do navegador. O bloqueio pode afetar algumas funcionalidades.",
      ],
    },
    {
      heading: "Seus direitos (titular de dados)",
      paragraphs: [
        "Nos termos da LGPD, você pode solicitar: confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento, revogação de consentimento e revisão de decisões automatizadas, quando aplicável.",
        "Para exercer direitos, envie e-mail para contato@anuncioia.com.br com assunto “Privacidade LGPD”, informando qual direito deseja exercer e dados para identificação. Responderemos nos prazos legais.",
        "Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD) se entender que o tratamento viola a legislação.",
      ],
    },
    {
      heading: "Segurança",
      paragraphs: [
        "Adotamos medidas técnicas e organizacionais proporcionais ao porte da operação: HTTPS, controle de acesso a contas, boas práticas de hospedagem e minimização de dados coletados.",
        "Nenhum sistema é 100% seguro. Em caso de incidente relevante que possa afetar seus direitos, buscaremos cumprir deveres de comunicação previstos em lei.",
      ],
    },
    {
      heading: "Transferência internacional",
      paragraphs: [
        "Alguns prestadores (ex.: hospedagem ou analytics) podem processar dados em servidores fora do Brasil. Nesses casos, buscamos garantias contratuais e medidas compatíveis com a LGPD.",
      ],
    },
    {
      heading: "Crianças e adolescentes",
      paragraphs: [
        "O produto AnúncioIA é destinado a vendedores e empreendedores. Não coletamos intencionalmente dados de menores de 18 anos. Se identificarmos coleta inadvertida, tomaremos medidas para eliminar os dados.",
      ],
    },
    {
      heading: "Alterações desta política",
      paragraphs: [
        "Podemos atualizar esta política para refletir mudanças legais, técnicas ou operacionais. A data no topo indica a versão vigente. Alterações relevantes serão publicadas nesta página.",
      ],
    },
  ],
  footerNote:
    "Em caso de conflito entre esta política e termos específicos da Hotmart no momento da compra, prevalecem as regras da plataforma para dados de pagamento e checkout.",
  relatedLinks: [
    { href: TERMS_PATH, label: "Termos de uso" },
    { href: DISCLAIMER_PATH, label: "Aviso legal" },
    { href: CONTACT_PATH, label: "Contato" },
  ],
};

export const termsPage: PageContent = {
  eyebrow: "Legal",
  title: "Termos de uso",
  lead:
    "Estes termos regem o uso deste site, a aquisição do pack digital AnúncioIA e a licença de uso dos materiais incluídos. Ao acessar o site ou comprar o produto, você declara ter lido e concordado com estas condições.",
  kind: "legal",
  updatedAt: "29 de maio de 2026",
  sections: [
    {
      heading: "Definições",
      paragraphs: [
        "“AnúncioIA” ou “nós”: marca e produto digital descrito neste site. “Usuário” ou “você”: visitante do site ou comprador do pack. “Pack”: conjunto digital de PDF guia, prompts, exemplos, planilha e bônus descritos na página de vendas. “Plataforma”: Hotmart ou substituta oficial de checkout.",
      ],
    },
    {
      heading: "Aceitação",
      paragraphs: [
        "O uso deste site implica concordância com estes Termos e com a Política de Privacidade. Se não concordar, interrompa o uso.",
        "A compra do pack na Hotmart está sujeita também aos termos da plataforma de pagamento e entrega.",
      ],
    },
    {
      heading: "Uso do site",
      paragraphs: [
        "O site tem finalidade informativa e comercial sobre o pack. É vedado:",
      ],
      list: [
        "Copiar, raspar ou reproduzir conteúdo do site para revenda ou redistribuição sem autorização",
        "Tentar comprometer segurança, disponibilidade ou integridade do site",
        "Utilizar o site de forma que viole lei brasileira ou direitos de terceiros",
        "Fazer engenharia reversa ou extração automatizada em massa de conteúdo protegido",
      ],
    },
    {
      heading: "Produto digital e entrega",
      paragraphs: [
        "O pack é infoproduto 100% digital. Não há envio físico. Após confirmação de pagamento pela Hotmart, o acesso é disponibilizado na área de membros para download ou visualização dos arquivos (PDF, prompts em texto, planilha).",
        "Requisitos mínimos: dispositivo com navegador ou leitor de PDF, conta de e-mail válida e, para uso dos prompts, acesso a ferramenta de IA de sua escolha (ChatGPT, Claude ou similar).",
      ],
    },
    {
      heading: "Licença de uso do pack",
      paragraphs: [
        "Ao adquirir, você recebe licença pessoal, não exclusiva, intransferível e revogável para uso dos materiais na operação da sua própria loja ou negócio de revenda autorizada de produtos físicos/digitais que você comercializa.",
      ],
      list: [
        "Permitido: usar prompts e guia para criar anúncios dos seus produtos; adaptar textos gerados após revisão humana",
        "Proibido: revender, sublicenciar, redistribuir ou disponibilizar o pack (ou parte dele) a terceiros; publicar prompts integrais em repositório aberto; registrar o material como produto concorrente",
      ],
      callout: {
        type: "warning",
        text: "Violação da licença pode resultar em cancelamento de acesso sem reembolso e medidas cabíveis para proteção de direitos autorais.",
      },
    },
    {
      heading: "Propriedade intelectual",
      paragraphs: [
        "Marca AnúncioIA, textos do site, estrutura dos prompts, PDF guia, exemplos e demais materiais do pack são protegidos por direitos autorais e propriedade intelectual. Marcas de terceiros citadas (Mercado Livre, Shopee, Hotmart, etc.) pertencem aos respectivos titulares.",
      ],
    },
    {
      heading: "Preço, pagamento e garantia",
      paragraphs: [
        "O preço de lançamento previsto é R$ 47,00, pagamento único, salvo alteração divulgada antes da compra. Cobrança, parcelamento e impostos aplicáveis seguem regras da Hotmart no checkout.",
        "Garantia de 7 dias: conforme política da Hotmart, você pode solicitar reembolso dentro do prazo legal/plataforma se o produto não atender expectativa, observadas condições de uso da área de membros.",
      ],
    },
    {
      heading: "Uso dos prompts e responsabilidade do seller",
      paragraphs: [
        "Os prompts auxiliam na redação com IA. Você deve revisar todo conteúdo antes de publicar, garantir veracidade de informações (preço, garantia, especificações), cumprir políticas de cada marketplace e não plagiar anúncios de terceiros.",
        "O AnúncioIA não garante aprovação de anúncios, posição em busca, volume de vendas ou ausência de sanções por parte dos marketplaces.",
      ],
    },
    {
      heading: "Isenção e limitação de responsabilidade",
      paragraphs: [
        "O site e o pack são fornecidos “como estão”, na extensão permitida pela lei. Não garantimos operação ininterrupta do site ou compatibilidade futura com todas as versões de ferramentas de IA.",
        "Na medida permitida pela legislação brasileira, nossa responsabilidade total por danos diretos comprovadamente decorrentes do uso do pack limita-se ao valor pago pelo produto na compra que originou a reclamação.",
      ],
    },
    {
      heading: "Indenização",
      paragraphs: [
        "Você concorda em isentar o AnúncioIA de reclamações decorrentes de uso indevido dos materiais, publicação de anúncios falsos ou enganosos, violação de direitos de terceiros ou descumprimento de políticas de marketplace, quando causado por sua conduta.",
      ],
    },
    {
      heading: "Alterações do produto e destes termos",
      paragraphs: [
        "Podemos atualizar materiais do pack na área de membros (correções, prompts adicionais) e revisar estes Termos. A data de atualização consta no topo. Uso continuado após publicação de nova versão implica concordância com os termos revisados.",
      ],
    },
    {
      heading: "Lei aplicável e foro",
      paragraphs: [
        "Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca do domicílio do consumidor, quando aplicável o Código de Defesa do Consumidor, ou foro competente conforme legislação.",
      ],
    },
    {
      heading: "Contato",
      paragraphs: [
        "Dúvidas sobre estes Termos: contato@anuncioia.com.br (assunto “Termos de uso”).",
      ],
    },
  ],
  relatedLinks: [
    { href: PRIVACY_PATH, label: "Privacidade" },
    { href: DISCLAIMER_PATH, label: "Aviso legal" },
    { href: CONTACT_PATH, label: "Contato" },
  ],
};

export const disclaimerPage: PageContent = {
  eyebrow: "Legal",
  title: "Aviso legal",
  lead:
    "Informações importantes sobre a natureza do conteúdo, limitações de resultados, uso de inteligência artificial e relação com marcas de terceiros. Leia antes de comprar ou aplicar os prompts.",
  kind: "legal",
  updatedAt: "29 de maio de 2026",
  sections: [
    {
      heading: "Natureza educativa",
      paragraphs: [
        "Todo o conteúdo do AnúncioIA — site, PDF guia, prompts, exemplos e comunicações — tem caráter educativo e de apoio à produção de textos para anúncios em marketplaces.",
        "Não constitui assessoria jurídica, contábil, tributária, financeira ou consultoria individual de e-commerce. Para questões legais ou fiscais do seu negócio, consulte profissional habilitado.",
      ],
    },
    {
      heading: "Inteligência artificial",
      paragraphs: [
        "Os prompts orientam ferramentas de IA a gerar rascunhos de copy. Modelos de linguagem podem produzir imprecisões, informações desatualizadas ou texto genérico. A revisão humana é obrigatória antes de publicar.",
        "Você é responsável por verificar fatos técnicos, compatibilidade, garantias, conformidade com ANVISA/INMETRO quando aplicável, e por não incluir alegações proibidas pelos marketplaces.",
      ],
      callout: {
        type: "warning",
        text: "Nunca publique texto gerado por IA sem ler linha por linha. Erros no anúncio podem gerar devoluções, reclamações ou sanções na plataforma de venda.",
      },
    },
    {
      heading: "Resultados e expectativas",
      paragraphs: [
        "Depoimentos, exemplos antes/depois, números de tempo (“10 minutos”) e estatísticas de lista de espera no site são ilustrativos ou estimativas de operação típica. Resultados reais variam conforme:",
      ],
      list: [
        "Nicho, preço, margem e sazonalidade do produto",
        "Qualidade de fotos, vídeos e reputação da loja",
        "Concorrência, estoque e logística",
        "Políticas e algoritmos dos marketplaces, sujeitos a alteração sem aviso",
        "Esforço de revisão e consistência na aplicação do método",
      ],
    },
    {
      heading: "Sem garantia de renda ou performance",
      paragraphs: [
        "O AnúncioIA não promete faturamento mínimo, lucro, posição orgânica em busca, volume de cliques ou conversão específica. Infoproduto digital não substitui estratégia comercial, tráfego pago, precificação ou operação logística.",
      ],
    },
    {
      heading: "Conformidade com marketplaces",
      paragraphs: [
        "Mercado Livre, Shopee e demais plataformas possuem políticas próprias de anúncios, propriedade intelectual e conduta do vendedor. É sua obrigação conhecer e cumprir essas regras.",
        "Copy original não elimina automaticamente risco de restrição: produtos proibidos, imagens inadequadas ou alegações enganosas continuam vedados independentemente da ferramenta de redação utilizada.",
      ],
    },
    {
      heading: "Propriedade intelectual de terceiros",
      paragraphs: [
        "Não incentive nem autorize plágio de anúncios, fotos ou descrições de concorrentes. O método pressupõe informações legítimas sobre o seu produto.",
        "Marcas registradas citadas neste site (Mercado Livre, Shopee, Hotmart, ChatGPT, Claude, etc.) pertencem aos respectivos titulares. O AnúncioIA não possui vínculo oficial, patrocínio ou endosso dessas empresas, salvo menção factual ao canal de venda ou ferramenta.",
      ],
    },
    {
      heading: "Links externos",
      paragraphs: [
        "Links para Hotmart, ferramentas de IA ou sites de terceiros são conveniência. Não controlamos conteúdo, políticas ou disponibilidade de serviços externos. O acesso é por sua conta e risco.",
      ],
    },
    {
      heading: "Afiliados e divulgação",
      paragraphs: [
        "Após o lançamento, terceiros poderão divulgar o pack como afiliados Hotmart. Material de afiliados não produzido oficialmente pelo AnúncioIA pode conter interpretações individuais — prevalece sempre a descrição oficial do produto e estes avisos legais.",
      ],
    },
    {
      heading: "Contato",
      paragraphs: [
        "Esclarecimentos sobre este aviso: contato@anuncioia.com.br (assunto “Aviso legal”).",
      ],
    },
  ],
  relatedLinks: [
    { href: TERMS_PATH, label: "Termos de uso" },
    { href: PRIVACY_PATH, label: "Privacidade" },
    { href: ABOUT_PATH, label: "Sobre" },
  ],
};
