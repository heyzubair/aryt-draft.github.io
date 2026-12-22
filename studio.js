const $=s=>document.querySelector(s)
function renderVideos(list){
 $('#slots').replaceChildren()
 list.forEach(({category,title,file,poster,ratio},index)=>{
  const fig=document.createElement('figure')
  const box=document.createElement('div')
  box.className='screen'
  box.style.aspectRatio=ratio
  box.textContent='Empty slot'
  const caption=document.createElement('figcaption')
  caption.textContent=[category,title].filter(Boolean).join(' / ')
  const n=document.createElement('small')
  n.textContent='0'+(index+1)
  caption.append(n)
  fig.append(box,caption)
  $('#slots').append(fig)
  if(!file)return
  const v=document.createElement('video')
  v.controls=true
  v.playsInline=true
  v.preload='metadata'
  v.setAttribute('aria-label',title||category+' '+n.textContent)
  v.style.aspectRatio=ratio
  if(poster)v.poster=poster
  v.onloadedmetadata=()=>v.style.aspectRatio=v.videoWidth+'/'+v.videoHeight
  v.onerror=()=>{box.textContent='Video unavailable';v.replaceWith(box)}
  v.onplay=()=>document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()})
  box.replaceWith(v)
  v.src=file
 })
}
renderVideos(videos)

const motion=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:520px)')
const all=s=>[...document.querySelectorAll(s)]
const scenes=all('.scene'),steps=all('article'),links=all('.desk a')
const stage=$('.stage'),intro=$('.opening'),iris=$('.iris'),frame=$('.frame'),desk=$('.desk')
const photos=all('.frame img')
const format=$('.format')
// Optional service images. Leave blank to keep only the framing guides.
const serviceArt = ["", ""]
serviceArt.forEach((src,i)=>{if(src){const img=new Image();img.src=src;img.alt='';photos[i+1]=img;format.append(img)}})
const clamp=x=>Math.max(0,Math.min(x,1))
function ease(x){x=clamp(x);return x*x*(3-2*x)}
function setup(){
 for(const s of scenes){s.classList.remove('live');s.querySelector('img')?.remove()}
 if(motion.matches){
  frame.prepend(photos[0])
  stage.after($('#services'))
  draw()
 }else{
  intro.inert=false
  for(const el of [intro,iris,frame,...photos.filter(Boolean),desk,...all('h1 span,article,.signature,.endDot,header i')])el.removeAttribute('style')
  scenes[0].before($('#services'))
  scenes.forEach((s,i)=>photos[i] && s.prepend(photos[i].cloneNode()))
 }
}
function draw(){
 if(!motion.matches)return
 const w=stage.clientWidth,h=stage.clientHeight,narrow=w<=760
 const t=scrollY*4.2/($('.story').offsetHeight-h)
 $('header i').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
 // The opening period becomes the reveal point for the horizon.
 const phase=ease((t-.58)/.54)
 const active=t<.62?-1:t<1.9?0:t<3.01?1:2
 const wide=ease((t-1.52)/.37),vertical=ease((t-2.64)/.75)
 const dot=$('b').getBoundingClientRect()
 const x=dot.left+dot.width/2,y=dot.bottom-dot.height*.18-stage.getBoundingClientRect().top
 const radius=Math.hypot(Math.max(x,w-x),Math.max(y,h-y))
 frame.style.clipPath=phase===1?'none':'circle('+phase*radius+'px at '+x+'px '+y+'px)'
 intro.style.visibility=active<0?'visible':'hidden'
 intro.inert=active>=0
 intro.style.setProperty('--push',1+.055*phase)
 // Close the wide shot before the still and vertical framing studies.
 photos[0].style.visibility=active===0?'visible':'hidden'
 photos[0].style.opacity=1-wide
 photos[0].style.transform='scale('+(1+.09*ease(t/1.95))+')'
 frame.style.visibility=active<0?'hidden':'visible'
 frame.style.setProperty('--shade','.08')
 const size=Math.min(w*.66,h*(w<=1000?.39:.48))
 format.style.height=size+'px'
 format.style.width=size*(1-vertical*7/16)+'px'
 format.style.opacity=active>0?1:0
 format.style.transform='translate(-50%,-50%) scale('+(.8+.2*ease((t-1.9)/.37))+')'
 format.querySelectorAll('img').forEach(img=>img.hidden=img!==photos[active])
 scenes.forEach((s,i)=>s.classList.toggle('live',i===active))

 const probe=innerHeight*(narrow?.65:.5)
 const centres=steps.map(s=>s.getBoundingClientRect().top+s.offsetHeight/2)
 const index=probe<(centres[0]+centres[1])/2?0:probe<(centres[1]+centres[2])/2?1:2
 desk.style.setProperty('--count',-index+'em')
 desk.style.setProperty('--linepos',100*clamp((probe-centres[0])/(centres[2]-centres[0]))+'%')
 links.forEach((a,i)=>{a.toggleAttribute('data-current',i===index);steps[i].toggleAttribute("data-active",index===i)})
 const foot=$('footer').getBoundingClientRect()
 const end=ease((innerHeight-foot.top)/Math.min(innerHeight,foot.height))
 $('.signature').style.transform='translateY('+(1-end)*22+'%)'
 $('.endDot').style.transform='scale('+end+')'
}
let pending=false
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;draw()})}},{passive:true})
addEventListener('resize',draw)
motion.addEventListener('change',setup)
document.fonts.ready.then(draw)
setup()

