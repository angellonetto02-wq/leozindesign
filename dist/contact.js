const whatsapp = "";
const form = document.querySelector("#brief");
const feedback = document.querySelector("#feedback");
const messageField = document.querySelector("#message");
if (whatsapp) document.querySelector("#submit").textContent = "Continuar no WhatsApp";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const business = fields.get("business").trim();
  const city = fields.get("city").trim();
  const notes = fields.get("notes").trim();
  if (!business) {
    feedback.textContent = "Informe o nome do negócio.";
    form.elements.business.focus();
    return;
  }
  const lines = [
    "Olá, Leonardo! Quero saber mais sobre o site de R$ 497 da LEOZIN DESIGN.",
    "Meu negócio é " + business + (city ? " e fica em " + city : "") + ".",
    notes
  ];
  const message = lines.filter(Boolean).join("\n");
  if (whatsapp) {
    window.location.href = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message);
    return;
  }
  messageField.hidden = false;
  messageField.value = message;
  messageField.focus();
  messageField.select();
  feedback.textContent = "Mensagem pronta para copiar e enviar ao Leonardo.";
});
