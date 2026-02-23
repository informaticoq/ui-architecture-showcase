# 🏗️ Enterprise UI Architecture Showcase

🌍 *[Read in English](#english-version)* | 🇨🇱 *[Leer en Español](#versión-en-español)*

---

## 🇨🇱 Versión en Español

Una arquitectura de referencia orientada a producción, construida con **Next.js 16** y **React 19**. Este repositorio demuestra patrones avanzados de desarrollo frontend, diseño de interfaces escalables y compilación de código en el lado del cliente.

Este proyecto es un "Showcase" (demostración técnica) extraído de un entorno de producción real, diseñado para ilustrar la implementación de componentes complejos sin exponer la lógica de negocio ni las bases de datos subyacentes.

### ✨ Características Técnicas Destacadas

* **Renderizado Dinámico AST (Abstract Syntax Tree):** Implementación de `react-live` para analizar cadenas de texto (strings) con expresiones regulares, limpiar importaciones y renderizar componentes de React interactivos (incluyendo animaciones con Framer Motion) directamente en el navegador.
* **Sandpack Engine Integrado:** Uso de `@codesandbox/sandpack-react` para crear un entorno de ejecución de código seguro dentro de la aplicación.
* **Gestión de Estado y Seguridad Simulada:** Implementación de `Context API` para manejar la sesión del usuario, inyectando bloqueos condicionales en la UI (Paywalls/Locks) dependiendo del estado de autenticación.
* **Design Engineering (UI/UX):**
    * Manipulación directa de la API de **HTML5 Canvas** (`ctx`) integrando el ciclo de vida de React (`requestAnimationFrame`) para animaciones de fondo de alto rendimiento.
    * Sistema de diseño fuertemente tipado utilizando **Tailwind CSS**, variables CSS globales y soporte nativo para `Dark/Light Mode` con persistencia.
* **Optimización Next.js 16:** Uso de la carpeta `app` (App Router), optimización de fuentes (`next/font`), y estructuración de layouts complejos de manera modular.

### 🛠️ Stack Tecnológico

* **Framework:** Next.js 16.1 (App Router)
* **Core:** React 19, TypeScript
* **Estilos:** Tailwind CSS, clsx, tailwind-merge
* **Animaciones e Interactividad:** Framer Motion, HTML5 Canvas
* **Compilación en Cliente:** Sandpack, React Live, Babel Compiler
* **Iconografía:** Lucide React

### 🚀 Instalación y Ejecución Local

1. Clona el repositorio:
   \`\`\`bash
   git clone https://github.com/TU_USUARIO/uixtra-core.git
   \`\`\`
2. Instala las dependencias:
   \`\`\`bash
   npm install
   \`\`\`
3. Inicia el servidor de desarrollo:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

<br>

## 🇬🇧 English Version

A production-ready reference architecture built with **Next.js 16** and **React 19**. This repository demonstrates advanced frontend development patterns, scalable UI design, and client-side code compilation.

This project is a technical showcase extracted from a real-world production environment, designed to illustrate the implementation of complex components without exposing the underlying business logic or databases.

### ✨ Key Technical Features

* **Dynamic AST (Abstract Syntax Tree) Rendering:** Implementation of `react-live` to parse raw strings via Regex, strip imports, and render interactive React components (including Framer Motion animations) directly in the browser.
* **Integrated Sandpack Engine:** Usage of `@codesandbox/sandpack-react` to create a secure, in-browser code execution environment.
* **State Management & Simulated Security:** Implementation of `Context API` to handle user sessions, injecting conditional UI locks (Paywalls) based on authentication states.
* **Design Engineering (UI/UX):**
    * Direct manipulation of the **HTML5 Canvas** API (`ctx`) tied to React's lifecycle (`requestAnimationFrame`) for high-performance background animations.
    * Strongly typed design system using **Tailwind CSS**, global CSS variables, and native `Dark/Light Mode` support with persistence.
* **Next.js 16 Optimization:** Full leverage of the `app` directory (App Router), font optimization (`next/font`), and modular structuring of complex layouts.

### 🛠️ Tech Stack

* **Framework:** Next.js 16.1 (App Router)
* **Core:** React 19, TypeScript
* **Styling:** Tailwind CSS, clsx, tailwind-merge
* **Animations & Interactivity:** Framer Motion, HTML5 Canvas
* **Client Compilation:** Sandpack, React Live, Babel Compiler
* **Icons:** Lucide React

### 🚀 Local Setup

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/uixtra-core.git
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open [http://localhost:3000](http://localhost:3000) with your browser.