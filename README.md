# Plataforma GovTech Neurodiversidad (MVP)

Demo inicial en HTML, CSS y JavaScript con soporte PWA.

## Estructura

- `index.html`: layout y navegación por módulos
- `styles.css`: estilos accesibles y responsivos
- `app.js`: inicialización general y carga de módulos
- `manifest.webmanifest`: configuración PWA
- `sw.js`: caché offline básico
- `modules/`: módulos funcionales del MVP
- `data/mock.json`: datos de prueba

## Ejecutar en VS Code

1. Abrir esta carpeta en VS Code.
2. Iniciar un servidor local (por ejemplo, con Live Server).
3. Abrir la URL local en navegador.

Alternativa con Python (si está instalado):

```bash
python -m http.server 5500
```

Luego abrir:

```text
http://localhost:5500
```

## Próximos pasos sugeridos

1. Reemplazar `data/mock.json` por backend (Supabase/Firebase).
2. Integrar ARASAAC por API o dataset local respetando CC BY-NC-SA.
3. Agregar login docente y persistencia real de bitácora.
4. Emitir certificados y trazabilidad de puntaje.
