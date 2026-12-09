import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCart } from '../src/cart.js';

const espresso = { id: 1, name: 'Espresso', price: 1.2 };
const filter = { id: 2, name: 'Café filtro', price: 2.35 };

test('empieza vacío', () => {
  const cart = createCart();
  assert.deepEqual(cart.getItems(), []);
  assert.equal(cart.totalUnits(), 0);
  assert.equal(cart.totalPrice(), 0);
});

test('añade un producto nuevo', () => {
  const cart = createCart();
  cart.add(espresso);
  assert.equal(cart.totalUnits(), 1);
  assert.deepEqual(cart.getItems(), [{ id: 1, name: 'Espresso', price: 1.2, units: 1 }]);
});

test('suma unidades del mismo producto', () => {
  const cart = createCart();
  cart.add(espresso);
  cart.add(espresso);
  cart.add(espresso, 3);
  assert.equal(cart.totalUnits(), 5);
  assert.equal(cart.getItems().length, 1);
});

test('calcula el total en euros', () => {
  const cart = createCart();
  cart.add(espresso, 2);
  cart.add(filter);
  assert.equal(cart.totalPrice(), 4.75);
});

test('redondea el total a céntimos', () => {
  const cart = createCart();
  cart.add({ id: 3, name: 'X', price: 0.1 }, 3);
  assert.equal(cart.totalPrice(), 0.3);
});

test('quita un producto', () => {
  const cart = createCart();
  cart.add(espresso);
  cart.add(filter);
  cart.remove(1);
  assert.equal(cart.totalUnits(), 1);
  assert.equal(cart.totalPrice(), 2.35);
});

test('vacía el carrito', () => {
  const cart = createCart();
  cart.add(espresso, 2);
  cart.add(filter);
  cart.clear();
  assert.equal(cart.totalUnits(), 0);
  assert.equal(cart.totalPrice(), 0);
});