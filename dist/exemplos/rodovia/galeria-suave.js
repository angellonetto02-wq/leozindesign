(()=>{
const photos=[
['motor','Motor na bancada','Mecânico de óculos de proteção trabalhando no motor'],
['sala','Área de serviço','Motos de diferentes estilos ao lado das bancadas'],
['bancada','Motos em manutenção','Motos desmontadas diante do painel de ferramentas'],
['entrada','Entrada da oficina','Vista da entrada com as motos alinhadas'],
['equipe','Equipe em ação','Mecânicos entre as motos e a bancada de trabalho']
]
const q=s=>document.querySelector(s),stage=q('.stage'),zoom=q('#zoom'),large=q('#zoom img'),play=q('#play'),gallery=q('#galeria')
let index=0,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,timer
const frames=[],buttons=[]
photos.forEach(([file,title,alt],i)=>{
 const img=new Image()
 img.loading='lazy';img.src=file+'.webp';img.alt=alt
 img.style.objectPosition=['center','center','50% 59%','center','50% 62%'][i]
 stage.insertBefore(img,stage.lastElementChild);frames.push(img)
 const button=document.createElement('button')
 button.setAttribute('aria-label','Foto '+(i+1)+' de 5, '+title)
 const thumb=img.cloneNode();thumb.alt=''
 button.append(thumb);button.onclick=()=>{auto=false;show(i)}
 q('.thumbs').append(button);buttons.push(button)
})
function schedule(){
 clearTimeout(timer)
 play.textContent=auto?'Pausar':'Reproduzir'
 if(auto&&visible&&!document.hidden&&!zoom.open)timer=setTimeout(()=>show(index+1),5500)
}
function show(n){
 index=(n+photos.length)%photos.length
 frames.forEach((img,i)=>{img.classList.toggle('active',i===index);img.setAttribute('aria-hidden',i!==index);buttons[i].setAttribute('aria-pressed',i===index)})
 const title=photos[index][1],count=(index+1)+' / '+photos.length
 q('#legenda').textContent=count+' · '+title
 if(zoom.open){
 const f=frames[index];large.src=f.src;large.alt=f.alt;large.style.filter=f.style.filter
 q('#tituloFoto').textContent=title;q('#numero').textContent=count
 }
 schedule()
}
play.onclick=()=>{auto=!auto;schedule()}
stage.onclick=()=>{zoom.showModal();show(index)}
q('#fechar').onclick=()=>zoom.close()
zoom.onclose=schedule
q('#antes').onclick=()=>show(index-1)
q('#depois').onclick=()=>show(index+1)
for(const el of [gallery,zoom]){
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();auto=false;show(index+(e.key==='ArrowLeft'?-1:1))}}
}
for(const el of [stage,large]){
 let start
 el.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 el.ontouchend=e=>{
 if(!start)return
 const t=e.changedTouches[0],dx=t.clientX-start.clientX
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(t.clientY-start.clientY)){
 if(e.cancelable)e.preventDefault()
 auto=false;show(index+(dx<0?1:-1))
 }
 start=null
 }
}
document.addEventListener('visibilitychange',schedule)
show(0)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.35}).observe(stage)
})()
