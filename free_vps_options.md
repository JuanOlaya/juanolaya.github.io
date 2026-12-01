# Free VPS & Hosting ($0) — Revisión de las 21 opciones

Fuente analizada: [freevps.surge.sh](https://freevps.surge.sh/) *(verificado en la fuente el 30 de noviembre de 2026)*.

> **Nota importante:** De las 21 opciones listadas en la página, **solo 2 son VPS reales 24/7 con acceso root e IP pública** (Oracle Cloud y Google Cloud `e2-micro`). El resto son entornos de desarrollo bajo demanda (*dev boxes*), plataformas PaaS/contenedores, hosting compartido o paneles para bots/Minecraft.

---

## Recomendaciones rápidas según tu objetivo

| Objetivo | Mejores opciones de esta lista | Por qué |
| :--- | :--- | :--- |
| **VPS real 24/7** (agentes, Docker, bots, SSH root) | **1. Oracle Cloud Always Free** | Hasta 2 OCPU Arm + 12 GB RAM y 200 GB de disco gratis permanente. |
| **Bot de Telegram / contenedor 24/7 sin administrar Linux** | **11. Northflank Sandbox** | Hasta \$20/mes en recursos y **no se duerme** (pide tarjeta solo para verificar). |
| **Webhook Telegram → GitHub Actions (0 €/mes)** | **13. Cloudflare Workers** | 100,000 peticiones/día gratis, ideal como puente ligero sin servidor. |
| **Máquina potente bajo demanda para agentes de IA** | **3. InstaBox** / **4. GitHub Codespaces** | InstaBox da 4 vCPU / 8 GiB con Docker, Node, Python y Go listos; Codespaces da 120 h/mes sin tarjeta. |
| **Bot pequeño en Node/Python sin tarjeta** | **14. Serv00** o **18. HidenCloud Free** | Serv00 da SSH + cron (512 MB RAM); HidenCloud da 3 GB RAM Arm64 (renovar cada semana). |

---

## Tabla comparativa general (las 21 opciones)

| # | Servicio | Categoría | Recursos gratis clave | ¿Tarjeta? | ¿24/7 real? | Principal limitación (*catch*) |
| :-: | :--- | :--- | :--- | :---: | :---: | :--- |
| 01 | [Oracle Cloud Always Free](https://www.oracle.com/cloud/free/) | VPS | 2 OCPU Arm + 12 GB RAM (o 2× AMD 1 GB), 200 GB disco | Sí (verificación) | **Sí** | Reclama VMs si CPU/red/RAM <20% por 7 días; no acepta tarjetas virtuales/prepago. |
| 02 | [Google Cloud e2-micro](https://cloud.google.com/free/docs/free-cloud-features) | VPS | 1 VM `e2-micro` (1 GB RAM), 30 GB disco | Sí | **Sí** | Solo 3 regiones de EE. UU.; solo 1 GB de tráfico saliente/mes gratis. |
| 03 | [InstaBox](https://instabox.sh/pricing) | Dev box | 4 vCPU, 8 GiB RAM, 20 GiB disco, 100 GiB tráfico/mes | No indicado | No | Se pausa tras 30 min inactivo; límite por sesión de 120–480 min. |
| 04 | [GitHub Codespaces](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) | Dev box | 120 h/mes (Free) / 180 h (Pro), 15 GB storage | **No** | No | Máquinas grandes gastan cuota más rápido; se suspende al quedar inactivo. |
| 05 | [Google Cloud Shell](https://cloud.google.com/shell/pricing) | Dev box | Debian VM, 5 GB `$HOME` persistente, 50 h/semana | No indicado | No | Solo interactivo; se borra tras 40 min inactivo; `$HOME` se borra tras 120 días sin uso. |
| 06 | [Fly.io](https://fly.io/docs/about/pricing/) | Contenedores | \$1 crédito sin tarjeta / \$5/mes con tarjeta, hasta 3 Machines | No / Sí | Parcial | Una Machine 24/7 (256 MB) cuesta ~\$2.19/mes, así que \$1 sin tarjeta no alcanza todo el mes. |
| 07 | [Render](https://render.com/docs/free) | Contenedores | Web service 512 MB RAM, 750 h/mes + Postgres/KV gratis | No indicado | No | Duerme tras 15 min sin tráfico (~1 min en despertar); disco efímero; Postgres expira en 30 días. |
| 08 | [Koyeb](https://www.koyeb.com/docs/reference/instances) | Contenedores | 1 instancia: 512 MB RAM, 0.1 vCPU, 2 GB SSD (EU/US) | No indicado | No | Solo web services (sin workers ni volúmenes); escala a cero tras 1 h sin tráfico. |
| 09 | [Railway](https://docs.railway.com/reference/pricing/free-trial) | Contenedores | \$1/mes crédito (+\$5 trial 30d), 3 servicios, 0.5 GB RAM | **No** | No | Duerme tras 5–10 min sin tráfico saliente; se detiene si se agota el \$1 mensual. |
| 10 | [Back4App Containers](https://www.back4app.com/pricing/container-as-a-service) | Contenedores | 0.25 CPU compartida, 256 MB RAM, 100 GB tráfico (USA) | **No** | Sí (básico) | Recursos muy pequeños (256 MB RAM); soporte solo por comunidad. |
| 11 | [Northflank Sandbox](https://northflank.com/pricing) | Contenedores | Hasta \$20/mes: 2 servicios, 2 jobs, 1 DB | Sí (verificación) | **Sí** | Requiere tarjeta para verificación anti-abuso (no cobra dentro de los límites gratis). |
| 12 | [Wasmer Edge](https://wasmer.io/pricing) | Contenedores | 150 GB/mes ancho de banda, 6 h CPU activas/mes | **No** | Serverless | Solo proyectos personales no comerciales (anuncios cuentan como comercial). |
| 13 | [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/) | Serverless | 100,000 req/día, 10 ms CPU/req, 128 MB RAM, 1 GB KV | No indicado | Serverless | No es un servidor Linux: sin SSH ni procesos largos. |
| 14 | [Serv00](https://www.serv00.com/) | Web & Shell | 3 GB SSD, 512 MB RAM, SSH, cron, 3 puertos, DBs (UE) | No indicado | Sí (compartido) | Cuenta compartida sin acceso root; sin SLA; soporte solo en foro. |
| 15 | [alwaysdata Free](https://www.alwaysdata.com/en/pricing/) | Web & Shell | 1 GB SSD, 256 MB RAM, ¼ CPU, backups 3 días | No indicado | Sí (compartido) | Muy pequeño; pensado para sitios/proyectos personales pequeños. |
| 16 | [Vortexa Cloud](https://admin.vortexa.cloud/products/discord-bots/free-nodejs-plan) | Bots | 256 MB RAM, 25% CPU, 2 GB disco (Node.js, Java, Lavalink) | No indicado | Sí (bot) | 1 bot por servidor; financiado con anuncios (bloqueadores de anuncios prohibidos). |
| 17 | [Weirdhost](https://weirdhost.xyz/) | Bots & Juegos | 4 GB RAM, 15 GB disco (Node.js, Python, Minecraft) | No indicado | Con renovación | Web/docs en coreano; renovación manual semanal (bots) o cada 24 h (Minecraft). |
| 18 | [HidenCloud Free](https://www.hidencloud.com/free-server) | Bots & Juegos | 2 cores Arm64, 3 GB RAM + 1.5 GB swap, 15 GB disco | No indicado | Con renovación | Requiere pulsar renovar cada semana en el panel; solo Arm64 (no binarios x86). |
| 19 | [HN Hosting](https://hnhost.net/) | Bots & Juegos | 2 GB RAM, 5 GB disco, 5 backups, 3 TB tráfico (Pterodactyl) | No indicado | Sí (sin SLA) | Web en chino; no garantizan persistencia de datos; cortes por mantenimiento. |
| 20 | [MCServerHost](https://www.mcserverhost.com/) | Juegos | 4 GB RAM, panel + SFTP (solo Minecraft) | **No** | No | Solo Minecraft; se duerme cuando no hay jugadores conectados. |
| 21 | [FreeMCHost](https://freemchost.com/) | Juegos | 0.75–1.5 vCPU, 448 MB–1 GB disco, RAM compartida | **No** | No | Solo Minecraft; suele tener cola de espera; plan mini requiere renovar cada 48 h. |

---

## Detalle por categoría

### 1. VPS reales (24/7, IP pública, root)
* **01. Oracle Cloud Always Free** — La opción más potente de toda la lista. Incluye hasta **2 OCPU + 12 GB RAM** en arquitectura Arm (`VM.Standard.A1.Flex`), hasta **2× `E2.1.Micro` (1 GB RAM)** en AMD, **200 GB** de disco total, 5 backups y 1 load balancer.
  * *Ojo:* pide tarjeta real (no prepago/virtual) para verificar identidad, y puede reclamar instancias ociosas (<20% CPU/red/RAM durante 7 días).
* **02. Google Cloud `e2-micro`** — 1 VM Linux siempre encendida con **30 GB** de disco estándar en `us-west1`, `us-central1` o `us-east1`.
  * *Ojo:* pide método de pago y solo incluye **1 GB/mes de tráfico saliente** (si pasas de 1 GB te facturan).

### 2. Dev boxes (entornos de desarrollo bajo demanda)
* **03. InstaBox** — Máquina Linux pensada para desarrollo y agentes de IA (**4 vCPU, 8 GiB RAM, 20 GiB disco, 100 GiB egress/mes**, Docker/Node/Python/Go preinstalados). Se lanza con `npx instabox@latest`, soporta `suspend`/`resume` guardando archivos, memoria y procesos. Se pausa tras 30 min inactivo.
* **04. GitHub Codespaces** — Contenedor de desarrollo conectado a tus repositorios (VS Code en navegador o vía `gh codespace ssh`). **120 h/mes** y **15 GB** gratis en cuentas personales sin tarjeta.
* **05. Google Cloud Shell** — VM Debian con **5 GB persistentes en `$HOME`** y **50 h/semana** (sesiones de hasta 12 h). Todo fuera de `$HOME` se borra al reiniciar y la VM muere tras ~40 min de inactividad.

### 3. Apps, contenedores y serverless
* **06. Fly.io** — Despliega contenedores Docker como micro-VMs. \$1 sin tarjeta o \$5/mes con tarjeta (hasta 3 Machines).
* **07. Render** — Servicios web de **512 MB RAM** (750 h/mes) desde Git/Docker. Se duerme tras 15 min sin tráfico.
* **08. Koyeb** — 1 servicio web gratis (**512 MB RAM, 0.1 vCPU, 2 GB SSD**) en Frankfurt o Washington D.C. Escala a cero tras 1 h.
* **09. Railway** — \$1/mes gratis sin tarjeta (más \$5 de prueba por 30 días), 1 proyecto con hasta 3 servicios y DBs en un clic. Duerme tras 5–10 min sin tráfico.
* **10. Back4App Containers** — Contenedores Docker desde GitHub sin tarjeta (**0.25 CPU, 256 MB RAM, 100 GB tráfico**).
* **11. Northflank Sandbox** — Hasta **\$20/mes** en recursos (2 servicios, 2 cron jobs, 1 base de datos) **sin dormirse**. Pide tarjeta solo para verificación.
* **12. Wasmer Edge** — Plan Hobby sin tarjeta (**150 GB/mes**, 6 h CPU activas/mes) para proyectos personales no comerciales.
* **13. Cloudflare Workers** — Código serverless en el edge (**100,000 req/día**, 10 ms CPU/req, 128 MB RAM, 1 GB KV). Excelente para webhooks y bots sin servidor.

### 4. Web & Shell (hosting compartido con SSH)
* **14. Serv00** — Hosting gratuito sin anuncios en la UE con **SSH, túneles SSH, cron, 3 puertos TCP/UDP, 3 GB SSD, 512 MB RAM** y bases de datos (MySQL/PostgreSQL/MongoDB). Sin root.
* **15. alwaysdata Free** — Plan personal gratuito de por vida (**1 GB SSD, 256 MB RAM, ¼ CPU**) con correo en dominio propio.

### 5. Bots & Game servers
* **16. Vortexa Cloud** — Planes gratuitos para bots de Discord (Node.js, Java, Lavalink; 256 MB RAM, 2 GB disco).
* **17. Weirdhost** — Host coreano con **4 GB RAM / 15 GB disco** para Python, Node.js o Minecraft; exige renovación manual (semanal para bots).
* **18. HidenCloud Free** — **2 cores Arm64, 3 GB RAM + 1.5 GB swap, 15 GB disco** para Node.js, Python, C# o Minecraft; exige pulsar renovar cada semana.
* **19. HN Hosting** — Panel Pterodactyl gratuito (**2 GB RAM, 5 GB disco**, Node.js/Python/Go/Java/Minecraft); sitio en chino y sin garantía de datos.
* **20. MCServerHost** y **21. FreeMCHost** — Exclusivos para servidores de Minecraft (no sirven para desarrollo general ni agentes).
