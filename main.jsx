import {EngineeringQuote,Header,Actions,Profile,Preview,Flow} from './Sections.jsx'
import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import desk from './desk.svg'
import './style.css'

const github='https://github.com/jayc525'
const email='jaychakkarwar1234@gmail.com'
const projects=[
 ['Dispatch','Dispatch','Match riders with nearby drivers and follow a trip from pickup to payment.','Redis GEO finds nearby drivers and Kafka coordinates matching. Distributed locks and database constraints prevent two rides from claiming the same driver.','Node.js · Express · Redis · Kafka','Pickup requested','Finding a driver'],
 ['FinTrack','AI-finance-tracker','Track expenses in plain English and ask questions about monthly spending.','Gemini extracts the amount, date and category from a sentence. Questions become MongoDB aggregations, and an interquartile range check flags unusual expenses.','React · Express · MongoDB · Gemini','Food & drinks','₹2,840'],
 ['Weather Safety Advisor','WeatherSafety-Advisor','Turn local weather conditions into practical guidance for planning your day.','A six-node LangGraph workflow fetches Open-Meteo forecasts. Python checks 12 safety policies, while Groq handles the conversation. If no rule applies, the app withholds advice.','Python · LangGraph · Groq · Streamlit','Bhopal','28°'],
 ['AI Study Buddy','AI_Study_Buddy','Ask questions, make revision notes and generate quizzes from a PDF.','The app splits lecture notes into passages, retrieves relevant sections and sends them to a local model through Ollama. The document stays on your laptop.','Python · Ollama · RAG','Lecture notes.pdf','Graph theory']
]
function Project({data:p,index:i}){
 return <article><Preview data={p} index={i}/><div className="flex gap-4 justify-between items-center mt-5"><h3>{p[0]}</h3><a className="shrink-0" href={github+'/'+p[1]} aria-label={'Source for '+p[0]}>Code ↗</a></div>
 <p className="my-3">{p[2]}</p><div className="font-mono text-sm">{p[4]}</div>
 <details className="mt-5 border-t border-black/15 py-3"><summary>How it works</summary><Flow index={i}/><p className="mt-3">{p[3]}</p></details></article>
}
function Contact(){
 const [status,set]=useState('Copy email')
 async function copy(){try{await navigator.clipboard.writeText(email);set('Copied!')}catch{set('Select the address to copy')}setTimeout(()=>set('Copy email'),2500)}
 return <section id="contact" className="rounded-3xl bg-neutral-900 text-white p-7 md:p-14 grid md:grid-cols-2 gap-6">
 <h2>Say hello<span className="text-amber-400">.</span></h2><div className="min-w-0"><a className="break-all" href={'mailto:'+email}>{email} ↗</a><button className="block text-sm my-3 underline underline-offset-4" onClick={copy} aria-live="polite">{status}</button>
 <a href="tel:+917038307140">+91 70383 07140</a><div className="mt-4 flex gap-5"><a href="https://www.linkedin.com/in/jai-chakkarwar/">LinkedIn ↗</a><a href={github}>GitHub ↗</a></div></div></section>
}
const coffeeLines = ['coffee.run()', 'git push', 'tests.pass()', 'ship()']

function Desk(){
 const [round,setRound]=useState(0)
 const [visible,show]=useState(false)
 useEffect(()=>{
   if(!round) return
   const timer=setTimeout(()=>show(false),2800)
   return ()=>clearTimeout(timer)
 },[round])
 const line=coffeeLines[round % coffeeLines.length]
 return <div className="desk w-full max-w-lg mx-auto">
   <img className="portrait w-full" src={desk} width="500" height="400" alt="Developer working at a blue laptop with a hot drink"/>
   <svg key={round} className="desk-effects" viewBox="0 0 500 400" aria-hidden="true">
     <g transform="translate(183 307) skewX(16)">
       <text className="terminal-line" textAnchor="middle" fill="white" fontFamily="monospace" fontSize="14">{line}</text>
       <path className="terminal-cursor" stroke="#ffdc77" strokeWidth="2" d="M58 -12v15"/>
     </g>
     {visible && <g className="coffee-pop" fill="#ffbb43" stroke="#21211f" strokeWidth="2.5">
       <path d="M408 247c-4-6-26-17-17-28 5-6 14-2 17 4 4-6 12-10 18-4 9 11-14 24-18 28Z"/>
       <path d="M380 227l-9-5m63 5 9-6m-35-16v-10" strokeLinecap="round"/>
     </g>}
   </svg>
   <button type="button" className="coffee" title="Coffee break" aria-label="Refill coffee and change the laptop command" onClick={()=>{show(true);setRound(n=>n+1)}}>
     <span aria-live="polite" className="sr-only">{round ? 'Coffee refilled. '+line : ''}</span>
   </button>
 </div>
}

function App(){
 return <div id="top" className="max-w-6xl w-[89%] mx-auto">
 <Header/>
 <main><div className="grid md:grid-cols-[55%_45%] items-center py-12 lg:py-20 gap-y-6">
 <div><small>Open to SDE internships</small><h1>Hi, I’m Jai<br/><i>Chakkarwar.</i></h1>
 <p className="max-w-xl text-lg lg:text-xl leading-relaxed">I’m a <strong>software developer</strong> interested in <strong>backend development</strong>, <strong>distributed systems</strong> and <strong>generative AI</strong>. I study computer science at the <strong>Indian Institute of Information Technology, Bhopal</strong>.</p>
 <Actions/></div>
 <Desk/></div>
 <section id="work" className="ruled"><div className="flex flex-wrap items-baseline justify-between gap-4 mb-9"><h2>Selected work</h2><a href={github+'?tab=repositories'}>All repositories ↗</a></div>
 <div className="grid md:grid-cols-2 gap-x-9 gap-y-10">{projects.map((p,i)=><Project key={p[0]} data={p} index={i}/>)}</div>
 <details className="border-t border-black/20 mt-7 pt-5"><summary className="text-xl">More projects</summary>{[['WhatsApp Chat Analyzer','Chat-Analyzer','Python · Streamlit'],['Bank Transaction System','Backend--Bank-Transaction-System','JavaScript']].map(([name,repo,stack])=><a key={repo} className="flex flex-wrap gap-2 justify-between py-5 border-b border-black/10" href={github+'/'+repo}>{name} ↗ <span className="font-normal text-sm">{stack}</span></a>)}</details></section>
 <Profile/>
 <EngineeringQuote/>
 <Contact/></main><footer className="flex justify-between py-8 text-sm">© 2026 Jai Chakkarwar · Built with React<a href="#top">Back to top ↑</a></footer></div>
}
export default App
if (typeof document !== 'undefined') createRoot(document.getElementById('root')).render(<App/>)



