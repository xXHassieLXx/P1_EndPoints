# Routers

Esta carpeta contiene los endpoints HTTP de la API.

## Responsabilidad
- Definir rutas por recurso.
- Leer req.params, req.query y req.body.
- Llamar a la capa services para ejecutar la logica de negocio.
- Responder con codigos de estado y formato JSON.

## Archivos
- brands.js
- categories.js
- inventoryMovements.js
- products.js
- suppliers.js
- users.js

## Buenas practicas
- Mantener los routers delgados: evitar logica de negocio compleja aqui.
- Dejar validaciones, normalizaciones y reglas en services.
- Usar mensajes de error consistentes y codigos correctos (400, 404, 201, 200).

## Flujo recomendado
routers -> services -> models
