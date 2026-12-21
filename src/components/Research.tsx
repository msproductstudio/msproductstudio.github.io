import type { StudioLocale } from "@/studio-content";

const repo = "https://github.com/msproductstudio/";
const studies = [
  {
    name: ["Inteligência de enxames", "Swarm intelligence"],
    href: repo + "Hardware-Accelerated-Ant-Colony-Based-Swarm-System",
    date: "ICMC · USP    2021 – 2024",
    text: [
      "Como uma colônia encontra objetos sem um mapa central? Criei um simulador de busca e resgate em que agentes deixam rastros de feromônio. Usei um algoritmo evolutivo para ajustar o comportamento da colônia e investiguei como o tamanho do enxame afeta a busca.",
      "How does a colony find objects without a central map? I built a search and rescue simulator where agents leave pheromone trails. I used an evolutionary algorithm to tune the colony’s behavior and studied how swarm size affects the search."
    ],
    detail: [
      "Na iniciação científica, sob orientação de Eduardo do Valle Simões, explorei a aceleração em GPU com CUDA e ajudei a coordenar dois bolsistas. A figura é do relatório de pesquisa do PUB/USP.",
      "During my undergraduate research with Eduardo do Valle Simões, I explored GPU acceleration with CUDA and helped coordinate two scholarship students. The figure comes from the USP undergraduate research report."
    ],
    media: ["Simulação da busca coletiva com rastros de feromônio", "Collective search simulation with pheromone trails"]
  },
  {
    name: ["Robô seguidor de linha", "Line-following robot"],
    href: repo + "Evolutionary-Algorithm-and-Following-Line-Robots-Simulation",
    date: "IFSP · Piracicaba    2019",
    text: [
      "Onde colocar os três sensores de um robô para que ele consiga completar uma volta? Programei em Python uma pista virtual que testa 40 configurações por geração. O algoritmo seleciona as melhores e combina suas posições para criar a próxima geração.",
      "Where should three sensors sit on a robot so that it can complete a lap? I built a virtual track in Python to test 40 configurations per generation. The algorithm selects the strongest candidates and combines their sensor positions to produce the next generation."
    ],
    detail: [
      "Criei a simulação para apoiar a equipe de robótica do IFSP em competições. Apresentei os resultados no 10º CONICT e no 28º Simpósio Internacional de Iniciação Científica e Tecnológica da USP.",
      "I built the simulation for the IFSP robotics team to prepare for competitions. I presented the results at the 10th CONICT and USP’s 28th International Symposium on Undergraduate Research."
    ],
    media: ["Gravação da simulação em Pygame com os robôs na pista", "Pygame recording of the robots following the track"]
  }
];

export default function Research({lang}:{lang:StudioLocale}) {
  const en=lang==="en", ix=en?1:0;
  const experience = [
    ["2021 – 2022","PET Codifique",en
      ?"A fellow tutor and I taught weekly 90-minute classes on programming logic and JavaScript in a project for around 200 high school students. We also introduced students to opportunities at Brazilian public universities."
      :"Com outro tutor, dei aulas semanais de 1h30 sobre lógica de programação e JavaScript em um projeto para cerca de 200 alunos do ensino médio. Também apresentamos oportunidades nas universidades públicas."],
    ["2019","SEAME · Piracicaba",en
      ?"I led a student team building a C# application for a nonprofit supporting teenagers aged 12 to 18. I met with staff to translate their needs into features."
      :"Liderei a equipe que desenvolveu em C# um aplicativo para uma entidade que atende jovens de 12 a 18 anos. Conduzi as reuniões com a coordenação para definir o que o sistema deveria fazer."],
    ["2012 – 2016","OBMEP",en
      ?"Brazilian Mathematics Olympiad for Public Schools. Gold in 2015, silver in 2013, bronze in 2012 and an honorable mention in 2016."
      :"Na Olimpíada Brasileira de Matemática das Escolas Públicas, conquistei ouro em 2015, prata em 2013, bronze em 2012 e menção honrosa em 2016."]
  ];
  const skills=[
    [en?"Software development":"Desenvolvimento","Go, Kotlin, C++, Python, TypeScript, React, Next.js, PHP, Laravel, C#"],
    [en?"Data and communication":"Dados e comunicação","PostgreSQL, MySQL, Redis, DynamoDB, Kafka, gRPC"],
    [en?"Cloud and delivery":"Infraestrutura e entrega","AWS, Docker, Kubernetes, Terraform, GitOps, Jenkins, Rancher, Argo"],
    [en?"AI and simulation":"IA e simulação",en?"Content recommendation, embeddings, moderation, coding agents, evolutionary algorithms, OpenGL and CUDA":"Recomendação de conteúdo, embeddings, moderação, agentes de programação, algoritmos evolutivos, OpenGL e CUDA"],
    [en?"Leadership":"Liderança",en?"Product and engineering coordination, software architecture, mentoring and technical support":"Coordenação de equipes de produto e tecnologia, arquitetura de software, mentoria e suporte técnico"],
    [en?"Languages":"Idiomas",en?"Brazilian Portuguese (native) and English (fluent)":"Português brasileiro (nativo) e inglês (fluente)"]
  ];
  return <>
    <section id="pesquisa" className="academic">
      <h2 className="title">{en?"Education and research":"Formação e pesquisa"}</h2>
      <div className="degree">
        <div><span className="period">2020 – 2025 · São Carlos</span>
          <h3>{en?"University of São Paulo":"Universidade de São Paulo"}</h3>
          <p>{en?"BSc in Computer Science, Institute of Mathematics and Computer Sciences (ICMC).":"Bacharelado em Ciência da Computação no Instituto de Ciências Matemáticas e de Computação (ICMC)."} </p>
        </div>
        <div className="grade"><strong>{en?"8.7":"8,7"}<small> / 10</small></strong>{en?"Academic average":"Média na graduação"}</div>
      </div>
      <div className="school"><span className="period">2016 – 2019 · Piracicaba</span>
        <h3>{en?"Federal Institute of São Paulo":"Instituto Federal de São Paulo"}</h3>
        <p>{en?"Information Technology. I co-founded the campus theater group and developed my first robotics research project.":"Formação em Tecnologia da Informação. Fui cofundador do grupo de teatro do campus e desenvolvi minha primeira pesquisa em robótica."}</p>
      </div>
      <div className="studies">
        {studies.map((item,i)=><article key={item.href}>
          <div className="experiment">{i
            ? <video controls playsInline preload="none" poster="/media/robots.png" aria-label={item.media[ix]} src="/media/robots.mp4"/>
            : <img loading="lazy" src="/media/ants-report.png" alt={item.media[ix]}/>}</div>
          <span className="period">{item.date}</span><h3>{item.name[ix]}</h3>
          <p>{item.text[ix]}</p><p>{item.detail[ix]}</p>
          <a href={item.href} aria-label={item.name[ix]+" · GitHub"}>{en?"View on GitHub":"Ver no GitHub"} <span aria-hidden="true">↗</span></a>
        </article>)}
      </div>
    </section>
    <section className="academic">
      <h2 className="title">{en?"Teaching, outreach and awards":"Ensino, extensão e prêmios"}</h2>
      {experience.map(([period,name,body])=><article key={name} className="award">
        <span className="period">{period}</span><h3>{name}</h3><p>{body}</p>
      </article>)}
    </section>
    <section className="academic">
      <h2 className="title">{en?"Skills":"Competências"}</h2>
      <dl className="skill-list">{skills.map(([name,items])=><div key={name}><dt>{name}</dt><dd>{items}</dd></div>)}</dl>
    </section>
  </>
}
