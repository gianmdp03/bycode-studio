# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript, Preact (solo isla del presupuestador), Cloudflare Workers Static Assets, Playwright + Node native test runner.

## Users

- **Sitio principal (`/`):** Emprendedores, profesionales independientes, consultorios, comercios, restaurantes y PyMEs en Argentina (y habla hispana) que necesitan un sitio web, tienda o sistema a medida. La mayoría no tiene conocimientos técnicos avanzados y evalúa confianza, claridad, ejemplos concretos y una referencia inicial de inversión antes de consultar por WhatsApp.
- **Demo Salud (`/demos/salud`):** Pacientes buscando un consultorio o clínica privada confiable y fácil para pedir turnos.
- **Demo Servicios Profesionales (`/demos/profesional`):** Clientes evaluando un estudio profesional de alto valor (proyectos, criterio, contacto).
- **Demo Gastronomía (`/demos/gastronomia`):** Comensales/clientes explorando un menú interactivo con categorías, precios ilustrativos y reservas/consultas.

## Product Purpose

Bycode Studio (`https://studio.bycode.com.ar`) es la unidad comercial independiente de **Bycode Software** (`https://bycode.com.ar`) dedicada al desarrollo web, aplicaciones y sistemas personalizados. El objetivo comercial principal es generar consultas calificadas por WhatsApp demostrando calidad real a través de la propia web, tres demos navegables con identidades completamente independientes y un presupuestador interactivo transparente.

## Positioning

No somos una agencia de plantillas ni freelancers genéricos: somos un equipo argentino de ingeniería de software que construye y opera productos SaaS propios en producción (**DoctorChart** y **Pointly**), trasladando ese estándar técnico y de diseño a proyectos a medida.

## Operating Context

- Idioma principal: español argentino con voseo natural y profesional. Arquitectura preparada para incorporar inglés a futuro sin exponer un selector inactivo.
- Generación 100% estática (`output: 'static'`, sin backend ni base de datos), desplegable manualmente por el propietario en Cloudflare Workers Static Assets (`dist/`).
- Conversión directa vía WhatsApp (`https://wa.me/...`) con fallback accesible de copia del mensaje cuando el número comercial aún no fue configurado.

## Capabilities and Constraints

- Cuatro rutas principales obligatorias sin trailing slash (`/`, `/demos/salud`, `/demos/profesional`, `/demos/gastronomia`) más página `404`.
- Presupuestador interactivo en isla Preact (`client:visible`), configuración centralizada en `src/config/pricing.ts` y `src/config/site.ts`.
- Precios ilustrativos con bandera de aprobación comercial (`isApproved: false` hasta confirmación del propietario).
- Las demos llevan `noindex, follow`, están excluidas del sitemap y aclaran discretamente que son demostraciones interactivas creadas por Bycode Studio con consultas simuladas.
- Restricciones de rendimiento: solo animar `transform` y `opacity`, scroll nativo sin hijacking, cero WebGL/canvas decorativo, fuentes locales optimizadas y aisladas por ruta, presupuestos estrictos de JS/CSS/imágenes, objetivo Lighthouse Mobile 95–100.
- Veracidad estricta: cero clientes, premios, testimonios reales, matrículas médicas, estadísticas ni URLs de SaaS inventados.

## Brand Commitments

- Nombre comercial: **Bycode Studio** (unidad de **Bycode Software**, https://bycode.com.ar).
- Productos SaaS propios en producción verificados por el brief: **DoctorChart** y **Pointly**.
- Sin paleta, tipografía ni layout predeterminado: libertad creativa total guiada por Inspo MCP, UI UX Pro Max e Impeccable, logrando cuatro identidades visuales genuinamente distintas.
- **Nota de modo autónomo:** Todo el producto y sus decisiones creativas fueron delegados explícitamente por el propietario en el Master Prompt para ejecutarse de principio a fin sin pausas de aprobación intermedia.

## Evidence on Hand

- Confirmado por el propietario: nombre comercial, dominio (`https://studio.bycode.com.ar`), sitio corporativo (`https://bycode.com.ar`), existencia en producción de DoctorChart y Pointly, rangos ilustrativos base del presupuestador.
- Pendiente de configuración/aprobación del propietario (centralizado en `src/config/site.ts` y `src/config/pricing.ts`): número definitivo de WhatsApp comercial, aprobación final de precios y eventual tasa USD/ARS, datos legales si correspondieran.

## Product Principles

1. **Demostrar antes que prometer:** la calidad del propio sitio y las tres demos navegables prueban nuestra ingeniería mejor que cualquier eslogan.
2. **Claridad comercial sin jerga:** hablar de beneficios de negocio en español argentino natural, sin exigir conocimientos técnicos al visitante.
3. **Cuatro mundos visuales auténticos:** cada web (Studio, Salud, Profesional, Gastronomía) posee identidad, voz, sistema cromático y composición propios.
4. **Velocidad y accesibilidad como estándar:** generación estática, hidratación mínima, WCAG 2.2 AA y mejora progresiva real sin JavaScript.
5. **Transparencia radical:** separar claramente hechos verificados, valores ilustrativos y datos comerciales pendientes de aprobación.

## Accessibility & Inclusion

- Objetivo WCAG 2.2 AA en las cuatro webs: contraste >= 4.5:1 (texto normal) y >= 3:1 (texto grande/UI), navegación por teclado completa, skip links, foco visible, `prefers-reduced-motion`, semántica HTML nativa y mejora progresiva sin JS.
