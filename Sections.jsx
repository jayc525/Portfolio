import React, {useEffect, useState} from 'react'
const ride='./dispatch.png'

const link='https://www.linkedin.com/in/jai-chakkarwar/'
const sections={work:'Work',skills:'Skills',writing:'Writing',about:'About',contact:'Contact'}
export function Header(){
 const [dark,theme]=useState(false)
 const [active,select]=useState('')
 function apply(value){
   theme(value)
   document.documentElement.classList.toggle('dark',value)
 }
 useEffect(()=>{
   let saved
   try{saved=localStorage.getItem('jai-theme')}catch{}
   apply(saved ? saved==='dark' : matchMedia('(prefers-color-scheme: dark)').matches)
   function track(){
     const ids=Object.keys(sections).filter(id=>document.getElementById(id).getBoundingClientRect().top<=155)
     select(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3?'contact':ids.at(-1))
   }
   track()
   window.addEventListener('scroll',track,{passive:true})
   window.addEventListener('resize',track)
   return ()=>{window.removeEventListener('scroll',track);window.removeEventListener('resize',track)}
 },[])
 function toggle(){
   apply(!dark)
   try{localStorage.setItem('jai-theme',dark?'light':'dark')}catch{}
 }
 return <header><a href="#top" className="logo" aria-label="Jai Chakkarwar home">JC<span>.</span></a>
 <nav>{Object.entries(sections).map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{label}</a>)}</nav>
 <div className="flex items-center gap-4"><a className="resume" href="./Jai_Chakkarwar.pdf" target="_blank" rel="noreferrer">Résumé ↗</a>
 <button className="theme" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}><span key={String(dark)}>{dark?'☀':'☾'}</span></button></div></header>
}
export function Actions(){
 return <div className="flex items-center flex-wrap gap-5 mt-7">
 <a className="cta" href="#work">View projects ↓</a>
 <a href="./Jai_Chakkarwar.pdf" download="Jai_Chakkarwar.pdf">Download résumé ↓</a>
 <div className="flex gap-4 items-center"><a href="https://github.com/jayc525" aria-label="GitHub"><svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.5v-2c-3.1.7-3.7-1.3-3.7-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.4.1-3 0 0 1-.3 3.1 1a10.7 10.7 0 0 1 5.6 0c2.1-1.3 3.1-1 3.1-1 .6 1.6.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2.1v3c0 .3.2.6.8.5A11 11 0 0 0 12 1Z"/></svg></a><a href={link} aria-label="LinkedIn" className="social">in</a></div></div>
}

const examples=[
 [],
 [['Food & drinks','₹2,840','Transport','₹1,260'],['Transport','₹1,260','Food & drinks','₹2,840']],
 [['Bhopal · Tuesday','28°C','Wednesday','34°C'],['Bhopal · Wednesday','34°C','Tuesday','28°C']],
 [['Graph theory','What does BFS use?','Show answer',''],['Graph theory','A first-in, first-out queue.','Show question','']]
]
export function Preview({index:i}){
 const [step,set]=useState(0)
 if(!i)return <figure className="stage art0"><div className="frame"><div>● ● ●　 Dispatch · Earlier version</div><img loading="lazy" src={ride} alt="Dispatch map showing an assigned driver and ride status in Bhopal"/></div></figure>
 const [label,value,next]=examples[i][step]
 const bars=i===1?(step?[25,39,65,30,78,46,37]:[33,59,40,81,48,96,65]):(step?[40,53,75,96,92,80,66]:[30,42,53,64,69,55,37])
 return <div className={'stage art'+i}><div className="window">
 <div className="flex justify-between text-xs font-mono"><span>● ● ●</span><span>Sample {i===3?'quiz':'data'}</span></div>
 <div className="mt-3" aria-live="polite">{label}<div className="text-2xl leading-tight font-semibold tracking-tight">{value}</div></div>
 {i!==3&&<div className="flex items-end gap-2 h-12 mt-2" aria-hidden="true">{bars.map((v,k)=><div key={k} className="chart-bar flex-1 rounded-t-sm" style={{"--bar-delay":(k*32)+"ms",height:v+'%',background:i===1?'#4b5eca':'#e2793d'}}/>)}</div>}
 <button className="mt-3 text-sm" onClick={()=>set(1-step)}>{i===1?'View ':''}{next} →</button>
 </div></div>
}
const flows=[
 ['Ride request','Kafka event','Driver matching','Assignment'],
 ['Expense text','Gemini','Structured entry','MongoDB'],
 ['User intent','Open-Meteo','Python rules','Response'],
 ['PDF passages','Retrieval','Ollama','Answer']
]
export function Flow({index}){
 return <ol className="flow" aria-label="Processing steps">{flows[index].map(x=><li key={x}>{x}</li>)}</ol>
}
const skills=[
 ['{ }','Languages','C, C++, Python, JavaScript, SQL'],
 ['↔','Backend','Node.js, Express, REST APIs'],
 ['▤','Data','PostgreSQL, MongoDB, Redis, MySQL'],
 ['✳','Generative AI','LangGraph, LangChain, RAG, FAISS'],
 ['⌘','Infrastructure','Kafka, Docker, Git, Linux'],
 ['</>','Frontend','React, Tailwind CSS, Vite']
]
const notes=[
 ['Dispatch','Two ride requests, one available driver','A nearby driver can appear in two searches before either request finishes. A ranking algorithm can easily put the same person first on both lists. That makes a search result a candidate, not a confirmed booking.','In Dispatch, matching runs asynchronously through Kafka. A lock coordinates competing attempts, and database constraints protect the final assignment. One test I’d run is to submit two requests at once with a single available driver and check that only one assignment survives.'],
 ['Weather Safety Advisor','Why Python decides which weather rule applies','A language model is useful when someone asks a question like “What about tomorrow morning?” It can interpret a follow-up using earlier messages. A threshold in a weather policy needs to produce the same result every time.','I split those jobs. LangGraph coordinates the conversation and the forecast lookup. Python checks the values against 12 policies defined in JSON. A matching response includes the policy ID, so I can trace it back to a rule. If nothing matches, the assistant gives no advice.'],
 ['FinTrack','When is an expense unusual?','A single expensive purchase can pull an average up. In FinTrack I use the interquartile range, or IQR, to look at the spread of the middle half of the transactions.','For example, suppose the lower and upper quartiles are ₹100 and ₹300. The IQR is ₹200. A common upper cutoff is ₹300 plus 1.5 times ₹200, or ₹600. A ₹750 dinner would get a second look. It might be a perfectly valid birthday meal, so a flag is a prompt to review it.']
]
export function Profile(){
 return <>
 <section className="ruled" id="skills"><h2>Technical skills</h2>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 mt-9">{skills.map(([icon,name,stack])=><div key={name}><h3 className="skill"><span aria-hidden="true">{icon}</span>{name}</h3><p>{stack}</p></div>)}</div></section>
 <section className="ruled"><div className="flex flex-wrap items-center justify-between gap-5"><h2>Competitive programming</h2><a href="https://leetcode.com/u/jai525">LeetCode ↗</a></div>
 <dl className="stats">{[['1,000+','DSA problems'],['3★','CodeChef · 1600+'],['Pupil','Codeforces · 1200+'],['10+','College contests']].map(([v,t])=><div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}</dl></section>
 <section className="ruled split"><h2>Experience &amp; education</h2><div className="timeline">
 <div><time>Aug 2024 — May 2025</time><h3>CODAME · IIIT Bhopal</h3><p>Competitive programming team member. I practised graph and greedy algorithms with a 15-person team and competed in collegiate coding contests.</p></div>
 <div><time>Aug 2023 — Jun 2027</time><h3>IIIT Bhopal</h3><p>B.Tech in Computer Science · CPI 8.16</p></div></div></section>
 <section className="ruled split" id="writing"><h2>Engineering notes</h2><div>{notes.map(([tag,title,...body])=><details key={tag} className="note"><summary><span>{tag}</span>{title}</summary>{body.map(t=><p key={t}>{t}</p>)}</details>)}</div></section>
 <section id="about" className="ruled split"><h2>About me</h2><div className="space-y-4 text-lg">
 <p>I like working on the part of an app you can’t see. In Dispatch, that means figuring out which driver to call first. In Study Buddy, it means finding the right paragraph in a stack of lecture notes.</p>
 <p><strong>Currently learning</strong> how to build on AWS and improve retrieval for language models.</p>
 <p>Outside of code, I’m usually reading or watching a Bollywood film. If you have a favourite, send me a recommendation.</p><div className="signature">Jai</div></div></section></>
}


const quotes = [
  'I turn coffee into code, requirements into APIs, and bugs into features.',
  'It works on my machine. So I shipped my machine.',
  'Weeks of coding can save you hours of planning.',
  'There are two hard things in computer science — cache invalidation, naming things, and off-by-one errors.',
  'My favourite bug is the one that disappears when I try to show someone.',
  'The most effective debugging tool is explaining the problem to someone who just sat down.'
]
const quoteKey = 'jai-last-quote'
export function nextQuote(previous) {
  return (previous + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length
}
export function EngineeringQuote() {
  const [index, setIndex] = useState(() => {
    try {
      const last = localStorage.getItem(quoteKey)
      if (last !== null && quotes[last]) return nextQuote(Number(last))
    } catch {}
    return 0
  })
  useEffect(() => {
    try { localStorage.setItem(quoteKey, String(index)) } catch {}
  }, [index])
  return <section className="engineering-quote" aria-label="Engineering quotes">
    <span aria-hidden="true">“</span>
    <div aria-live="polite" aria-atomic="true">
      <blockquote key={index}>{quotes[index]}</blockquote>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-4">
      <p>Things engineers understand</p>
      <button type="button" onClick={() => setIndex(nextQuote)} aria-label="Shuffle engineering quote">
        <svg key={index} aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1-2 3-2h3m-3-3 3 3-3 3"/>
        </svg>Shuffle
      </button>
    </div>
  </section>
}

