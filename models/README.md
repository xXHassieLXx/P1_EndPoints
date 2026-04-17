# Models

Esta carpeta contiene la capa de datos de la aplicacion.

## Responsabilidad
- Representar y almacenar datos de cada recurso.
- Exponer operaciones CRUD basicas.
- No manejar reglas HTTP ni respuestas de Express.

## Archivos
- brands.js
- categories.js
- inventoryMovements.js
- products.js
- suppliers.js
- users.js

## Convenciones
- Exportar funciones con nombres claros: getAll, getById, create, update, deleteX.
- Recibir datos ya validados desde la capa services.
- Mantener la persistencia encapsulada (arreglo en memoria o BD).

## Flujo recomendado
routers -> services -> models
