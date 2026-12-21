export type StudioLocale = "pt" | "en";
export const studioEmail = "contato@msproductstudio.com";
export const studioLegalName = "MATHEUS LUIS OLIVEIRA DA SILVA DESENVOLVIMENTO DE SOFTWARE LTDA";
export const studioCnpj = "68.901.515/0001-04";

export const career = [
  ["NationGG", "nation-mark.svg", "01.2026", null,
   ["Liderança técnica · Desenvolvedor independente", "Technical lead · Independent contractor"],
   ["Arquitetura e desenvolvimento da plataforma social para jogadores. Do feed e das comunidades aos serviços de mensagens e à operação em produção.", "Architecture and development of a social platform for gamers, from feeds and communities to messaging services and production operations."]],
  ["Afterverse", "afterverse.png", "09.2024", "12.2025",
   ["Engenheiro de software", "Software engineer"],
   ["Servidores de jogos em Kotlin, com DynamoDB e AWS. Entregas e operação dos serviços com Jenkins, Rancher e Argo.", "Game servers in Kotlin with DynamoDB and AWS. Service delivery and operations using Jenkins, Rancher and Argo."]],
  ["XP Inc.", "xp.png", "08.2023", "09.2024",
   ["Estágio em engenharia de software", "Software engineering intern"],
   ["Desenvolvimento dos sistemas de cadastro de clientes em C++ e PostgreSQL.", "Development of client onboarding systems in C++ and PostgreSQL."]],
  ["AnimallTAG", "animalltag.png", "05.2023", "08.2023",
   ["Estágio em engenharia de software", "Software engineering intern"],
   ["Banco de dados, interface e infraestrutura na AWS para o SisGado, sistema de gestão pecuária desenvolvido com MySQL e Laravel.", "Database, interface and AWS infrastructure for SisGado, a livestock management system built with MySQL and Laravel."]],
  ["Opus Software", "opus.svg", "09.2022", "04.2023",
   ["Estágio em computação em nuvem", "Cloud computing intern"],
   ["Desenvolvimento de uma aplicação com Docker, Kubernetes e AWS no programa de formação em nuvem da Opus.", "Built an application with Docker, Kubernetes and AWS in the Opus cloud training program."]]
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
  career:"Trajetória profissional", now:"atual", learn:"Formação e pesquisa",
  college:"Bacharelado em Ciência da Computação · ICMC, USP", school:"Formação em Tecnologia da Informação · IFSP, Piracicaba",
  research:"Na iniciação científica, desenvolvi um simulador de busca e resgate inspirado em colônias de formigas. Investiguei como otimizar o comportamento coletivo com algoritmos evolutivos e aceleração por hardware.",
  olympiad:"OBMEP · Ouro em 2015, prata em 2013 e bronze em 2012.",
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
  career:"Work experience", now:"present", learn:"Education and research",
  college:"BSc in Computer Science · ICMC, University of São Paulo", school:"Information Technology · IFSP, Piracicaba",
  research:"As an undergraduate researcher I built a search and rescue simulator inspired by ant colonies. I studied how evolutionary algorithms and hardware acceleration can improve collective behavior.",
  olympiad:"Brazilian Mathematics Olympiad for Public Schools · Gold in 2015, silver in 2013 and bronze in 2012.",
  privacy:"Privacy", contact:"Contact the studio", top:"Back to top", profile:"Lattes CV", copy:"Copy email", copied:"Email copied", error:"Select the address to copy it.", menu:"Menu",
 }
};
