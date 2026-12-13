import {readFileSync,existsSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import './build.mjs'
const read=path=>readFileSync('../out/'+path,'utf8')
const home=read('index.html')
assert.equal(home.match(/<section /g).length,6)
assert.equal(home.match(/aria-label="Main"/g).length,1)
const projects=JSON.parse(readFileSync('profile.json','utf8')).projects
for(const project of projects){
  const route='projects/'+project.id.toLowerCase()+'/'
  assert(home.includes('href="/'+route+'"'))
  const detail=read(route+'index.html')
  assert(detail.includes(project.result))
  assert(home.includes(project.work))
  if(project.source)assert(detail.includes(project.source==='repo'?'github.com/mohamad679/'+project.id:project.source))
  else assert(!detail.includes('github.com/'))
}
for(const [,target] of home.matchAll(/(?:href|src)="(.*?)"/g)){
  if(target.startsWith('#'))assert(home.includes('id="'+target.slice(1)+'"'))
  else if(target.startsWith('/'))assert(existsSync('../out'+target.split('#')[0]),target)
}
assert(read('asgari.pdf').startsWith('%PDF'))
console.log('Verified six chapters, navigation, CV and '+projects.length+' case studies.')
