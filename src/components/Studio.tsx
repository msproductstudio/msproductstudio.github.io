import { career, studioCopy, studioCnpj, studioLegalName, type StudioLocale } from "@/studio-content";
import ProfileNav from "./ProfileNav";
import Research from "./Research";
import Contact from "./Contact";

function Arrow({dir = "out"}: {dir?: "out"|"down"|"up"}){
  return <svg width="20" height="20" viewBox="0 0 24 24" className={dir} aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.85"><path d="M5 19 19 5M5 5H19V19"/></svg>
}
function Signature(){
  return <a className="signature" href="#inicio" translate="no">MS Product Studio</a>
}

export default function Studio({lang}:{lang:StudioLocale}) {
  const t=studioCopy[lang], idx=lang==="pt"?0:1;
  const ids=["projetos","fundador","trajetoria","contato"];
  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <header id="inicio"><div className="shell bar">
      <Signature/>
      <nav aria-label={t.menu}>{t.nav.slice(0,3).map((item,i)=><a key={item} href={"#"+ids[i]}>{item}</a>)}<a href="#pesquisa">{idx?"Research":"Pesquisa"}</a></nav>
      <a className="language" title={t.language} aria-label={t.language} href={idx?"/":"/en/"} hrefLang={idx?"pt-BR":"en"}>
        <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12H21"/></svg>{idx?"PT":"EN"}
      </a>
      <a className="contact-link" href="#contato">{t.nav[3]} <Arrow dir="down"/></a>
    </div></header>
    <main id="main"><div className="shell">
      <div className="hero">
        <div className="intro">
          <h1 translate="no">MS Product<br/>Studio<span>.</span></h1>
        </div>
        <div className="studio-summary">
          <p>{t.intro}</p>
          <a className="primary" href="#projetos">{t.cta}<Arrow dir="down"/></a>
        </div>

      </div>
      <section id="projetos">
        <h2 className="title">{t.projects}</h2>
        <div className="duo">
          <a className="project nation" href="https://nationgg.com/" aria-label={t.projectLink+" NationGG"}>
            <div className="art">
              <img className="controllers" src="/studio/gamepads.webp" width="1800" height="900" alt=""/>
              <img className="nlogo" src="/studio/nation.svg" width="152" height="32" alt="NationGG"/>
              <span className="open"><Arrow/></span>
            </div>
            <h3>{t.nationTitle}</h3><p>{t.nationText}</p>
          </a>
          <a className="project argos" href="https://oiargos.com/" aria-label={t.projectLink+" Argos"}>
            <div className="art">
              <span className="ring one"/><span className="ring two"/><span className="ring three"/>
              <img className="alogo" src="/studio/argos.svg?v=7f2aef4d47f4" width="352" height="128" alt="Argos"/>
              <span className="open"><Arrow/></span>
            </div>
            <h3>{t.argosTitle}</h3><p>{t.argosText}</p>
          </a>
        </div>
      </section>
      </div>
    <div className="profile"><div className="shell">
      <section id="fundador" className="founder">
        <div className="identity"><div><span className="kicker">{t.founder}</span><h2>{t.name}</h2><p>{idx?"Software engineer":"Engenheiro de software"}</p></div>
        </div>
        <div className="story"><p>{t.bio}</p><p>{t.bio2}</p>
          <div className="profiles"><a href="https://www.linkedin.com/in/matheuslosilva/">LinkedIn <Arrow/></a>
            <a href="https://github.com/matheuslosilva">GitHub <Arrow/></a>
            <a href="https://lattes.cnpq.br/1199400949344072">{t.profile} <Arrow/></a></div>
        </div>
      </section>
      <ProfileNav english={idx===1}/>
      <section id="trajetoria" className="work chapter">
        <h2 className="title">{t.career}</h2>
        <ol className="timeline">
          {career.map(({name,logo,from,to,role,work,detail})=><li key={name}>
            <span className="dates">{from} – {to??t.now}</span>
            <div className="company"><img loading="lazy" width="78" height="46" className={"employer "+logo.split('.')[0]} src={"/studio/"+logo} alt=""/></div>
            <div className="job"><h3 translate="no">{name}</h3><span>{role[idx]}</span></div>
            <div className="job-description">
              <p>{work[idx]}{detail.kind==="inline" && " "+detail.text[idx]}</p>
              {detail.kind!=="inline" && <details>
                <summary>{detail.label[idx]}{detail.kind==="role" && <span className="sr"> · {name}</span>}</summary>
                <p>{detail.text[idx]}</p>
              </details>}
            </div>
          </li>)}
        </ol>
      </section>
      <Research lang={lang}/>
    </div></div></main>
    <footer id="contato"><div className="shell">
      <div className="footer-contact"><div><h2>{t.contact}</h2><Contact labels={[t.copy,t.copied,t.error]}/></div>
      <a href="#inicio" aria-label={t.top} title={t.top} className="top"><Arrow dir="up"/></a></div>
      <div className="bottom"><Signature/><p>{studioLegalName}<br/>CNPJ {studioCnpj} · {t.place}</p><a href={idx?"/privacy/":"/privacidade/"}>{t.privacy}</a></div>
    </div></footer>
  </>
}
