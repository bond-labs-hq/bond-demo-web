import { formatPrice } from './format.js';

const API = globalThis.BOND_DEMO_API ?? 'http://localhost:3000';

async function main() {
  const el = document.getElementById('catalogo');
  const products = await fetch(`${API}/api/products`).then((r) => r.json());
  el.innerHTML = products
    .map((p) => `<article class="card"><h2>${p.name}</h2><p class="price">${formatPrice(p.price)}</p></article>`)
    .join('');
}

main().catch(() => {
  document.getElementById('catalogo').textContent = 'No se pudo cargar el catálogo.';
});
