(() => {
  const form = document.querySelector('#quote, #brief');
  if (!form) return;
  const result = document.querySelector('#quote-result');
  const preview = document.querySelector('#quote-text');
  const send = document.querySelector('#send-wa');
  const feedback = document.querySelector('#quote-status');
  const copy = document.querySelector('#copy');
  function updateLink() {
    const text = preview.value.trim();
    if (text) send.href = 'https://wa.me/5511989107423?text=' + encodeURIComponent(text);
    else send.removeAttribute('href');
    copy.disabled = !text;
    feedback.textContent = text ? 'Confirme o envio no WhatsApp.' : 'Digite uma mensagem para continuar.';
  }
  form.addEventListener('input', event => {
    if (event.target === preview) return updateLink();
    result.hidden = true;
    feedback.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!result.hidden) { if (send.href) window.location.assign(send.href); return; }
    const data = new FormData(form);
    const field = key => String(data.get(key) || '').trim();
    const studio = form.id === 'quote';
    if (studio ? !field('client') || !field('details') : !field('business')) {
      feedback.textContent = studio ? 'Preencha o nome e os detalhes do projeto.' : 'Informe o nome do negócio.';
      return;
    }
    preview.value = (studio ? [
      'Olá, Leonardo! Gostaria de pedir um orçamento.',
      'Nome ou marca: ' + field('client'),
      'Serviço: ' + field('service'),
      'Projeto: ' + field('details')
    ] : [
      'Olá, Leonardo! Quero saber mais sobre o site de R$ 497 da LEOZIN DESIGN.',
      'Meu negócio é ' + field('business') + (field('city') ? ' e fica em ' + field('city') : '') + '.',
      field('notes')
    ]).filter(Boolean).join('\n');
    result.hidden = false;
    updateLink();
    window.location.assign(send.href);
  });
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(preview.value.trim());
      feedback.textContent = 'Mensagem copiada.';
    } catch {
      preview.focus();
      preview.select();
      feedback.textContent = 'Texto selecionado. Use a opção de copiar do dispositivo.';
    }
  };
})();
