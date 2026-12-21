"use client";
import {useEffect, useState} from "react";

const sections = [
  ["trajetoria", "Experiência", "Experience"],
  ["formacao", "Formação", "Education"],
  ["pesquisa", "Pesquisa", "Research"],
  ["conquistas", "Ensino e prêmios", "Teaching and awards"],
  ["competencias", "Competências", "Skills"],
];

export default function ProfileNav({english}: {english:boolean}) {
  const [current,setCurrent]=useState(sections[0][0]);
  const label=english?2:1;
  useEffect(()=>{
    const anchors=sections.map(([id])=>document.getElementById(id));
    function update(){
      let selected=0;
      anchors.forEach((anchor,i)=>{
        if(anchor && anchor.getBoundingClientRect().top<=Math.max(130,window.innerHeight*.24))selected=i;
      });
      if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)selected=anchors.length-1;
      setCurrent(sections[selected][0]);
    }
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)};
  },[]);
  return <nav className="index" aria-label={english?"Founder profile":"Perfil do fundador"}>
    {sections.map(s=><a key={s[0]} href={"#"+s[0]} aria-current={current===s[0]?"location":undefined}>{s[label]}</a>)}
    <label><span>{english?"Profile":"Perfil"}</span>
      <select aria-label={english?"Go to section":"Ir para a seção"} value={current} onChange={e=>{
         const id=e.target.value;
         setCurrent(id);
         window.location.hash=id;
      }}>{sections.map(s=><option key={s[0]} value={s[0]}>{s[label]}</option>)}</select>
    </label>
  </nav>
}
