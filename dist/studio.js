const legacyAnchors = new Set(["#exemplos", "#plano", "#pedido", "#como-funciona", "#headline"]);
if (legacyAnchors.has(location.hash)) location.replace("sites/" + location.hash);

const art = document.querySelector(".hero-art");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let pendingFrame = 0;

function scheduleParallax() {
  if (reducedMotion.matches || pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    if (reducedMotion.matches) return;
    const pastTop = Math.max(0, -art.getBoundingClientRect().top);
    art.style.setProperty("--shift", Math.min(28, pastTop * 0.12) + "px");
  });
}
window.addEventListener("scroll", scheduleParallax, {passive:true});
scheduleParallax();

const form = document.querySelector("#quote");
const output = document.querySelector("#quote-text");
const status = document.querySelector("#quote-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const client = data.get("client").trim();
  const details = data.get("details").trim();
  if (!client || !details) {
    status.textContent = "Preencha o nome e os detalhes do projeto.";
    return;
  }
  output.value = ["Olá, Leonardo! Gostaria de pedir um orçamento.", "Nome ou marca: " + client, "Serviço: " + data.get("service"), "Projeto: " + details].join("\n");
  document.querySelector("#quote-result").hidden = false;
  status.textContent = "Mensagem pronta para copiar.";
  output.focus();
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Mensagem copiada.";
  } catch {
    output.focus();
    output.select();
    status.textContent = "Selecione a opção de copiar no seu dispositivo.";
  }
});

{
 const links = [...document.querySelectorAll('.pack-grid a')];
 const viewer = document.querySelector('#pack-view');
 const photo = viewer.querySelector('img');
 let active = 0, startX;
 function show(index) {
   active = (index + links.length) % links.length;
   photo.src = links[active].href;
   photo.alt = links[active].querySelector('img').alt;
   viewer.querySelector('span').textContent = (active+1)+' / '+links.length+' · '+photo.alt;
 }
 links.forEach((link,index) => link.onclick = event => {
   if(event.ctrlKey || event.metaKey || !viewer.showModal) return;
   event.preventDefault();
   show(index);
   viewer.showModal();
 });
 viewer.querySelector('[data-close]').onclick = () => viewer.close();
 viewer.querySelector('[data-prev]').onclick = () => show(active-1);
 viewer.querySelector('[data-next]').onclick = () => show(active+1);
 viewer.onkeydown = event => {
   if(event.key==='ArrowRight') show(active+1);
   if(event.key==='ArrowLeft') show(active-1);
 };
 photo.ontouchstart = e => startX = e.touches.length===1 ? e.touches[0].clientX : null;
 photo.ontouchend = e => {
   if(startX===null) return;
   const dx=e.changedTouches[0].clientX-startX;
   if(Math.abs(dx)>55) show(active+(dx<0?1:-1));
   startX=null;
 };
}
