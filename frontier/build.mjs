import {cpSync, mkdirSync, writeFileSync, readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const p=JSON.parse(readFileSync('profile.json','utf8'))
const base=process.env.SITE_URL || process.env.CF_PAGES_URL || process.env.URL
const origin=base ? new URL(base).origin : ''
const out='../out'
mkdirSync(out,{recursive:true})
cpSync('assets',out,{recursive:true})
const paths=[]
function page(path,title,description,body){
  const dir=out+path
  mkdirSync(dir,{recursive:true})
  paths.push(path)
  writeFileSync(dir+'index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<script>document.documentElement.classList.add('js')</script><link rel="icon"  href="/mark.svg"><link rel="stylesheet" href="/style.css">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:type" content="website"><meta property="og:image" content="${origin}/core.webp">
${origin?`<link rel="canonical" href="${origin+path}"><meta property="og:url" content="${origin+path}">`:''}
</head><body>${body}</body></html>`)
}
const chapters=['Home','About','Expertise','Projects','Research','Contact']
const names=['The Awakening','The Mind','The Intelligence','The Experiments','The Frontier','Beyond']
const map=(array,fn)=>array.map(fn).join('')
const arrows={up:'M5 19 19 5M6 5h13v13',down:'M12 2v20m-7-7 7 7 7-7',download:'M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6',right:'M2 12h20m-7-7 7 7-7 7'}
const icon=key=>`<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path d="${arrows[key]}"/></svg>`
const cv=`<a href="/asgari.pdf" download>Download CV ${icon('download')}</a>`
const label=i=>`<div class="label"><span>Chapter 0${i}</span> <i></i> <span>${names[i-1]}</span></div>`
const url=q=>'/projects/'+q.id.toLowerCase()+'/'
const nav=rail=>map(chapters,(name,i)=>`<a href="#${name.toLowerCase()}" aria-label="${rail ? "0"+(i+1)+" " : ""}${name}">${rail?'<span>0'+(i+1)+'</span>':name+(i===5?' '+icon('up'):'')}</a>`)
const groups=[...new Set(p.projects.map(q=>q.group))]
// Horizontal positions in the four-panel illustration.
const panels={'Brain & movement':0,'Genomics & cell dynamics':1,'Medical imaging':2,'AI & data systems':3}
const plate=group=>`<div class="plate" aria-hidden="true" style="--panel:${panels[group]??0}"></div>`
function sourceLink(q){
  if(!q.source)return ''
  const repo=q.source==='repo'
  return `<a href="${repo?p.links.GitHub+'/'+q.id:q.source}">${repo?'GitHub':'Study protocol'} ${icon('up')}</a>`
}
function record(q){
  const n=String(p.projects.indexOf(q)+1).padStart(2,'0')
  return `<div class="record" id="work-${q.id}">
    <small>${n}</small>
    <div>
      <h4><a href="${url(q)}">${q.title} ${icon('up')}</a></h4>
      <p>${q.question}</p>
      <details>
        <summary><span>More details</span><span>Show less</span></summary>
        <p>${q.work} ${q.result}</p>
        <div class="sources"><a href="${url(q)}">Full case study ${icon('right')}</a>${sourceLink(q)}</div>
      </details>
    </div>
    <div class="meta">${q.field}<span> · </span>${q.year}</div>
  </div>`
}
page('/',p.name+' — '+p.role,p.intro,`
<link rel="preload" as="image" href="/core.webp">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:p.name,jobTitle:p.role,sameAs:Object.values(p.links)})}</script>
<a class="skip" href="#home">Skip to content</a>
<header><button id="menu" aria-controls="links" aria-expanded="false">Menu</button><nav id="links" aria-label="Main">${nav(false)}</nav></header>
<nav class="rail" aria-label="Chapters">${nav(true)}</nav>
<button id="motion" hidden aria-pressed="false"></button>
<main>
<section id="home"><div class="scene" id="landscape"></div><div class="copy">
${label(1)}<h1>${p.name.replace(' ','<br>')}<em>.</em></h1>
<div class="role">${p.role}</div><p>${p.intro}</p>
<div class="actions"><a href="#projects">Explore Projects ${icon('right')}</a>${cv}<a href="${p.links.GitHub}">GitHub ${icon('up')}</a></div>
</div><a class="scroll" href="#about">${icon('down')} Scroll to explore</a></section>
<section id="about"><div class="copy">${label(2)}<h2>Background</h2><p>${p.about}</p>
${map(['education','experience'],k=>`<h3>${k}</h3>${map(p[k],([date,title,place])=>`<div class="row"><small>${date}</small><div>${title}<aside>${place}</aside></div></div>`)}`)}
</div></section>
<section id="expertise"><div class="copy">${label(3)}<h2>Expertise</h2>
${map(Object.entries(p.skills),([k,v])=>`<div class="skill">${k}<aside>${v}</aside></div>`)}</div></section>
<section id="projects">
${map(groups,(group,i)=>`<div class="collection" id="topic-${i}">
${plate(group)}
<div class="catalog">
${i===0?`${label(4)}<h2>Projects <sup>${p.projects.length}</sup></h2>
<div class="topics">${map(groups,(name,n)=>`<a href="#topic-${n}">${name} ↓</a>`)}</div>`:''}
<h3>${group}</h3>
${map(p.projects.filter(q=>q.group===group),record)}
</div></div>`)}
</section>
<section id="research"><div>${label(5)}<h2>Research</h2>
${map(p.research,([status,title,summary,link],i)=>`<article><h3>${status}</h3><div><strong>${title}</strong><p>${summary}</p>${link?`<a href="${link}">${i?'Repository':'Preregistered protocol'} ${icon('up')}</a>`:''}</div></article>`)}</div></section>
<section id="contact"><div>${label(6)}<h2><span>Get in</span> <span>touch</span></h2><a class="email" href="mailto:${p.email}">${p.email}</a>
<div class="social">${map(Object.entries(p.links),([name,link])=>`<a href="${link}">${name} ${icon('up')}</a>`)}${cv}</div></div>
<a class="scroll" href="#home">Back to top ↑</a></section>
</main><script type="module" src="/world.js"></script>`)
p.projects.forEach((q,i)=>{
 const next=p.projects[(i+1)%p.projects.length]
 page(url(q),q.title+' — '+p.name,q.question,`
 <header class="case-header"><a href="/#work-${q.id}">← Projects</a></header>
 ${plate(q.group)}<main class="case"><div class="label">${q.field} <i></i> ${q.year}</div>
 <h1>${q.title}</h1><strong>${q.question}</strong>
 <h3>Implementation</h3><p>${q.work}</p><ol>${map(q.flow,item=>'<li>'+item+'</li>')}</ol>
 <h3>Evaluation</h3><p>${q.result}</p>
 <div class="social">${sourceLink(q)}<a href="${url(next)}">Next · ${next.title} →</a></div></main>`)
})
writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml':''))
if(origin)writeFileSync(out+'/sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${map(paths,path=>'<url><loc>'+origin+path+'</loc></url>')}</urlset>`)
