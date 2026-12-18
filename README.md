# Lecturas para Todos — Sistema de Gestión de Biblioteca

Aplicación web frontend desarrollada en **React (JavaScript)**. Permite visualizar los usuarios con sus libros prestados y consultar el catálogo de libros filtrado por género literario (máximo 10 libros por género), consumiendo un backend **mock** mediante **REST** y **GraphQL**.

## Alcance funcional

- **Acceso directo sin login:** el usuario ingresa directamente a la página principal (`/`).
- **Solo lectura:** el sistema está orientado exclusivamente a listar y visualizar información (sin operaciones de creación, modificación ni eliminación).
- **Usuarios y libros prestados (`/usuarios`):** muestra cada usuario junto con título, autor, ISBN, fecha de préstamo y fecha de devolución de los libros solicitados.
- **Catálogo por género (`/libros`):** permite filtrar por género literario mostrando un máximo de 10 libros por género, indicando copias disponibles, copias prestadas y los usuarios que tienen copias actualmente prestadas.

## Tecnologías utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (ES Modules), React 18, Tailwind CSS
- **Navegación y estado:** React Router DOM v6, Redux Toolkit + React Redux
- **Backend Mock (REST + GraphQL):** Mock Service Worker (MSW v2)
- **Pruebas Unitarias:** Jest + React Testing Library
- **Pruebas End-to-End:** Cypress + `@cypress/code-coverage` + `vite-plugin-istanbul`

## Contratos del Backend Mock (MSW)

Los datos se centralizan en `src/mocks/data.js` y `src/mocks/resolvers.js` para asegurar consistencia entre ambas APIs:

- **REST:**
  - `GET /api/users`: retorna la lista de usuarios y el detalle de sus préstamos (`title`, `author`, `isbn`, `loanDate`, `returnDate`).
- **GraphQL (`POST /graphql`):**
  - `query GetGenres`: retorna la lista de géneros literarios disponibles.
  - `query GetBooksByGenre($genre: String, $limit: Int)`: retorna hasta un máximo de 10 libros del género solicitado, con `availableCopies`, `loanedCopies` y `borrowers`.

## Estructura del proyecto

```text
TecaTodos/
├── cypress/
│   ├── e2e/                  # Pruebas End-to-End (navigation, books, users)
│   └── support/
├── public/
│   └── mockServiceWorker.js  # Service Worker de MSW
├── scripts/
│   └── run-e2e.mjs           # Ejecutor de servidor + Cypress + reporte de cobertura E2E
├── src/
│   ├── components/           # Layout, Navbar, BookCard, UserLoanCard, StatusMessage
│   ├── mocks/                # Datos mock, resolvers puros, handlers REST/GraphQL y tests
│   ├── pages/                # HomePage, BooksPage, UsersPage, NotFoundPage
│   ├── services/             # Clientes fetch REST y GraphQL
│   ├── store/                # Store Redux y slices (booksSlice, usersSlice)
│   ├── App.jsx               # Definición de rutas con React Router
│   └── main.jsx              # Inicialización de MSW y montaje de React
├── jest.config.cjs
├── cypress.config.js
├── vite.config.js
└── package.json
```

## Instrucciones de instalación y ejecución

### Requisitos previos
- Node.js 18 o superior (probado con Node 24)
- npm 9 o superior

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://127.0.0.1:5173`.

### 3. Compilar para producción
```bash
npm run build
```

### 4. Ejecutar pruebas unitarias con cobertura (Jest + RTL)
```bash
npm run test:coverage
```
Configurado con umbral mínimo global superior al 70%.

### 5. Ejecutar pruebas End-to-End con cobertura (Cypress)
```bash
npm run test:e2e:coverage
```
Levanta el servidor instrumentado con Istanbul, ejecuta todas las especificaciones en Cypress headless y genera el reporte de cobertura E2E en `coverage-e2e/` (umbral mínimo superior al 50%).
# TecaTodos
