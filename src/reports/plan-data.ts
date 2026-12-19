
export type Lang = "es" | "en";
export type StageFilter = "all" | "live" | "next" | "national" | "global";
export type OwnerFilter = "all" | "888" | "rafael" | "mario";
export type Tone = "success" | "warning" | "danger";

export interface PillarItem {
  id: string;
  stage: Exclude<StageFilter, "all">;
  owner: Exclude<OwnerFilter, "all">;
  areaEs: string;
  areaEn: string;
  titleEs: string;
  titleEn: string;
  detailEs: string;
  detailEn: string;
  benchmarkEs: string;
  benchmarkEn: string;
}

export interface ResponsibilityItem {
  id: string;
  owner: Exclude<OwnerFilter, "all">;
  stage: Exclude<StageFilter, "all">;
  titleEs: string;
  titleEn: string;
  detailEs: string;
  detailEn: string;
  metaEs: string;
  metaEn: string;
}

export const GROWTH_POINTS_ES = [
  { label: "Hoy abiertas (Dic 2026)", value: 20, display: "20" },
  { label: "Con próximas aperturas", value: 23, display: "23" },
  { label: "Meta mitad 2027", value: 28, display: "28" },
  { label: "Meta fin 2027", value: 35, display: "35+" },
];

export const GROWTH_POINTS_EN = [
  { label: "Open today (Dec 2026)", value: 20, display: "20" },
  { label: "With coming soon", value: 23, display: "23" },
  { label: "Mid-2027 target", value: 28, display: "28" },
  { label: "End-2027 target", value: 35, display: "35+" },
];

export const LIVE_CHECKLIST_ES = [
  {
    text: "Angeles OS y sitio público activos en Vercel con control de calidad automatizado antes y después de cada cambio",
    done: true,
    meta: "Verificado en producción",
  },
  {
    text: "Resiliencia en tienda: cola sin conexión en las tabletas para pedidos en mostrador con alertas claras de reintento o descarte",
    done: true,
    meta: "Cero ventas perdidas por Wi-Fi",
  },
  {
    text: "Autenticación de personal en rutas de inventario, agotados, documentos y pedidos",
    done: true,
    meta: "Bloqueo de accesos no autorizados",
  },
  {
    text: "Bloqueo automático tras 5 intentos fallidos en contraseñas y PINs, más botón de ojo para ver la contraseña al escribir",
    done: true,
    meta: "Seguridad + facilidad en iPad",
  },
  {
    text: "Verificaciones automáticas programadas con comparación segura en tiempo constante",
    done: true,
    meta: "Protección de tareas automáticas",
  },
  {
    text: "Respaldos diarios automatizados de la base de datos fuera del servidor principal",
    done: true,
    meta: "Continuidad operativa",
  },
];

export const LIVE_CHECKLIST_EN = [
  {
    text: "Angeles OS and public site live on Vercel with automated pre- and post-change QC on every release",
    done: true,
    meta: "Verified in production",
  },
  {
    text: "Store-floor resilience: offline walk-in order queue on tablets with clear retry or discard alerts",
    done: true,
    meta: "Zero sales lost to Wi-Fi drops",
  },
  {
    text: "Staff authentication enforced across inventory, sold-out, document, and order endpoints",
    done: true,
    meta: "Blocks unauthorized API access",
  },
  {
    text: "Automatic 5-attempt lockout on passwords and PINs plus show-password eye toggle across sign-in screens",
    done: true,
    meta: "Security + fast iPad login",
  },
  {
    text: "Scheduled background checks protected with timing-safe secret verification",
    done: true,
    meta: "Hardened automation",
  },
  {
    text: "Daily automated off-site database backups",
    done: true,
    meta: "Operational continuity",
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: "db-scale",
    stage: "next",
    owner: "rafael",
    areaEs: "Base de Datos y Horas Pico",
    areaEn: "Database & Peak-Rush Scale",
    titleEs: "Subir Supabase de plan gratuito a producción dedicada con PITR y monitoreo",
    titleEn: "Upgrade live Supabase from free tier to dedicated production with PITR and monitoring",
    detailEs:
      "Migrar la base de datos en vivo a un plan de producción con recuperación punto en el tiempo (PITR), conmutación por error automática y alertas de disponibilidad para que 35+ tiendas en domingo pico nunca se frenen ni toquen límites gratuitos.",
    detailEn:
      "Move the live Carnitas Supabase database off the free tier to a dedicated production plan with Point-in-Time Recovery (PITR), automated failover, and uptime monitoring so 35+ stores hitting Sunday rush never slow down or hit free-tier caps.",
    benchmarkEs: "Nivel Domino's AnyWare / McDonald's",
    benchmarkEn: "Domino's AnyWare / McDonald's tier",
  },
  {
    id: "multi-region",
    stage: "national",
    owner: "888",
    areaEs: "Infraestructura Nacional",
    areaEn: "National Edge & Database",
    titleEs: "Arquitectura multi-región con réplicas de lectura y alta disponibilidad",
    titleEn: "Multi-region edge + read replicas with zero single-region bottleneck",
    detailEs:
      "Distribución en el borde nacional combinada con réplicas de lectura y conmutación automática para soportar tiendas desde California y Nevada hasta Texas, Illinois y la Costa Este con tiempos de respuesta rápidos.",
    detailEn:
      "National edge delivery paired with database read replicas and high-availability failover so stores from California and Nevada to Texas, Illinois, and the East Coast stay fast under national load.",
    benchmarkEs: "Estándar Pizza Hut / Domino's nacional",
    benchmarkEn: "Pizza Hut / Domino's national standard",
  },
  {
    id: "ipad-mdm",
    stage: "next",
    owner: "888",
    areaEs: "Flota de iPads (Tiendas #23–#35+)",
    areaEn: "Store iPad Fleet (Stores #23–#35+)",
    titleEs: "Salir de iCloud compartido hacia Apple Business Manager + MDM por tienda",
    titleEn: "Move off shared iCloud to Apple Business Manager + per-store MDM",
    detailEs:
      "Rotar credenciales heredadas, apagar sincronización compartida de Fotos y Mensajes, asignar Apple IDs administrados por tienda y modo quiosco de una sola app para que abrir cada tienda nueva tome un checklist repetible de 10 minutos.",
    detailEn:
      "Rotate legacy credentials, turn off shared Photos and Messages sync, assign per-store managed Apple IDs, and enable single-app kiosk mode so every new store tablet setup becomes a repeatable 10-minute checklist.",
    benchmarkEs: "Despliegue repetible de cadena grande",
    benchmarkEn: "Repeatable enterprise chain rollout",
  },
  {
    id: "franchise-governance",
    stage: "national",
    owner: "888",
    areaEs: "Gobernanza Multi-Unidad",
    areaEn: "Multi-Unit & Franchise Governance",
    titleEs: "Permisos por región y tienda, más menú centralizado con ajustes locales",
    titleEn: "Role-based regional/store permissions and centralized menu governance",
    detailEs:
      "Control central del catálogo, recetas y precios base desde oficina matriz, con permisos por región o tienda para ajustes locales de impuestos, horarios y disponibilidad sin perder consistencia de marca.",
    detailEn:
      "Centralized control of core menu, pricing, and brand standards with regional and store-level permissions for local tax rates, hours, and stock overrides as corporate or franchise units expand.",
    benchmarkEs: "Modelo corporativo y franquicia McDonald's",
    benchmarkEn: "McDonald's corporate & franchise model",
  },
  {
    id: "legal-ca-nv",
    stage: "next",
    owner: "888",
    areaEs: "Protección Legal (CA, NV y Federal)",
    areaEn: "Legal Protection (CA, NV & Federal)",
    titleEs: "Políticas legales, accesibilidad WCAG 2.1 AA, calorías FDA y 9 alérgenos",
    titleEn: "Privacy, Terms, WCAG 2.1 AA accessibility, FDA calories & 9 allergens",
    detailEs:
      "Trasladar Aviso de Privacidad, Términos, Declaración de Accesibilidad y correcciones WCAG 2.1 AA antes de cambiar el dominio carnitaselrincon.com; publicar calorías FDA (obligatorio con 20+ tiendas), lista de 9 alérgenos en California, transparencia total de tarifas y reglas de consentimiento SMS, con firma final de abogado en California.",
    detailEn:
      "Port Privacy Policy, Terms of Use, Accessibility Statement, and WCAG 2.1 AA fixes before cutting over carnitaselrincon.com; publish FDA 20+ location calorie counts, California 9-allergen disclosures, upfront fee transparency, and TCPA SMS consent rules, with final California attorney sign-off.",
    benchmarkEs: "Cobertura anti-demandas de cadena QSR",
    benchmarkEn: "QSR chain lawsuit shield",
  },
  {
    id: "national-compliance",
    stage: "national",
    owner: "888",
    areaEs: "Cumplimiento 50 Estados",
    areaEn: "50-State Tax & Privacy Readiness",
    titleEs: "Multi-zona horaria, impuestos por estado y leyes de privacidad estatales",
    titleEn: "Multi-timezone operations, multi-state tax rules & state privacy laws",
    detailEs:
      "Horarios, cierres de caja y reportes alineados a la zona horaria real de cada tienda en EE. UU., más preparación para leyes de privacidad estatales más allá de California y Nevada y etiquetado nutricional federal en todos los estados.",
    detailEn:
      "Store hours, cutoffs, and reporting aligned to each store's local U.S. timezone, plus readiness for state privacy laws beyond California and Nevada and uniform federal FDA menu labeling across all 50 states.",
    benchmarkEs: "Operación nacional de 50 estados",
    benchmarkEn: "50-state national operations",
  },
  {
    id: "delivery-brand",
    stage: "next",
    owner: "mario",
    areaEs: "Márgenes de Delivery y Marca",
    areaEn: "Delivery Margins & Brand Consistency",
    titleEs: "Proteger márgenes en apps de entrega y estandarizar 35+ perfiles de Google",
    titleEn: "Protect delivery margins and standardize all 35+ Google Business Profiles",
    detailEs:
      "Balancear rentabilidad entre Uber Eats, DoorDash, Uber Direct y pedido directo en línea; aplicar el Manual de Marca V1 (fotos reales de tienda, cerdita Rosita guiñando y voz español primero) en cada perfil de Google y red social.",
    detailEn:
      "Protect margins across Uber Eats, DoorDash, Uber Direct, and direct online ordering while keeping Brand Manual V1 (real store photos, Rosita winking pig, Spanish-first voice) uniform across all 35+ Google Business Profiles and social channels.",
    benchmarkEs: "Motor de crecimiento de Mario",
    benchmarkEn: "Mario's growth engine",
  },
  {
    id: "owner-security",
    stage: "national",
    owner: "888",
    areaEs: "Seguridad Ejecutiva y Continuidad",
    areaEn: "Enterprise Security & Owner Peace of Mind",
    titleEs: "Acceso en dos pasos o passkey, bloqueo por inactividad y simulacros trimestrales",
    titleEn: "2FA / passkeys for owners, tablet idle auto-lock & quarterly restore drills",
    detailEs:
      "Opción de verificación en dos pasos o llave física para cuentas de dueño, bloqueo automático por inactividad en iPads de tienda, cierre de sesión remoto cuando rota el personal y pruebas trimestrales de restauración de respaldos.",
    detailEn:
      "Two-step login or passkey option for owner accounts, idle auto-lock on store tablets, remote device sign-out when staff rotate, and quarterly backup-restore drills to prove recovery works.",
    benchmarkEs: "Rigor de seguridad corporativa",
    benchmarkEn: "Corporate security rigor",
  },
  {
    id: "global-foundation",
    stage: "global",
    owner: "888",
    areaEs: "Base Global (Futuro Internacional)",
    areaEn: "Global-Ready Data Foundation",
    titleEs: "Diseño de datos listo para múltiples idiomas, monedas, impuestos y residencia",
    titleEn: "Data model built for additional locales, currencies, tax rules & residency",
    detailEs:
      "La base bilingüe ES/EN actual sirve como cimiento para sumar nuevos idiomas, abstracción de monedas y tasas de impuesto por país, y cumplimiento de residencia regional de datos cuando la marca abra tiendas fuera de EE. UU.",
    detailEn:
      "The current ES/EN bilingual foundation is structured to add future locales, per-market currency and tax-rate abstraction, and regional data-residency awareness when stores open internationally.",
    benchmarkEs: "Arquitectura pensada a largo plazo",
    benchmarkEn: "Built for global expansion",
  },
];

export const RESPONSIBILITIES: ResponsibilityItem[] = [
  {
    id: "r-888-1",
    owner: "888",
    stage: "live",
    titleEs: "Ingeniería de plataforma, blindaje de seguridad y control de calidad",
    titleEn: "Platform engineering, security hardening & pre/post release QC",
    detailEs:
      "Mantener Angeles OS y el sitio público estables, ejecutar pruebas antes y después de cada cambio y proteger todas las rutas de API y accesos.",
    detailEn:
      "Keep Angeles OS and the public site reliable, run pre- and post-fix QC on every release, and lock down all API routes and authentication paths.",
    metaEs: "888 Marketing · Activo hoy",
    metaEn: "888 Marketing · Active today",
  },
  {
    id: "r-888-2",
    owner: "888",
    stage: "next",
    titleEs: "Plantillas legales, accesibilidad WCAG 2.1 AA y guía de despliegue MDM",
    titleEn: "Legal/accessibility templates, WCAG 2.1 AA fixes & MDM rollout blueprint",
    detailEs:
      "Trasladar políticas legales y correcciones de accesibilidad antes del cambio de dominio, preparar el checklist de 10 minutos para iPads en Apple Business Manager y dejar lista la incorporación digital de tiendas nuevas.",
    detailEn:
      "Port legal policies and accessibility fixes before the .com cutover, deliver the 10-minute Apple Business Manager MDM tablet blueprint, and standardize digital onboarding for stores #23–#35+.",
    metaEs: "888 Marketing · En curso",
    metaEn: "888 Marketing · In progress",
  },
  {
    id: "r-888-3",
    owner: "888",
    stage: "national",
    titleEs: "Arquitectura nacional multi-región y base de datos lista para escala global",
    titleEn: "National multi-region architecture & global-ready data foundation",
    detailEs:
      "Implementar réplicas de lectura, monitoreo 24/7, permisos multi-región, 2FA para dueños, cierre remoto de sesiones y simulacros trimestrales de restauración.",
    detailEn:
      "Roll out read replicas, 24/7 uptime alerting, regional/store role permissions, owner 2FA/passkeys, remote device sign-out, and quarterly backup-restore drills.",
    metaEs: "888 Marketing · Escala 2027+",
    metaEn: "888 Marketing · 2027+ scale",
  },
  {
    id: "r-rafael-1",
    owner: "rafael",
    stage: "next",
    titleEs: "Subida de Supabase a plan de producción y ejecución de 3 archivos SQL",
    titleEn: "Live Supabase production upgrade & running the 3 pending SQL migrations",
    detailEs:
      "Aprobar el paso del plan gratuito a producción dedicada con PITR y ejecutar los 3 archivos SQL pendientes en el editor de Supabase para normalizar zonas horarias y estado de tabletas.",
    detailEn:
      "Approve upgrading the live Carnitas Supabase database to a dedicated production plan with PITR and run the 3 pending SQL files in the Supabase editor for timezone and tablet badge state.",
    metaEs: "Rafael · Próximo paso inmediato",
    metaEn: "Rafael · Immediate next step",
  },
  {
    id: "r-rafael-2",
    owner: "rafael",
    stage: "next",
    titleEs: "Aprobación oficial de calorías FDA, 9 alérgenos y revisión legal en California",
    titleEn: "Official FDA calorie/9-allergen sign-off & California attorney review",
    detailEs:
      "Validar los conteos oficiales de calorías y alérgenos del menú y aprobar la revisión final de políticas y contratos con un abogado con licencia en California.",
    detailEn:
      "Sign off on official menu calorie counts and 9-allergen disclosures, and complete final policy sign-off with a California-licensed attorney.",
    metaEs: "Rafael · Protección legal",
    metaEn: "Rafael · Legal protection",
  },
  {
    id: "r-rafael-3",
    owner: "rafael",
    stage: "national",
    titleEs: "Aprobaciones ejecutivas para aperturas #23–#35+ y expansión nacional",
    titleEn: "Executive approvals for stores #23–#35+ and national expansion",
    detailEs:
      "Autorizar la salida en vivo de cada tienda nueva, precios base, términos de entrega propia y políticas corporativas o de franquicia.",
    detailEn:
      "Authorize each new store online go-live, core pricing, own-delivery terms, and corporate or franchise expansion standards.",
    metaEs: "Rafael · Dirección general",
    metaEn: "Rafael · Executive direction",
  },
  {
    id: "r-mario-1",
    owner: "mario",
    stage: "next",
    titleEs: "Incorporación de tiendas #23–#35 en Uber Eats, DoorDash y Uber Direct",
    titleEn: "Onboard stores #23–#35 across Uber Eats, DoorDash & Uber Direct",
    detailEs:
      "Configurar cada nueva tienda en plataformas de entrega protegiendo márgenes frente al pedido directo y alineando horarios y menús.",
    detailEn:
      "Launch each new store on delivery platforms while protecting margins alongside direct online ordering and keeping menus and hours synchronized.",
    metaEs: "Mario · Plataformas de entrega",
    metaEn: "Mario · Delivery platforms",
  },
  {
    id: "r-mario-2",
    owner: "mario",
    stage: "next",
    titleEs: "Perfiles de Google Business y despliegue de Manual de Marca V1",
    titleEn: "Google Business Profiles for new stores & Brand Manual V1 rollout",
    detailEs:
      "Crear y verificar los perfiles de Google de cada nueva sucursal, cuidar reseñas y mantener fotografía real de tienda y voz español primero en todas las redes.",
    detailEn:
      "Create and verify Google Business Profiles for every new store, monitor reviews, and keep real store photography and Spanish-first voice consistent across social channels.",
    metaEs: "Mario · Marca y presencia local",
    metaEn: "Mario · Brand & local presence",
  },
  {
    id: "r-mario-3",
    owner: "mario",
    stage: "national",
    titleEs: "Coordinación de tabletas en tienda durante aperturas y transición a MDM",
    titleEn: "Store-floor iPad coordination during openings & MDM transition",
    detailEs:
      "Coordinar con gerentes de tienda el cambio del iCloud compartido a Apple Business Manager + MDM y verificar el checklist de 10 minutos en cada apertura.",
    detailEn:
      "Coordinate with store managers to transition off shared iCloud to Apple Business Manager + MDM and verify the 10-minute tablet checklist at every opening.",
    metaEs: "Mario · Operaciones en piso",
    metaEn: "Mario · Store-floor operations",
  },
];

export function stageLabel(stage: Exclude<StageFilter, "all">, lang: Lang): { label: string; tone?: Tone } {
  if (lang === "es") {
    switch (stage) {
      case "live":
        return { label: "Listo hoy", tone: "success" };
      case "next":
        return { label: "En curso", tone: "warning" };
      case "national":
        return { label: "Escala nacional" };
      case "global":
        return { label: "Base global" };
    }
  }
  switch (stage) {
    case "live":
      return { label: "Live today", tone: "success" };
    case "next":
      return { label: "Next step", tone: "warning" };
    case "national":
      return { label: "National scale" };
    case "global":
      return { label: "Global-ready" };
  }
}


export type Cell = string | { text: string; tone?: Tone };

export function benchmarkRows(isEs: boolean): Cell[][] {
    if (isEs) {
      return [
        [
          "Resiliencia en tienda (Wi-Fi / horas pico)",
          "Cola sin conexión en tabletas para mostrador con alertas de reintento",
          "Producción Supabase + PITR + réplicas multi-región (nivel Domino's AnyWare)",
          { text: "Base lista hoy", tone: "success" as Tone },
        ],
        [
          "Seguridad de accesos y APIs",
          "Auth de personal, bloqueo a 5 intentos, ojo de contraseña y respaldos diarios",
          "2FA / passkey para dueños, bloqueo por inactividad y cierre remoto de sesiones",
          { text: "Endurecido hoy", tone: "success" as Tone },
        ],
        [
          "Apertura repetible de tiendas (#23–#35+)",
          "Checklist digital y plataforma centralizada en Angeles OS",
          "Apple Business Manager + MDM por tienda (checklist de 10 min) y permisos regionales",
          { text: "En curso", tone: "warning" as Tone },
        ],
        [
          "Cumplimiento legal (50 estados + FDA)",
          "Auditoría completa CA, NV y federal lista con hoja de ruta clara",
          "Portar políticas y WCAG 2.1 AA, calorías FDA, 9 alérgenos CA y revisión de abogado",
          { text: "En curso", tone: "warning" as Tone },
        ],
        [
          "Delivery, Google y consistencia de marca",
          "Manual de Marca V1 y operación activa con Mario en 20 tiendas",
          "Estandarización en 35+ Google Business Profiles y optimización de márgenes",
          { text: "Activo y escalando", tone: "success" as Tone },
        ],
        [
          "Preparación internacional (Global-Ready)",
          "Base bilingüe ES/EN ya operando en toda la plataforma",
          "Abstracción de monedas, impuestos por país y residencia regional de datos",
          "Arquitectura lista",
        ],
      ];
    }
    return [
      [
        "Store-floor resilience (Wi-Fi & peak rush)",
        "Offline walk-in order queue on tablets with clear retry/discard alerts",
        "Dedicated production Supabase + PITR + multi-region read replicas (Domino's AnyWare tier)",
        { text: "Foundation live", tone: "success" as Tone },
      ],
      [
        "Login & API security",
        "Staff auth guards, 5-attempt lockout, show-password toggle, daily off-site backups",
        "Owner 2FA / passkeys, tablet idle auto-lock, remote device sign-out, restore drills",
        { text: "Hardened today", tone: "success" as Tone },
      ],
      [
        "Repeatable store launches (#23–#35+)",
        "Centralized Angeles OS platform with pre/post release QC",
        "Apple Business Manager + per-store MDM (10-min setup) & regional/store permissions",
        { text: "In progress", tone: "warning" as Tone },
      ],
      [
        "Legal compliance (50 states + FDA)",
        "Full CA, NV, and federal audit completed with prioritized fixes",
        "Port Privacy/Terms/WCAG 2.1 AA, FDA calories, CA 9-allergen list & attorney sign-off",
        { text: "In progress", tone: "warning" as Tone },
      ],
      [
        "Delivery margins & brand consistency",
        "Brand Manual V1 and active delivery/GBP operations across 20 open stores",
        "Standardize 35+ Google Business Profiles and protect direct vs. third-party margins",
        { text: "Active & scaling", tone: "success" as Tone },
      ],
      [
        "Global expansion readiness",
        "Bilingual ES/EN architecture already live across the platform",
        "Per-market currency, tax-rate abstraction, and regional data-residency support",
        "Baked into design",
      ],
    ];
  }
