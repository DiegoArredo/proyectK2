# Plantilla 2: One-Page White-Label para Servicios y Reservas (Astro + Tailwind CSS)

Plantilla estática reutilizable de estética **moderna y alta confianza**, diseñada específicamente para negocios de **servicios profesionales, clínicas y oficios en Chile** que agendan horas o cotizan directamente por **WhatsApp**.

Incluye una demo completa (**Pulso Kine**, centro de kinesiología deportiva y rehabilitación en Providencia, Santiago) con métricas de respaldo, servicios estilo *Bento*, proceso en 3 pasos, testimonios y FAQ en 2 columnas.

---

## Rubros ideales para esta plantilla

- **Salud y bienestar:** kinesiología, odontología, psicología, nutrición, veterinarias, estética clínica.
- **Servicios profesionales:** estudios contables, abogados, arquitectos, consultoras, corretaje de propiedades.
- **Oficios y servicios técnicos:** climatización, electricidad, mantención de calderas, mecánica/detailing a domicilio.

> **Ventaja de adaptación rápida:** A diferencia de un catálogo de productos, las tarjetas de servicios usan íconos, duración, modalidad y puntos incluidos. Solo necesitas **2 fotos reales** (Hero + Estudio/Equipo) para adaptar todo el sitio a un nuevo cliente.

---

## Arquitectura

```text
src/
├── data/siteData.js             # 1. Única fuente de verdad (textos, servicios, reseñas, FAQ, WhatsApp)
├── styles/global.css            # 2. Colores de marca y fuentes (Tailwind CSS v4 @theme)
├── utils/whatsapp.js            # Helper seguro buildWhatsAppUrl(phone, message)
├── layouts/BaseLayout.astro     # HTML base, Google Fonts (Outfit + DM Sans), SEO y OpenGraph
├── components/
│   ├── Navbar.astro             # Barra fija, scroll suave, CTA y menú móvil
│   ├── Hero.astro               # Portada con tarjeta de respaldo y foto LCP (fetchpriority="high")
│   ├── TrustMetrics.astro       # 4 métricas de autoridad
│   ├── ServicesGrid.astro       # 6 servicios Bento con duración, bullets, valor y WhatsApp prellenado
│   ├── ProcessSteps.astro       # Cómo funciona en 3 pasos
│   ├── AboutStudio.astro        # Enfoque del equipo + foto + 3 credenciales
│   ├── Testimonials.astro       # 3 reseñas con calificación de estrellas accesible
│   ├── Faq.astro                # Layout 2 columnas + acordeón HTML nativo (<details>/<summary>)
│   ├── CtaBanner.astro          # Bloque de cierre de alto contraste
│   ├── Footer.astro             # Dirección, enlace a Google Maps, horarios y redes
│   └── WhatsAppFloat.astro      # Botón flotante accesible
└── pages/index.astro            # Ensambla layout + datos + componentes
```

---

## Comandos locales

Requisitos: **Node.js 22+**. *(En Windows PowerShell, usa `npm.cmd` si la política de scripts bloquea `npm.ps1`.)*

```bash
# Instalar dependencias
npm install

# Servidor local de desarrollo (http://localhost:4321)
npm run dev

# Compilar sitio estático en dist/
npm run build

# Previsualizar el resultado compilado
npm run preview
```

---

## Cómo adaptar esta plantilla a un cliente en menos de 15 minutos

1. **Edita `src/data/siteData.js` (8 min):**
   - `seo`: título, descripción, `ogImage` (`1200×630` para WhatsApp) y `siteUrl`.
   - `business`: nombre, rubro, WhatsApp chileno (`569XXXXXXXX`), dirección, `mapsUrl`, horarios y redes sociales (deja en `null` las que no use).
   - `hero` y `metrics`: propuesta principal, foto de portada, respaldo y 4 cifras de confianza.
   - `services`: actualiza los servicios, duración, modalidad, `features`, `price` (pon `null` si se cotiza caso a caso) y `highlighted: true` en el servicio estrella.
   - `processSteps`, `about`, `testimonials`, `faq` y `ctaBanner`: ajusta al rubro real del cliente.
2. **Cambia la identidad visual en `src/styles/global.css` (2 min):**
   - Modifica `--color-primary`, `--color-primary-hover`, `--color-secondary` y `--color-dark` dentro de `@theme`.
   - Actualiza `<meta name="theme-color" ...>` en `src/layouts/BaseLayout.astro` y el color del ícono en `public/favicon.svg`.
3. **Reemplaza las 2 fotografías (3 min):**
   - Cambia `hero.image` y `about.image` por fotos del cliente en `public/images/` (ideal `.webp` de ~120 KB) o URLs optimizadas.
4. **Compila y valida (2 min):**
   - Corre `npm run build` y revisa la vista móvil a `390px` en las DevTools del navegador.

---

## Cómo subir esta Plantilla 2 a un repositorio Git nuevo

Esta carpeta se entregó sin `.git/` para que puedas crear su propio repositorio privado independiente de la Plantilla 1:

```powershell
git init
git branch -M main
git add .
git commit -m "feat: inicializar plantilla 2 white-label de servicios y reservas (Astro 7 + Tailwind 4)"
git remote add origin https://github.com/TU-USUARIO/tu-nuevo-repo-plantilla-2.git
git push -u origin main
```

---

## Despliegue gratuito en Cloudflare (Workers o Pages)

Este proyecto ya viene preconfigurado con `.nvmrc` (Node 22), `wrangler.jsonc` (`assets.directory: "./dist"`) y CSS inline para desplegar sin fricción y con costo `$0` mensual.

### Opción A: Cloudflare Workers (Static Assets — interfaz nueva por defecto)
1. Sube tu repositorio a **GitHub** (o GitLab).
2. Entra a [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages → Create → Import a repository**.
3. Asegúrate de que `"name"` en `wrangler.jsonc` coincida exactamente con el nombre de tu Worker en Cloudflare.
4. En **Build configuration** usa:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
5. Haz clic en **Deploy**.

### Opción B: Cloudflare Pages
1. Conecta el repositorio en [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Configura:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Haz clic en **Save and Deploy**.

### Dominio propio `.cl` y HTTPS (recomendado)
- Agrega tu dominio en **Settings → Domains & Routes → Add Custom Domain**.
- En tu dominio en Cloudflare, activa **SSL/TLS → Edge Certificates → Always Use HTTPS**.
- Actualiza `seo.siteUrl` y `seo.ogImage` en `src/data/siteData.js`.
