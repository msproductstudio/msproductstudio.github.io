export type StudioLocale = "pt" | "en";
export const studioEmail = "contato@msproductstudio.com";
export const studioLegalName = "MATHEUS LUIS OLIVEIRA DA SILVA DESENVOLVIMENTO DE SOFTWARE LTDA";
export const studioCnpj = "68.901.515/0001-04";

type Pair = readonly [pt: string, en: string];
type Experience = {
  name: string; logo: string; from: string; to: string | null;
  role: Pair; work: Pair;
  detail: { kind: "inline"; text: Pair } | { kind: "company" | "role"; label: Pair; text: Pair };
};

export const career: readonly Experience[] = [
  {
    name: "NationGG", logo: "nation-mark.svg", from: "01.2026", to: null,
    role: ["Desenvolvedor independente", "Independent contractor"],
    work: ["Liderança do desenvolvimento de uma plataforma social para jogos, com responsabilidade pela arquitetura técnica, entregas full stack e operação em produção.", "Leading the development of a social gaming platform, with responsibility for technical architecture, full-stack delivery and production operations."],
    detail: { kind: "role", label: ["Entregas e tecnologias", "Features and technology"], text: ["Desenvolvimento de microsserviços em Go e aplicações React/Next.js com TypeScript, PostgreSQL, Redis, Kafka e gRPC. Liderança das entregas de feeds sociais, comunidades, mensagens, processamento de mídia, moderação, recompensas, publicidade e análise de produto. Gestão de AWS/Kubernetes, CI/CD e GitOps, com testes automatizados, observabilidade e implantações controladas.", "Developing Go microservices and React/Next.js applications with TypeScript, PostgreSQL, Redis, Kafka and gRPC. Leading delivery of social feeds, communities, messaging, media processing, moderation, rewards, advertising and product analytics. Managing AWS/Kubernetes, CI/CD and GitOps, including automated testing, observability and controlled deployments."] },
  },
  {
    name: "Afterverse", logo: "afterverse.png", from: "09.2024", to: "12.2025",
    role: ["Engenheiro de software", "Software engineer"],
    work: ["Desenvolvimento backend em Kotlin para servidores de jogos de alto desempenho, com DynamoDB, AWS, Jenkins, Rancher e Argo.", "Backend development in Kotlin for high-performance game servers using DynamoDB, AWS, Jenkins, Rancher and Argo."],
    detail: { kind: "company", label: ["Sobre a Afterverse", "About Afterverse"], text: ["Empresa fundada em 2019, com mais de 50 milhões de usuários em mais de 14 países e mais de 300 criadores de conteúdo parceiros.", "Founded in 2019, the company had over 50 million users in more than 14 countries and partnered with over 300 content creators."] },
  },
  {
    name: "XP Inc.", logo: "xp.png", from: "08.2023", to: "09.2024",
    role: ["Estágio em engenharia de software", "Software engineering intern"],
    work: ["Atuação no backend dos sistemas de cadastro de clientes, em C++ e PostgreSQL, em equipe com 10 colegas, atendendo a mais de 3 milhões de clientes.", "Worked on the backend of client onboarding systems in C++ and PostgreSQL alongside 10 colleagues, serving more than 3 million clients."],
    detail: { kind: "company", label: ["Sobre a XP Inc.", "About XP Inc."], text: ["Instituição fundada em 2001, com mais de 6 mil colaboradores.", "Founded in 2001, the institution had more than 6,000 employees."] },
  },
  {
    name: "AnimallTAG", logo: "animalltag.png", from: "05.2023", to: "08.2023",
    role: ["Estágio em engenharia de software", "Software engineering intern"],
    work: ["Planejamento e criação do banco MySQL do SisGado, sistema de gestão pecuária. Implementação do backend em PHP/Laravel e do frontend.", "Planned and built the MySQL database for SisGado, a livestock management system. Implemented the PHP/Laravel backend and the frontend."],
    detail: { kind: "inline", text: ["Liderança do desenvolvimento e da arquitetura da infraestrutura AWS do sistema.", "Led the development and architecture of the system’s AWS infrastructure."] },
  },
  {
    name: "Opus Software", logo: "opus.svg", from: "09.2022", to: "04.2023",
    role: ["Estágio em computação em nuvem", "Cloud computing intern"],
    work: ["Participação no programa de estágio em nuvem de empresa de São Paulo com mais de 30 anos de mercado.", "Participated in the cloud internship program at a São Paulo company with over 30 years in business."],
    detail: { kind: "inline", text: ["Produção de material teórico e desenvolvimento de sistema prático com Docker, Kubernetes e AWS. Reuniões semanais com equipe, mentor e gestor e apresentações bimestrais dos projetos.", "Produced theoretical material and developed a working system using Docker, Kubernetes and AWS. Met weekly with the team, mentor and manager, and presented projects every two months."] },
  },
];

export const studioCopy = {
 pt: {
  description: "Estúdio independente de engenharia de software fundado por Matheus Silva. Conheça os projetos NationGG e Argos.",
  skip: "Pular para o conteúdo", nav: ["Projetos", "Fundador", "Experiência", "Contato"], language: "Switch to English",
  place: "São Paulo, Brasil", intro: "Estúdio independente de software. Criamos plataformas web e aplicativos para Android e iOS.",
  cta: "Ver projetos", projects: "Projetos", projectLink: "Visitar o site de",
  nationTitle: "NationGG · Rede social para jogadores", nationText: "Na NationGG, jogadores encontram parceiros, publicam clipes e criam comunidades. Matheus lidera o desenvolvimento e define a arquitetura da plataforma.",
  argosTitle: "Argos · Checagem de fatos e alertas de golpe", argosText: "O Argos analisa mensagens, imagens e links pelo WhatsApp. Em caso de suspeita de golpe, pode avisar o responsável pela família.",
  founder: "Fundador e proprietário", name:"Matheus Silva",
  bio:"Sou cientista da computação formado pelo ICMC da USP, em São Carlos. Minha experiência passa por serviços financeiros, servidores de jogos e plataformas sociais.",
  bio2:"Fundei o MS Product Studio para desenvolver produtos próprios e trabalhar com outras equipes de tecnologia. Hoje lidero o desenvolvimento da NationGG e crio o Argos.",
  career:"Experiência profissional", now:"atual",
  privacy:"Privacidade", contact:"Contato do Studio", top:"Voltar ao início", profile:"Currículo Lattes", copy:"Copiar email", copied:"Email copiado", error:"Selecione o endereço para copiar.", menu:"Menu",
 },
 en: {
  description:"Independent software engineering studio founded by Matheus Silva. Explore NationGG and Argos.",
  skip:"Skip to content", nav:["Projects","Founder","Experience","Contact"], language:"Mudar para português",
  place:"São Paulo, Brazil", intro:"Independent software engineering studio. We build web platforms and apps for Android and iOS.",
  cta:"Explore projects", projects:"Projects", projectLink:"Visit the website of",
  nationTitle:"NationGG · A social network for gamers", nationText:"NationGG lets players find teammates, share clips and build communities. Matheus leads the architecture and development of the platform.",
  argosTitle:"Argos · Fact-checking and scam alerts", argosText:"Argos checks messages, images and links on WhatsApp. When it spots signs of a scam, it can notify the family organizer.",
  founder:"Founder and owner", name:"Matheus Silva",
  bio:"I earned a degree in computer science at the University of São Paulo’s ICMC in São Carlos. My work spans financial services, game servers and social platforms.",
  bio2:"I founded MS Product Studio to build my own products and work with other engineering teams. Today I lead development at NationGG and build Argos.",
  career:"Work experience", now:"present",
  privacy:"Privacy", contact:"Contact the studio", top:"Back to top", profile:"Lattes CV", copy:"Copy email", copied:"Email copied", error:"Select the address to copy it.", menu:"Menu",
 }
};
