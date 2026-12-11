# Portfolio de Mariano Guerrero

Sitio personal de una sola página: presentación, índice de proyectos, sobre mí y
contacto. Diseño editorial en tonos cálidos, sin frameworks de UI ni fuentes externas.

- **Stack:** React 18 y CSS propio (`src/styles/portfolio.css`).
- **Contenido:** vive en `src/data/`, así que agregar un proyecto no toca componentes.

## Contenido editable

| Archivo | Qué cambia |
| --- | --- |
| `src/data/projects.js` | Lista de proyectos. Completá `live` con la URL pública para que aparezca el link "En vivo". |
| `src/data/profile.js` | Nombre, GitHub, y `email` / `linkedin` (mientras sean `null` no se muestran). |

## Desarrollo

```bash
npm install --legacy-peer-deps
npm start        # http://localhost:3000
npm test         # tests de la página
npm run build    # genera /build
```

## Publicar en AWS Amplify

El repo incluye `amplify.yml`.

1. En la consola de Amplify elegí **Host web app** y conectá GitHub.
2. Seleccioná este repositorio y la rama `master`.
3. Confirmá que detecta `amplify.yml` (salida `build`) y creá la app.

Es una página única sin rutas, así que no necesita reglas de reescritura.
No requiere variables de entorno ni secretos.
