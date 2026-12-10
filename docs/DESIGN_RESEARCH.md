# Investigación de Diseño — Bycode Studio (4 Webs Independientes)

## 1. Herramientas utilizadas

1. **Inspo MCP** (`recommend`, `search_screens`): relevamiento de sitios reales en producción para estudios digitales/herramientas de desarrollo, salud privada, arquitectura/servicios profesionales y cafetería/gastronomía artesanal.
2. **UI UX Pro Max Skill** (datasets locales `.agents/skills/ui-ux-pro-max/data/`: `ui-reasoning.csv`, `colors.csv`, `typography.csv`, `stacks/astro.csv`): reglas de razonamiento UX, accesibilidad WCAG, paletas de contraste y arquitectura de islas Astro.
   - *Nota técnica:* Python no se encontraba instalado en el sistema (solo el alias de Microsoft Store) y, respetando la política de la skill de no instalar intérpretes en el SO, se consultaron directamente los datasets CSV oficiales de la skill mediante Node.js.
3. **Impeccable Skill** (`impeccable context`, `impeccable concept-seed`, `reference/new-work.md`, `reference/craft-floor.md`, `impeccable font-fetch`, `impeccable detect`): definición de `PRODUCT.md`, exploración de mundos visuales no convencionales (`seed:ada4ab6381ffe0e7`), eliminación de patrones de *AI Slop* (como eyebrows/kickers sobre encabezados, tarjetas uniformes repetitivas, fuentes sobreutilizadas como Space Grotesk/Inter-as-display/Playfair/Outfit) y descarga local de tipografías WOFF2.

---

## 2. Investigación y selección por sitio

### 2.1. Bycode Studio (`/`)
- **Referencias Inspo analizadas:** `furoweb-eu` (composición asimétrica editorial), `portalone-studio` (geometría técnica sobria), `geex-arts-com` (luminosidad arquitectónica con alto contraste tipográfico), `tympanus-net` y `glideapps-com` (claridad técnica en fondo claro).
- **Evidencia Inspo:** el 58% del sector cae en `grotesk-sans` con modo oscuro o azul genérico SaaS.
- **Aporte UI UX Pro Max (`B2B Service` + `Astro`):** claridad comercial sin jerga, foco en pruebas tangibles (casos/demos), islas `client:visible`, contraste alto, evitar gradientes púrpura/rosa genéricos y modo oscuro por defecto.
- **Aporte Impeccable (`concept-seed` + `craft-floor`):** rechazar el cliché "dark mode + neón + grid de 3 cards idénticas + eyebrow sobre H1". Adoptar la disciplina estructural de un **Taller de Ingeniería Editorial** con grilla técnica honesta, contraste fuerte y protagonismo real del mecanismo (presupuestador + demos reales).
- **Alternativas exploradas:**
  1. *Obsidiana técnica oscura con acento cian* — descartada por saturación en agencias genéricas de IA/dev.
  2. *Editorial monocromo crema + serif clásico* — descartada porque aleja la señal de ingeniería de software en producción.
  3. **Seleccionada — Papel técnico cálido (`#F5F4F0`) + Grafito profundo (`#111315`) + Azul Cobalto Plano (`#1543E0`)** con `Bricolage Grotesque` + `Onest`. Combina calidez humana (para clientes no técnicos) con precisión de ingeniería real, contrastando con bloques oscuros de grafito en la sección de autoridad SaaS (DoctorChart y Pointly) y el cierre.

### 2.2. Demo Salud (`/demos/salud`) — **Clínica Albor**
- **Concepto seleccionado:** Clínica privada de Odontología Integral y Medicina Preventiva (nombre ficticio ilustrativo: **Clínica Albor**).
- **Referencias Inspo analizadas:** `alliahealth-co` (serenidad clínica con tonos verde-azulado), `modernhealth-com` (claridad digital y estructura `split-studio`), `joindawn-com` (calidez luminosa con serif humano y sans legible), `instituteofhealth-com` (autoridad tranquila).
- **Aporte UI UX Pro Max (`Healthcare App`):** legibilidad prioritaria (>= 16px), estética calma y ética, cero colores neón, cero animaciones agresivas, privacidad primero (no pedir síntomas ni datos médicos sensibles).
- **Alternativas exploradas:**
  1. *Blanco clínico puro + celeste hospitalario* — descartada por fría y genérica.
  2. *Lavanda wellness* — descartada porque diluye la seriedad médica/odontológica.
  3. **Seleccionada — Alabastro mineral (`#F4F7F5`) + Pino Eucalipto profundo (`#0D5C52`) + Arena cálida (`#8E5B24`)** con `Source Serif 4` + `Lexend`. Genera calma, confianza inmediata y legibilidad sobresaliente (Lexend diseñada específicamente para lectura descansada).

### 2.3. Demo Servicios Profesionales (`/demos/profesional`) — **Estudio Surco**
- **Concepto seleccionado:** Estudio de Arquitectura y Diseño Espacial (nombre ficticio ilustrativo: **Estudio Surco**).
- **Referencias Inspo analizadas:** `big-dk` (claridad espacial y split-studio), `snohetta-com` (galería serena con acentos cálidos), `heatherwick-com` (sobriedad material en tonos oscuros y piedra), `herzogdemeuron-com` (orden suizo técnico), `exoape-com`.
- **Aporte Impeccable (`luxury-fashion-flagship` discipline):** la fotografía y la obra lideran desde el primer viewport; la interfaz retrocede a filetes limpios, tipografía monumental y detalles técnicos medidos.
- **Alternativas exploradas:**
  1. *Estudio jurídico azul marino clásico* — descartada por estética rígida poco diferenciada visualmente de B2B.
  2. *Consultora minimalista blanca* — demasiado cercana en luminosidad a Studio y Salud.
  3. **Seleccionada — Monografía Arquitectónica en Hormigón Oscuro (`#141312`) + Caliza natural (`#EBE7DF`) + Terracota de horno (`#B04923` / `#E27952`)** con `Bodoni Moda` + `Schibsted Grotesk` (reemplazando `Instrument Serif` tras el chequeo de Impeccable para evitar saturación tipográfica). Contrasta radicalmente con las otras tres webs mediante su presencia oscura editorial y galerías de proyectos explorables en diálogos nativos.

### 2.4. Demo Gastronomía y Comercio (`/demos/gastronomia`) — **Tostadero Bruma**
- **Concepto seleccionado:** Tostadero de Café de Especialidad y Panadería de Masa Madre (nombre ficticio ilustrativo: **Tostadero Bruma**).
- **Referencias Inspo analizadas:** `onyxcoffeelab-com` (sofisticación de tostadero), `goodeggs-com` (narrativa gastronómica cálida y apetitosa en tonos ocres/crema), `fellowproducts-com` (cerámica y madera), `hay-com` (luz mediterránea y orden limpio).
- **Aporte UI UX Pro Max (`Bakery/Cafe`):** horarios visibles desde el inicio, carta clara con filtros sin fricción, fotografías gastronómicas de alta calidad, paleta cálida y apetitosa.
- **Alternativas exploradas:**
  1. *Restaurante fine-dining totalmente negro* — descartada para no competir con la identidad oscura de Estudio Surco.
  2. *Fast-food rojo brillante* — descartada por agresiva y poco representativa del comercio gastronómico independiente actual.
  3. **Seleccionada — Pergamino de Avena (`#FBF5EC`) + Espresso Tostado (`#231710`) + Caramelo Quemado (`#9E3E14`) + Hoja Pistacho (`#2E4A33`)** con `Bitter` + `Karla`. Invita al apetito, hace brillar las fotos de café y laminados, y mantiene contraste AA impecable en precios y filtros.

---

## 3. Reglas transversales de refinamiento (Impeccable Craft Floor)
- Cero eyebrows/kickers sobre encabezados (`H1`/`H2` hablan por sí solos).
- Cero tarjetas uniformes repetidas como única estructura de página.
- Cero gradientes en texto, cero sombras `4px 4px 0` sin dirección neobrutalista, cero `backdrop-filter` repetido.
- Tipografías 100% autoalojadas en WOFF2 y aisladas por ruta.
- Selección de texto, foco visible, números tabulares (`tabular-nums`) y scrollbars personalizados por identidad.
- Esta documentación se actualizará en la Fase 5 con los hallazgos y correcciones de la crítica visual en navegador.
