# Rick and Morty Manager

Proyecto final de React: SPA con autenticación (localStorage), tema claro/oscuro y CRUD de personajes sobre una copia local de la Rick and Morty API.

## Requisitos
- Node.js 20.19 o superior
- pnpm

## Ejecutar en local
```bash
pnpm install
pnpm add react-router-dom
pnpm dev
```
Abre `http://localhost:5173`.

## Compilar para producción
```bash
pnpm build
pnpm preview
```

## Estructura
```
src/
|-- components/   Navbar, ProtectedRoute, CharacterCard, CharacterForm
|-- context/      AuthContext, ThemeContext
|-- pages/        Home, Login, Register, Characters
|-- services/     api.js (fetch), storage.js (localStorage)
|-- App.jsx       Rutas
|-- main.jsx      Punto de entrada + providers
`-- index.css     Variables de tema y estilos
vercel.json       Reescritura de rutas para SPA en Vercel
```

## Desplegar en Vercel
1. `pnpm build` sin errores.
2. Subir a GitHub (`git init`, `git add .`, `git commit -m "Proyecto final React"`, `git branch -M main`, `git remote add origin ...`, `git push -u origin main`).
3. En Vercel: **Add New... > Project** → elegir repositorio → **Deploy**.
4. Probar registro, login, CRUD, tema, cerrar sesión y recargar `/characters`.

> Nota didáctica: usuarios, contraseñas y sesión se guardan en `localStorage` solo para este proyecto de aprendizaje. En una aplicación real, la autenticación y el cifrado de contraseñas los gestiona un backend.
