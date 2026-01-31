# GitHub Issues Triage Dashboard

Mini **backoffice dashboard** para revisar, filtrar y analizar issues de cualquier repositorio público en GitHub usando la **GitHub REST API**.

Este proyecto está pensado como un **ejercicio real de frontend profesional**, no como una demo académica: arquitectura por features, estado en URL, paginación real, manejo completo de estados UI y una interfaz cuidada tipo producto.

---

## Overview

GitHub Issues Triage Dashboard permite:

* Seleccionar un repositorio (owner / repo)
* Listar issues con **paginación real**
* Abrir el **detalle del issue** con comentarios
* Mantener filtros y contexto al navegar (estado persistido en la URL)
* Alternar entre **Issues only** y **Issues + Pull Requests**

**Objetivo del proyecto:**
Demostrar experiencia real construyendo dashboards internos, con buenas prácticas de arquitectura, UX clara y decisiones técnicas justificadas.

---

## Demo

No hay demo pública por ahora.

### Run local

```bash
npm install
npm start
```

Luego abre:

```
http://localhost:4200
```

---

## Features

### MVP (implementado)

#### ✅ Repo Selector

* Input de owner / repo
* Presets para probar rápidamente
* Persistencia local del último repo usado

#### ✅ Issues List

* Tabla estilo backoffice
* Paginación real (`page`, `per_page`)
* Estados UI: loading / error / empty
* Toggle: **Issues only** vs **Issues + PRs**

#### ✅ Issue Detail

* Detalle del issue
* Lista de comentarios
* Botón Back sin perder contexto

#### ✅ Base técnica

* Estado en URL (query params)
* Tipado fuerte (`Issue`, `Label`, `Comment`)
* UI cuidada (estética iOS glass)
* Arquitectura por features

---

## Roadmap

* Filtros por `state` / `sort` / `labels`
* Search por título (debounced)
* Interceptor global de errores / loading
* Mejor lectura del header `Link` para paginación
* Dark mode (opcional)

---

## Tech Stack

* Angular 20 (standalone components)
* TypeScript
* RxJS
* Tailwind CSS v4
* GSAP (micro-interacciones)
* GitHub REST API

---

## Architecture

Estructura **package-by-feature**, pensada para escalar:

```
src/app
  shell/                     # layout global (header + footer)
  features/
    repo/
      pages/repo-selector/
      repo.routes.ts
    issues/
      data/
        issues.service.ts
        issues.models.ts
      pages/
        issues-list/
        issue-detail/
      issues.routes.ts
  shared/
    api/
      api-client.ts
```

### Flujo principal

```
Repo Selector
   ↓
Issues List  ── click ──>  Issue Detail
   ↑                         ↓
   └──────────── Back ───────┘
```

---

## API Notes

### Endpoints usados

**Listar issues**

```
GET /repos/{owner}/{repo}/issues
```

> Nota: este endpoint mezcla Issues + Pull Requests.

**Listar labels**

```
GET /repos/{owner}/{repo}/labels
```

**Obtener issue**

```
GET /repos/{owner}/{repo}/issues/{issue_number}
```

**Listar comentarios**

```
GET /repos/{owner}/{repo}/issues/{issue_number}/comments
```

### Rate limits

La GitHub API tiene límites de requests, especialmente sin token.
El proyecto soporta token **solo en local** para desarrollo.

---

## Decisiones Técnicas (Trade-offs)

### 1) Estado en URL (query params)

**Por qué:**

* Permite compartir links
* Mantiene estado al refrescar
* Navegación Back sin perder contexto

**Trade-off:**
Si se entra directo a un detail sin params, no hay contexto → se resuelve pasando los params explícitamente al navegar.

---

### 2) RxJS para estado + fetching

**Por qué:**

* Router params ya son streams
* `switchMap` cancela requests anteriores
* `startWith` facilita loading
* Patrón estándar en Angular profesional

**Por qué no Signals aquí:**
Signals son excelentes para estado local, pero RxJS es más natural para Router + HTTP.

---

### 3) Issues vs Pull Requests

GitHub mezcla ambos en `/issues`.

**Decisión:**
Agregar un toggle **Issues only / Issues + PRs** como haría un dashboard real de triage.

---

### 4) Arquitectura por features

Facilita:

* Escalabilidad
* Mantenimiento
* Trabajo en equipo

Evita carpetas genéricas tipo `components/` o `services/` sin contexto de negocio.

---

## What I Learned (para entrevistas)

* Diseñar dashboards con **estado persistente en URL**
* Manejar correctamente **loading / error / empty**
* Consumir APIs reales con edge cases (PRs mezclados)
* Aplicar RxJS de forma práctica (no académica)
* Construir UI cuidada, accesible y consistente
* Pensar en UX como producto, no solo como código

---

## Why this project?

Este proyecto demuestra:

* Experiencia real en Angular moderno
* Buen criterio arquitectónico
* Manejo de APIs externas
* UX limpia y profesional
* Código pensado para crecer

Es un proyecto de portfolio, pero construido con **mentalidad de producto real**.

---

© 2026 — Personal project showcase
Built with Angular 20, Tailwind v4 & GSAP
