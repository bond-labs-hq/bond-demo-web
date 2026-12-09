---
id: "2026-12-09-carrito-del-catalogo-factory-createcart-en-src-cart-js-con-resumen-fijo"
title: "Carrito del catálogo: factory createCart en src/cart.js con resumen fijo"
status: "accepted"
date: "2026-12-09"
decided_by: "agent:pi/gru"
accepted_by: "Cada tarjeta lleva un botón «Añadir». Un resumen fijo abajo enseña las unidades y el total en euros (usar `formatPrice`). La lógica del carrito va en `src/cart.js` con tests."
accepted_via: "user"
supersedes: ""
superseded_by: ""
links:
  - "run: npm test (8/8 ok, node --test)"
  - "branch: feat/gh-bond-labs-hq-bond-demo-web-1"
  - "head: bcb4005"
---


## Context

La web del catálogo necesita comprar productos: botón «Añadir» por tarjeta y un resumen visible con unidades y total. El usuario pidió que la lógica del carrito viva en src/cart.js, con tests y el total formateado con formatPrice.

## Decision

El carrito se implementa como factory createCart() en src/cart.js (Map id → {id, name, price, units}) con add/remove/clear/getItems/totalUnits/totalPrice; el total se redondea a céntimos (Math.round(x*100)/100) para evitar errores de coma flotante. La UI (src/app.js + index.html) usa delegación de eventos y una barra fija inferior que se oculta con el carrito vacío; sin dependencias npm.
