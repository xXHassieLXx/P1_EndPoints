# Services

Esta carpeta contiene la logica de negocio de la API.

Estructura recomendada:
- routers: entrada/salida HTTP (req, res, status)
- services: validaciones y reglas de negocio
- models: acceso y persistencia de datos

Cada servicio exporta:
- getAll()
- getById(id)
- create(payload)
- update(id, payload)
- remove(id)

Convencion de respuestas del servicio:
- Exito: { ok: true, data: ... }
- Error: { ok: false, errorCode: "NOT_FOUND" | "VALIDATION_ERROR", ... }
