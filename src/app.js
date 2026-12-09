import { formatPrice } from './format.js';
import { createCart } from './cart.js';

const API = globalThis.BOND_DEMO_API ?? 'http://localhost:3000';

async function main() {
  const el = document.getElementById('catalogo');
  const products = await fetch(`${API}/api/products`).then((r) => r.json());
  el.innerHTML = products
    .map(
      (p) =>
        `<article class="card"><h2>${p.name}</h2><p class="price">${formatPrice(
          p.price,
        )}</p><button type="button" data-add="${p.id}">Añadir</button></article>`,
    )
    .join('');

  const cart = createCart();
  const byId = new Map(products.map((p) => [p.id, p]));
  const summary = document.getElementById('resumen');
  const unitsEl = summary.querySelector('[data-units]');
  const totalEl = summary.querySelector('[data-total]');

  function render() {
    const units = cart.totalUnits();
    unitsEl.textContent = String(units);
    totalEl.textContent = formatPrice(cart.totalPrice());
    summary.hidden = units === 0;
  }

  el.addEventListener('click', (event) => {
    const id = event.target.dataset.add;
    if (id === undefined) return;
    cart.add(byId.get(Number(id)));
    render();
  });

  render();
}

main().catch(() => {
  document.getElementById('catalogo').textContent = 'No se pudo cargar el catálogo.';
});