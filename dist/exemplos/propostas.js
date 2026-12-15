const $=q=>document.querySelector(q);
const modal=$('dialog'), form=$('form');
document.querySelectorAll('article button').forEach((btn,i)=>{
 btn.onclick=()=>{
  const pic=btn.querySelector('img');
  modal.querySelector('img').src=pic.src;
  modal.querySelector('img').alt=pic.alt;
  modal.querySelector('h3').textContent=btn.querySelector('h3').textContent;
  modal.querySelector('p').textContent=btn.dataset.detail;
  modal.querySelector('a').onclick=e=>{ e.preventDefault();
    form.querySelector('select').selectedIndex=i;
    form.dispatchEvent(new Event('input'));
    modal.close();
    document.getElementById('guia').scrollIntoView();
  };
  modal.showModal();
 };
});
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const out=$('output');
function compose(){
 const [a,b,c]=Array.from(form.querySelectorAll('select,input,textarea'),el=>el.value.trim());
 if(document.body.className==='lili')return 'Olá, Lili! Gostaria de consultar horários e valores para '+a.toLowerCase()+'. Meu pet é '+b.toLowerCase()+'.'+(c?' Observações: '+c:'');
 if(document.body.className==='jh')return 'Olá, Jucilaine! Quero conversar sobre um projeto para '+a.toLowerCase()+'. Minha prioridade é '+b.toLowerCase()+'.'+(c?' Detalhes: '+c:'');
 return 'Olá! Procuro um look para '+a.toLowerCase()+' em tons '+b.toLowerCase()+(c?', tamanho '+c:'')+'. Quais peças vocês têm na loja e quanto custam?';
}
function refresh(){
 out.textContent=compose();
 if($('#wa'))$('#wa').href='https://wa.me/5515997962112?text='+encodeURIComponent(out.textContent);
 if($('#copy'))$('#copy').textContent='Copiar mensagem';
}
form.oninput=refresh;form.onsubmit=e=>e.preventDefault();refresh();
if($('#copy'))$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(out.textContent);$('#copy').textContent='Mensagem copiada'}
 catch{const range=document.createRange();range.selectNodeContents(out);getSelection().removeAllRanges();getSelection().addRange(range);$('#copy').textContent='Texto selecionado para copiar'}
};
