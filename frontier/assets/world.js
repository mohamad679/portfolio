const menu=document.getElementById('menu')
const motion=document.getElementById('motion')
const scene=document.getElementById('landscape')
const sections=[...document.querySelectorAll('section')]
const anchors=document.querySelectorAll('nav a')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches
let active=-1
let frame=0

document.addEventListener('click',event=>{
  const open=menu.getAttribute('aria-expanded')==='true'
  menu.setAttribute('aria-expanded',String(event.target===menu && !open))
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    menu.setAttribute('aria-expanded','false')
    menu.focus()
  }
})
function update(){
  frame=0
  const i=sections.reduce((current,s,index)=>s.getBoundingClientRect().top<=innerHeight*.45?index:current,0)
  if(i!==active){
    active=i
    sections[i].classList.add('seen')
    for(const a of anchors){
      if(a.getAttribute('href')==='#'+sections[i].id)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
  }
  document.body.classList.toggle('scrolled',scrollY>45)
  scene.style.transform=paused || innerWidth<741?'':`translateY(${Math.min(innerHeight,scrollY)*.18}px)`
}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}
function setMotion(value){
  paused=value
  motion.hidden=false
  motion.textContent=paused?'Motion off':'Motion on'
  motion.setAttribute('aria-pressed',String(!paused))
  document.documentElement.classList.toggle('still',paused)
  schedule()
}
motion.addEventListener('click',()=>setMotion(!paused))
reduce.addEventListener('change',()=>setMotion(reduce.matches))
setMotion(paused)
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
