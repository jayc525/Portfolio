import App from './.ssr/main.js'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const html=renderToStaticMarkup(React.createElement(App))
assert.equal(html.split('<article').length,5)
for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="'+id+'"'),id)
for(const name of ['Dispatch','AI-finance-tracker','WeatherSafety-Advisor','AI_Study_Buddy'])assert(html.includes('github.com/jayc525/'+name))
for(const item of ['Engineering notes','LeetCode','CODAME','Dark mode','Technical skills','Download résumé','Sample','More projects'])assert(html.includes(item),item)
const h=fs.readFileSync('Portfolio.html','utf8')
assert(!h.includes('./Jai_Chakkarwar.pdf')&&h.includes('href:pdfURL')&&h.includes('data:image/svg+xml'))
for(const f of ['Jai_Chakkarwar.pdf','dispatch.png']){
 const buf=fs.readFileSync('public/'+f)
 assert(buf.equals(fs.readFileSync('dist/'+f)))
 assert(h.includes(buf.toString('base64')))
}
console.log('Passed React rendering, nav targets, source links, portable screenshot and PDF')
assert(html.includes('Refill coffee and change the laptop command'))
assert(html.includes('coffee.run()'))
for (const text of ['coffee.run()', 'tests.pass()', 'ship()', 'git push', 'coffee-pop','prefers-reduced-motion','turn-in']) assert(h.includes(text),text)
console.log('Coffee interaction, commands and motion styles included')
