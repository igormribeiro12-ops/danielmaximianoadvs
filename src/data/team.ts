import type { TeamContent } from "../types";

/** Profissionais do escritório. Para incluir alguém, acrescente um item em `members` e a foto em assets/equipe. */
export const team: TeamContent = {
  "eyebrow": "Equipe",
  "title": "Profissionais",
  "founder": {
    "name": "Daniel Maximiano",
    "role": "Sócio-fundador",
    "photo": "/assets/equipe/daniel-maximiano.jpg?v=2",
    "photoAlt": "Dr. Daniel Maximiano, sócio-fundador, no escritório",
    "bio": "Daniel Maximiano é sócio-fundador do escritório Daniel Maximiano Advogados. Com uma atuação alicerçada na excelência técnica e na eficiência, dedica-se à busca incansável por resultados estratégicos e resolutivos. Aliando sua sólida experiência prática à sua vivência como professor de Direito, atua de forma proativa para oferecer soluções jurídicas seguras, atendendo com rigor, ética e transparência aos interesses de cada cliente.",
    "facts": [
      {
        "label": "Formação",
        "value": "Advogado formado pela Faculdade Gamaliel (FATEFIG)"
      },
      {
        "label": "Especializações",
        "value": "Especialista em Direito do Trabalho e Processo do Trabalho; pós-graduado em Docência no Ensino Superior; pós-graduando em Direito Empresarial"
      }
    ]
  },
  "members": [
    {
      "name": "Nill Amstrong",
      "role": "Advogado",
      "photo": "/assets/equipe/nill-amstrong.jpg",
      "photoAlt": "Nill Amstrong, advogado",
      "highlights": [
        "Advogado formado pela Faculdade Gamaliel (FATEFIG)",
        "Pós-graduado em Direito Penal e Processo Penal pela Fundação Getúlio Vargas (FGV)",
        "Especialista em Direito Criminal e Direito do Trânsito",
        "Diretor Jurídico do Conselho de Jovens Empresários de Parauapebas (Conjove)",
        "Membro da Comissão de Direito Criminal e Segurança Pública da OAB – Subseção Parauapebas"
      ]
    },
    {
      "name": "Laudice Albuquerque",
      "role": "Advogada",
      "photo": "/assets/equipe/laudice-albuquerque.jpg",
      "photoAlt": "Laudice Albuquerque, advogada",
      "highlights": [
        "Advogada formada pela Universidade Tiradentes",
        "Experiência em negociações, planejamento sucessório, contratos e contencioso civil"
      ]
    },
    {
      "name": "Thayleyd Mendes",
      "role": "Advogada",
      "photo": "/assets/equipe/thayleyd-mendes.jpg",
      "photoAlt": "Thayleyd Mendes, advogada",
      "highlights": [
        "Advogada formada pela Faculdade Gamaliel (FATEFIG)",
        "Pós-graduada em Direito e Processo do Trabalho pela PUC-RS",
        "MBA em Direito Digital"
      ]
    },
    {
      "name": "Natasha Silva",
      "role": "Analista Técnica de Regularização",
      "photo": "/assets/equipe/natasha-silva.jpg",
      "photoAlt": "Natasha Silva, analista técnica de regularização",
      "highlights": [
        "Bacharel em Direito",
        "Especialista em tramitação de documentos rurais e urbanos",
        "Atuação técnica em análise, organização e acompanhamento de processos documentais",
        "Experiência em procedimentos de regularização documental de imóveis urbanos e rurais"
      ]
    },
    {
      "name": "Vitória Fernandes Feitosa",
      "role": "Advogada",
      "photo": "/assets/equipe/vitoria-fernandes-feitosa.jpg",
      "photoAlt": "Vitória Fernandes Feitosa, advogada",
      "highlights": [
        "Advogada com atuação especializada em Direito Previdenciário, dedicada à defesa dos direitos de segurados do INSS",
        "Trabalha com benefícios como BPC/LOAS, aposentadorias, salário-maternidade, auxílio por incapacidade, auxílio-acidente e outros benefícios previdenciários e assistenciais",
        "Atuação pautada na responsabilidade, transparência e compromisso com cada cliente, com orientação clara, atendimento humanizado e soluções jurídicas adequadas à realidade de cada caso"
      ]
    }
  ]
};
