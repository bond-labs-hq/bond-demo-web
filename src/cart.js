// Lógica del carrito de la tienda.
// Un carrito es un mapa id -> { id, name, price, units }.
export function createCart() {
  const items = new Map();

  return {
    add(product, units = 1) {
      const existing = items.get(product.id);
      if (existing) {
        existing.units += units;
      } else {
        items.set(product.id, { id: product.id, name: product.name, price: product.price, units });
      }
    },
    remove(id) {
      items.delete(id);
    },
    clear() {
      items.clear();
    },
    getItems() {
      return [...items.values()];
    },
    totalUnits() {
      let units = 0;
      for (const item of items.values()) units += item.units;
      return units;
    },
    totalPrice() {
      let total = 0;
      for (const item of items.values()) total += item.price * item.units;
      return Math.round(total * 100) / 100;
    },
  };
}