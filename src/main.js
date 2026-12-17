import "./style.css";
import { offer } from "./offer.js";

const $ = (id) => document.getElementById(id);
const put = (id, value) => { $(id).textContent = value; };
const isHttps = (value) => {
  try { return new URL(value).protocol === "https:"; }
  catch { return false; }
};
const priceValid = Number.isSafeInteger(offer.priceCents) && offer.priceCents > 0;
const ready = offer.preview === false && priceValid && isHttps(offer.checkoutUrl) && isHttps(offer.declineUrl);

document.title = offer.productName + " | Oferta complementar";
["brand", "headline", "subtitle", "productName", "description"].forEach((key) => put(key, offer[key]));
put("mockupTitle", offer.productName);
put("price", priceValid ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(offer.priceCents / 100) : "Preço a definir");

for (const benefit of offer.benefits) {
  const li = document.createElement("li");
  const check = document.createElement("span");
  check.className = "check";
  check.setAttribute("aria-hidden", "true");
  check.textContent = "✓";
  li.append(check, document.createTextNode(benefit));
  $("benefits").append(li);
}

if (offer.imageUrl) {
  const image = $("productImage");
  image.addEventListener("load", () => {
    image.hidden = false;
    $("placeholder").hidden = true;
    $("imageCaption").hidden = true;
  });
  image.alt = offer.imageAlt;
  image.src = offer.imageUrl;
}

$("previewBanner").hidden = ready;
if (!offer.preview && !ready) {
  put("previewBanner", "Modo demonstração — configure o valor e os dois links HTTPS antes de publicar.");
}

function selectOffer(accepted) {
  if (ready) {
    window.location.assign(accepted ? offer.checkoutUrl : offer.declineUrl);
    return;
  }
  put("status", accepted ? "Aceite registrado apenas para demonstração. Nenhuma cobrança foi realizada." : "Oferta recusada na demonstração. Nenhuma cobrança foi realizada.");
  $("status").hidden = false;
}
$("accept").addEventListener("click", () => selectOffer(true));
$("decline").addEventListener("click", () => selectOffer(false));
