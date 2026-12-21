export type StudioLocale = "pt" | "en";
export const studioEmail = "contato@msproductstudio.com";
export const studioLegalName = "MATHEUS LUIS OLIVEIRA DA SILVA DESENVOLVIMENTO DE SOFTWARE LTDA";
export const studioCnpj = "68.901.515/0001-04";

export const career = [
  ["NationGG", "nation-mark.svg", "01.2026", null,
   ["Independent contractor (stealth mode)", "Independent contractor (stealth mode)"],
   ["Liderança do desenvolvimento de uma plataforma social para jogos, com responsabilidade pela arquitetura técnica, entregas full stack e operação em produção.", "Leading the development of a social gaming platform, with responsibility for technical architecture, full-stack delivery and production operations."],
   ["Desenvolvimento de microsserviços em Go e aplicações React/Next.js com TypeScript, PostgreSQL, Redis, Kafka e gRPC. Liderança das entregas de feeds sociais, comunidades, mensagens, processamento de mídia, moderação, recompensas, publicidade e análise de produto. Gestão de AWS/Kubernetes, CI/CD e GitOps, com testes automatizados, observabilidade e implantações controladas.", "Developing Go microservices and React/Next.js applications with TypeScript, PostgreSQL, Redis, Kafka and gRPC. Leading delivery of social feeds, communities, messaging, media processing, moderation, rewards, advertising and product analytics. Managing AWS/Kubernetes, CI/CD and GitOps, including automated testing, observability and controlled deployments."]],
  ["Afterverse", "afterverse.png", "09.2024", "12.2025",
   ["Engenheiro de software", "Software engineer"],
   ["Desenvolvimento backend em Kotlin para servidores de jogos de alto desempenho, com DynamoDB, AWS, Jenkins, Rancher e Argo.", "Backend development in Kotlin for high-performance game servers using DynamoDB, AWS, Jenkins, Rancher and Argo."],
   ["Empresa fundada em 2019, com mais de 50 milhões de usuários em mais de 14 países e mais de 300 criadores de conteúdo parceiros.", "Founded in 2019, the company had over 50 million users in more than 14 countries and partnered with over 300 content creators."]],
  ["XP Inc.", "xp.png", "08.2023", "09.2024",
   ["Estágio em engenharia de software", "Software engineering intern"],
   ["Atuação no backend dos sistemas de cadastro de clientes, em C++ e PostgreSQL, em equipe com 10 colegas, atendendo a mais de 3 milhões de clientes.", "Worked on the backend of client onboarding systems in C++ and PostgreSQL alongside 10 colleagues, serving more than 3 million clients."],
   ["Instituição fundada em 2001, com mais de 6 mil colaboradores.", "Founded in 2001, the institution had more than 6,000 employees."]],
  ["AnimallTAG", "animalltag.png", "05.2023", "08.2023",
   ["Estágio em engenharia de software", "Software engineering intern"],
   ["Planejamento e criação do banco MySQL do SisGado, sistema de gestão pecuária. Implementação do backend em PHP/Laravel e do frontend.", "Planned and built the MySQL database for SisGado, a livestock management system. Implemented the PHP/Laravel backend and the frontend."],
   ["Liderança do desenvolvimento e da arquitetura da infraestrutura AWS do sistema.", "Led the development and architecture of the system’s AWS infrastructure."]],
  ["Opus Software", "opus.svg", "09.2022", "04.2023",
   ["Estágio em computação em nuvem", "Cloud computing intern"],
   ["Participação no programa de estágio em nuvem de empresa de São Paulo com mais de 30 anos de mercado.", "Participated in the cloud internship program at a São Paulo company with over 30 years in business."],
   ["Produção de material teórico e desenvolvimento de sistema prático com Docker, Kubernetes e AWS. Reuniões semanais com equipe, mentor e gestor e apresentações bimestrais dos projetos.", "Produced theoretical material and developed a working system using Docker, Kubernetes and AWS. Met weekly with the team, mentor and manager, and presented projects every two months."]]
] as const;

export const studioCopy = {
 pt: {
  description: "Estúdio independente de engenharia de software fundado por Matheus Silva. Conheça os projetos NationGG e Argos.",
  skip: "Pular para o conteúdo", nav: ["Projetos", "Fundador", "Trajetória", "Contato"], language: "Switch to English",
  place: "São Paulo, Brasil", intro: "Estúdio independente de software. Criamos plataformas web e aplicativos para Android e iOS.",
  cta: "Ver projetos", projects: "Projetos", visit: "Conhecer", projectLink: "Visitar o site de",
  nationTitle: "NationGG · Rede social para jogadores", nationText: "Na NationGG, jogadores encontram parceiros, publicam clipes e criam comunidades. Matheus lidera a arquitetura e o desenvolvimento da plataforma.",
  argosTitle: "Argos · Fatos e sinais de golpe", argosText: "O Argos analisa mensagens, imagens e links pelo WhatsApp. Em caso de suspeita de golpe, pode avisar o responsável pela família.",
  action: "Ver no WhatsApp", founder: "Fundador e proprietário", name:"Matheus Silva",
  bio:"Sou cientista da computação formado pelo ICMC da USP, em São Carlos. Minha experiência passa por serviços financeiros, servidores de jogos e plataformas sociais.",
  bio2:"Fundei o MS Product Studio para desenvolver produtos próprios e trabalhar com outras equipes de tecnologia. Hoje lidero o desenvolvimento da NationGG e crio o Argos.",
  career:"Trajetória profissional", now:"atual",
  privacy:"Privacidade", contact:"Contato do Studio", top:"Voltar ao início", profile:"Currículo Lattes", copy:"Copiar email", copied:"Email copiado", error:"Selecione o endereço para copiar.", menu:"Menu",
 },
 en: {
  description:"Independent software engineering studio founded by Matheus Silva. Explore NationGG and Argos.",
  skip:"Skip to content", nav:["Projects","Founder","Experience","Contact"], language:"Mudar para português",
  place:"São Paulo, Brazil", intro:"Independent software engineering studio. We build web platforms and apps for Android and iOS.",
  cta:"Explore projects", projects:"Projects", visit:"Explore", projectLink:"Visit the website of",
  nationTitle:"NationGG · A social network for gamers", nationText:"NationGG lets players find teammates, share clips and build communities. Matheus leads the architecture and development of the platform.",
  argosTitle:"Argos · Fact-checking and scam detection", argosText:"Argos checks messages, images and links on WhatsApp. When it spots signs of a scam, it can notify the family organizer.",
  action:"Open WhatsApp", founder:"Founder and owner", name:"Matheus Silva",
  bio:"I studied computer science at ICMC, University of São Paulo, in São Carlos. My work spans financial services, game servers and social platforms.",
  bio2:"I founded MS Product Studio to build my own products and work with other engineering teams. Today I lead development at NationGG and build Argos.",
  career:"Work experience", now:"present",
  privacy:"Privacy", contact:"Contact the studio", top:"Back to top", profile:"Lattes CV", copy:"Copy email", copied:"Email copied", error:"Select the address to copy it.", menu:"Menu",
 }
};
