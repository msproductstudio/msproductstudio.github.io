export type StudioLocale = "pt" | "en";
export const studioEmail = "contato@msproductstudio.com";
export const studioLegalName = "MATHEUS LUIS OLIVEIRA DA SILVA DESENVOLVIMENTO DE SOFTWARE LTDA";
export const studioCnpj = "68.901.515/0001-04";

export const career = [
  ["NationGG", "nation-mark.svg", "01.2026", null,
   ["Liderança técnica · Desenvolvedor independente", "Technical lead · Independent contractor"],
   ["Lidero a arquitetura e o desenvolvimento da rede social, do frontend em React e Next.js aos serviços em Go.", "I lead development of the social network, from the React and Next.js frontend to Go services."],
   ["Coordeno entregas de feed, comunidades, chat, mídia, moderação e recompensas. Também acompanho métricas de produto e opero a plataforma na AWS com Kubernetes e GitOps.", "I coordinate releases across feeds, communities, chat, media, moderation and rewards. I also track product metrics and run the platform on AWS with Kubernetes and GitOps."]],
  ["Afterverse", "afterverse.png", "09.2024", "12.2025",
   ["Engenheiro de software", "Software engineer"],
   ["Desenvolvi em Kotlin o backend dos servidores de jogos.", "I wrote game server software in Kotlin, working with DynamoDB and AWS services."],
   ["Trabalhei com persistência em DynamoDB e serviços na AWS, do build no Jenkins à implantação com Rancher e Argo.", "I followed releases from Jenkins builds through deployment with Rancher and Argo."]],
  ["XP Inc.", "xp.png", "08.2023", "09.2024",
   ["Estágio em engenharia de software", "Software engineering intern"],
   ["Trabalhei no backend de cadastro de clientes em C++ e PostgreSQL.", "I worked on the client onboarding backend using C++ and PostgreSQL."],
   ["Os sistemas mantidos pela equipe atendiam mais de 3 milhões de clientes.", "Our team maintained systems serving over three million clients."]],
  ["AnimallTAG", "animalltag.png", "05.2023", "08.2023",
   ["Estágio em engenharia de software", "Software engineering intern"],
   ["Modelei o banco MySQL do SisGado, sistema de gestão pecuária.", "I designed the MySQL database for SisGado, a livestock management system."],
   ["Desenvolvi a interface e o backend em PHP com Laravel e liderei a criação da infraestrutura na AWS.", "I built its frontend and Laravel/PHP backend, and led the design and implementation of its AWS infrastructure."]],
  ["Opus Software", "opus.svg", "09.2022", "04.2023",
   ["Estágio em computação em nuvem", "Cloud computing intern"],
   ["Desenvolvi uma aplicação com Docker, Kubernetes e AWS no programa de formação em nuvem.", "I built an application with Docker, Kubernetes and AWS as part of a cloud engineering program."],
   ["Produzi material técnico e apresentei o progresso do projeto a cada dois meses.", "I wrote training material and presented my progress every two months."]]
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
