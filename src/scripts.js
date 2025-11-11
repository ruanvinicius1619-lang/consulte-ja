const btn = document.getElementById("searchBtn");
const input = document.getElementById("barcode");
const result = document.getElementById("result");
const statusEl = document.getElementById("status");

window.addEventListener("load", () => input.focus());
window.addEventListener("click", () => input.focus());

async function search(code) {
  const barcode = code || input.value.trim();
  if (!barcode) {
    statusEl.textContent = " Digite ou leia um código de barras.";
    input.focus();
    return;
  }

  statusEl.textContent = " Consultando produto...";
  result.innerHTML = "";

  try {
    const res = await fetch(`/api/product/${barcode}`);
    if (!res.ok) {
      result.innerHTML = `<p>Produto não encontrado </p>`;
      statusEl.textContent = "Pronto para nova leitura.";
      input.value = "";
      input.focus();
      return;
    }

    const product = await res.json();

    result.innerHTML = `
      <div class="product-row">
        <img src="${product.image}" alt="${product.name}" class="product-img"/>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <strong>${product.price}</strong>
        </div>
      </div>
    `;
    statusEl.textContent = "Produto encontrado!";
    input.value = "";
    input.focus();
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Erro ao consultar a API.";
  }
}

btn.addEventListener("click", () => search());

input.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    search(input.value.trim());
  }
});
