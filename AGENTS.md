# bond-demo-web

Instrucciones del proyecto para todos los agentes de código que lo usan (vía bond).
Las personales de cada uno van en su configuración global; aquí, solo lo de este repo.

## Qué es

Web de la tienda de café de demo de bond-orchestrator: HTML y JS sin build que lee el catálogo de bond-demo-api.

## Cómo se trabaja aquí

- Probar: `npm test` (node --test, sin dependencias)
- Arrancar: `npm start` (puerto 5173; la API en el 3000)

## Qué no hacer

- No añadir dependencias de npm: la demo funciona solo con Node 22.
