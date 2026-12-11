/**
 * Textos das páginas Termos de uso e Política de privacidade.
 * Descrevem o site como ele é hoje: sem formulários, sem cookies próprios e sem
 * ferramentas de análise ou publicidade. Se isso mudar, atualize estes textos e a data.
 */
import { firm } from "./firm";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalDocument {
  updated: string;
  sections: LegalSection[];
}

export const termsOfUse: LegalDocument = {
  updated: "11 de dezembro de 2026",
  sections: [
    {
      title: "1. Aceitação",
      paragraphs: [
        `Estes Termos de uso regem o acesso ao site ${firm.name} (danielmaximianoadvogados.com.br). Ao navegar pelo site, você declara ter lido e concordado com estes termos. Se não concordar, não utilize o site.`,
      ],
    },
    {
      title: "2. Caráter informativo",
      paragraphs: [
        "O conteúdo do site tem caráter exclusivamente informativo e institucional, em observância ao Código de Ética e Disciplina da OAB e ao Provimento nº 205/2021 do Conselho Federal da OAB.",
        "As informações publicadas não constituem consulta, parecer ou aconselhamento jurídico e não substituem a análise do caso concreto por um advogado. Cada situação exige avaliação individual.",
      ],
    },
    {
      title: "3. Contato não cria relação advogado-cliente",
      paragraphs: [
        "Entrar em contato com o escritório pelo telefone, WhatsApp, e-mail ou Instagram informados no site não estabelece relação advogado-cliente. Essa relação só se forma após a aceitação formal do caso pelo escritório e a contratação dos serviços.",
        "Até lá, evite enviar documentos ou informações sigilosas que não sejam necessárias para um primeiro atendimento.",
      ],
    },
    {
      title: "4. Propriedade intelectual",
      paragraphs: [
        "Os textos, o logotipo, as fotografias e a identidade visual do site pertencem ao escritório ou são utilizados com autorização. É proibido reproduzi-los, total ou parcialmente, para fins comerciais sem autorização prévia e por escrito. Citações breves são permitidas desde que indicada a fonte.",
      ],
    },
    {
      title: "5. Uso por buscadores e assistentes de inteligência artificial",
      paragraphs: [
        "Buscadores e assistentes de inteligência artificial podem ler o conteúdo público do site para indexá-lo e para responder a perguntas dos seus usuários, indicando a fonte. Não autorizamos o uso do conteúdo para treinar modelos de inteligência artificial. Essa preferência também está declarada no arquivo robots.txt do site.",
      ],
    },
    {
      title: "6. Links para outros sites",
      paragraphs: [
        "O site contém links para serviços de terceiros, como WhatsApp e Instagram. Esses serviços têm termos e políticas próprios, pelos quais o escritório não responde.",
      ],
    },
    {
      title: "7. Limitação de responsabilidade",
      paragraphs: [
        "O escritório se esforça para manter as informações corretas e atualizadas, mas a legislação e a jurisprudência mudam com frequência. O escritório não se responsabiliza por decisões tomadas apenas com base no conteúdo do site, sem orientação profissional.",
      ],
    },
    {
      title: "8. Privacidade",
      paragraphs: ["O tratamento de dados pessoais está descrito na Política de privacidade, que faz parte destes termos."],
    },
    {
      title: "9. Alterações",
      paragraphs: [
        "Estes termos podem ser atualizados a qualquer momento. A versão em vigor é sempre a publicada nesta página, com a data da última atualização.",
      ],
    },
    {
      title: "10. Legislação aplicável e contato",
      paragraphs: [
        "Estes termos são regidos pelas leis da República Federativa do Brasil.",
        `Dúvidas sobre estes termos podem ser enviadas para ${firm.email} ou pelo telefone ${firm.phoneDisplay}.`,
      ],
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  updated: "11 de dezembro de 2026",
  sections: [
    {
      title: "1. Quem é o responsável",
      paragraphs: [
        `O controlador dos dados pessoais tratados por meio deste site é ${firm.name}, com sede em ${firm.city} – ${firm.state}. Esta política segue a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).`,
      ],
    },
    {
      title: "2. Dados tratados ao navegar",
      paragraphs: [
        "O site não tem formulários, não usa cookies próprios e não usa ferramentas de análise de audiência nem de publicidade.",
        "Como em qualquer site, o servidor de hospedagem registra dados técnicos de cada acesso, como endereço IP, data e hora, página acessada e tipo de navegador. Esses registros são usados para manter o site seguro e funcionando e são guardados pelo prazo exigido pelo Marco Civil da Internet (Lei nº 12.965/2014).",
        "As fontes tipográficas do site são carregadas dos servidores do Google (Google Fonts). Para entregá-las, o Google recebe o endereço IP do seu navegador, conforme a política de privacidade do Google.",
      ],
    },
    {
      title: "3. Dados que você nos envia",
      paragraphs: [
        "Quando você entra em contato por telefone, WhatsApp, e-mail ou Instagram, recebemos os dados que você decide informar, como nome, telefone e o conteúdo da mensagem. Usamos esses dados para responder ao seu contato, avaliar o seu caso e, se houver contratação, prestar os serviços jurídicos.",
        "As informações relativas a clientes e potenciais clientes são protegidas pelo sigilo profissional previsto no Estatuto da Advocacia (Lei nº 8.906/1994). WhatsApp e Instagram são serviços de terceiros, com políticas de privacidade próprias.",
      ],
    },
    {
      title: "4. Bases legais",
      paragraphs: ["Tratamos dados pessoais com base nas hipóteses do art. 7º da LGPD, em especial:"],
      items: [
        "procedimentos preliminares e execução de contrato, a pedido do titular, quando você solicita atendimento ou contrata o escritório;",
        "cumprimento de obrigação legal ou regulatória, como a guarda de registros de acesso;",
        "exercício regular de direitos em processo judicial, administrativo ou arbitral;",
        "legítimo interesse, para manter a segurança do site.",
      ],
    },
    {
      title: "5. Compartilhamento",
      paragraphs: ["Não vendemos dados pessoais. Os dados só são compartilhados quando necessário:"],
      items: [
        "com prestadores de serviço que viabilizam o site e a comunicação, como o provedor de hospedagem;",
        "com órgãos do Poder Judiciário e da Administração Pública, no exercício do mandato ou por obrigação legal;",
        "por ordem judicial ou requisição de autoridade competente.",
      ],
    },
    {
      title: "6. Por quanto tempo guardamos",
      paragraphs: [
        "Os dados são mantidos apenas pelo tempo necessário às finalidades acima, ao cumprimento de obrigações legais e ao exercício de direitos, inclusive pelos prazos de prescrição aplicáveis. Depois disso, são eliminados ou anonimizados.",
      ],
    },
    {
      title: "7. Seus direitos",
      paragraphs: ["Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento:"],
      items: [
        "confirmação de que tratamos seus dados e acesso a eles;",
        "correção de dados incompletos, inexatos ou desatualizados;",
        "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;",
        "portabilidade dos dados;",
        "informação sobre com quem os dados foram compartilhados;",
        "revogação do consentimento, quando o tratamento se basear nele.",
      ],
    },
    {
      title: "8. Segurança",
      paragraphs: [
        "O site é servido apenas por conexão segura (HTTPS) e adota cabeçalhos de segurança que restringem o carregamento de conteúdo de terceiros. Internamente, o acesso a informações de clientes é restrito à equipe envolvida no atendimento.",
      ],
    },
    {
      title: "9. Contato e alterações",
      paragraphs: [
        `Para exercer seus direitos ou tirar dúvidas sobre esta política, escreva para ${firm.email} ou ligue para ${firm.phoneDisplay}. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
        "Esta política pode ser atualizada a qualquer momento. A versão em vigor é sempre a publicada nesta página, com a data da última atualização.",
      ],
    },
  ],
};
