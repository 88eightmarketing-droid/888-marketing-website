// Bilingual content for the Carnitas El Rincón Allergen & Nutrition Compliance Roadmap.
// Client deliverable hosted on 888 Marketing's own domain.

export type Lang = "es" | "en";
export type Owner = "rafa" | "mario" | "888" | "counsel";

export interface Bi {
  es: string;
  en: string;
}

export const ROADMAP_PATH = "/client/carnitas-el-rincon-allergen-roadmap";
export const CHECKLIST_STORAGE_KEY = "cer-allergen-roadmap-checklist-v1";

export const ALLERGENS: Bi[] = [
  { es: "Leche / lácteos", en: "Milk / dairy" },
  { es: "Huevo", en: "Eggs" },
  { es: "Pescado", en: "Fish" },
  { es: "Mariscos crustáceos", en: "Crustacean shellfish" },
  { es: "Nueces de árbol", en: "Tree nuts" },
  { es: "Cacahuate", en: "Peanuts" },
  { es: "Trigo / gluten", en: "Wheat / gluten" },
  { es: "Soya", en: "Soybeans" },
  { es: "Ajonjolí / sésamo", en: "Sesame" },
];

export const BASELINE_LIVE: { text: Bi; meta: Bi }[] = [
  {
    text: {
      es: "Aviso general de cocina compartida que menciona leche/lácteos, trigo/gluten, soya y ajonjolí/sésamo, «entre otros».",
      en: "General shared-kitchen notice naming milk/dairy, wheat/gluten, soy, and sesame, “among others.”",
    },
    meta: { es: "Publicado en /nutrition y /es/nutrition", en: "Published on /nutrition and /es/nutrition" },
  },
  {
    text: {
      es: "Aviso honesto de contacto cruzado: la comida se prepara en cocinas compartidas, y recomendamos a los clientes con alergias confirmar con su tienda antes de ordenar.",
      en: "Honest cross-contact notice: food is prepared in shared kitchens, and guests with allergies are asked to confirm with their store before ordering.",
    },
    meta: { es: "También visible en el menú, el armador de charolas y el pie de página", en: "Also shown on the menu, tray builder, and footer" },
  },
  {
    text: {
      es: "Cero calorías inventadas o estimadas. La página dice claramente que las calorías y los valores nutricionales se publicarán cuando estén verificados.",
      en: "Zero guessed or estimated calories. The page clearly states that calories and nutrition values will be published once verified.",
    },
    meta: { es: "Sin números aproximados en ningún platillo", en: "No approximate numbers on any dish" },
  },
  {
    text: {
      es: "Páginas de Términos, Privacidad (CCPA y Global Privacy Control) y Accesibilidad publicadas en español e inglés.",
      en: "Terms, Privacy (CCPA and Global Privacy Control), and Accessibility pages live in Spanish and English.",
    },
    meta: { es: "Enlazadas en el pie de página de carnitaselrincon.com", en: "Linked in the carnitaselrincon.com footer" },
  },
  {
    text: {
      es: "Pedidos de charolas funcionando con normalidad mientras se hacen estas mejoras.",
      en: "Tray ordering running normally while these improvements are made.",
    },
    meta: { es: "El sitio sigue siendo solo para charolas por ahora", en: "The site stays trays-only for now" },
  },
];

export interface Law {
  name: Bi;
  scope: Bi;
  requires: Bi;
  today: Bi;
  tone: "success" | "warning";
  statusLabel: Bi;
}

export const LAWS: Law[] = [
  {
    name: { es: "California SB 68 (ADDE Act)", en: "California SB 68 (ADDE Act)" },
    scope: {
      es: "Cadenas de restaurantes en California; en vigor desde el 1 de julio de 2026. Las cadenas grandes (20+ ubicaciones en California) y medianas (6 a 19) deben dar aviso por escrito en el menú o en formato digital (por ejemplo, código QR), y si es digital, también ofrecer una alternativa escrita como tabla, folleto o menú de alérgenos.",
      en: "California restaurant chains; in effect since July 1, 2026. Large chains (20+ California locations) and medium chains (6 to 19) must give written notice on the menu or in digital format (for example, a QR code), and if digital, also offer a written alternative such as an allergen chart, booklet, or allergen menu.",
    },
    requires: {
      es: "Aviso por escrito de los alérgenos principales que el restaurante sabe o razonablemente debe saber que contiene cada platillo del menú.",
      en: "Written notification of the major food allergens the restaurant knows or reasonably should know are contained in each menu item.",
    },
    today: {
      es: "Hoy hay un aviso general de cocina compartida, no un aviso por platillo. Se completa en el Paso 3.",
      en: "Today there is a general shared-kitchen notice, not a per-item notice. Completed in Step 3.",
    },
    tone: "warning",
    statusLabel: { es: "Pendiente: aviso por platillo", en: "Pending: per-item notice" },
  },
  {
    name: { es: "Etiquetado de menús de la FDA (21 CFR 101.11)", en: "FDA menu labeling (21 CFR 101.11)" },
    scope: {
      es: "Regla federal para cadenas de 20 o más ubicaciones en EE. UU. que operan con el mismo nombre y ofrecen sustancialmente el mismo menú.",
      en: "Federal rule for chains with 20 or more U.S. locations operating under the same name and offering substantially the same menu items.",
    },
    requires: {
      es: "Calorías de cada platillo estándar en menús y tableros, la declaración de 2,000 calorías, y la información nutricional completa disponible por escrito si el cliente la pide.",
      en: "Calories for each standard menu item on menus and menu boards, the 2,000-calorie statement, and full written nutrition information available on request.",
    },
    today: {
      es: "Hoy no se publican calorías, a propósito: no mostramos cifras sin verificar. Se completa en el Paso 2.",
      en: "No calories are published today, on purpose: we do not show unverified numbers. Completed in Step 2.",
    },
    tone: "warning",
    statusLabel: { es: "Pendiente: calorías verificadas", en: "Pending: verified calories" },
  },
  {
    name: { es: "FALCPA / FASTER Act (federal)", en: "FALCPA / FASTER Act (federal)" },
    scope: {
      es: "Leyes federales que definen los 9 alérgenos principales de EE. UU. (el ajonjolí se agregó con la FASTER Act desde 2023). Aplican directamente al etiquetado de alimentos empacados y son la referencia que usa la SB 68.",
      en: "Federal laws defining the 9 major U.S. allergens (sesame was added by the FASTER Act starting in 2023). They apply directly to packaged-food labels and are the reference SB 68 uses.",
    },
    requires: {
      es: "Revisar cada platillo y cada etiqueta de proveedor contra los 9: leche, huevo, pescado, mariscos crustáceos, nueces de árbol, cacahuate, trigo, soya y ajonjolí.",
      en: "Check every dish and every supplier label against all 9: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soy, and sesame.",
    },
    today: {
      es: "Hoy se mencionan 4 de los 9 a nivel de cocina. La matriz completa llega en el Paso 3.",
      en: "Today 4 of the 9 are named at kitchen level. The full matrix arrives in Step 3.",
    },
    tone: "warning",
    statusLabel: { es: "Pendiente: los 9 alérgenos", en: "Pending: all 9 allergens" },
  },
];

export interface Step {
  n: number;
  title: Bi;
  goal: Bi;
  items: Bi[];
  owners: Owner[];
  target: Bi;
}

export const STEPS: Step[] = [
  {
    n: 1,
    title: { es: "Reunir recetas exactas y etiquetas de ingredientes de proveedores", en: "Collect exact recipes and supplier ingredient labels" },
    goal: {
      es: "Tener una sola versión oficial de cada receta, con pesos y medidas reales, para que el análisis se base en lo que de verdad se sirve.",
      en: "Have one official version of every recipe, with real weights and measures, so the analysis is based on what is actually served.",
    },
    items: [
      { es: "Lista completa de platillos: carnes, salsas, marinados, aceites y mantecas.", en: "Full dish list: meats, salsas, marinades, oils, and lards." },
      { es: "Tortillas, frijoles, arroz, guarniciones, bebidas y postres.", en: "Tortillas, beans, rice, sides, beverages, and desserts." },
      { es: "Porciones estándar por platillo y por charola (con arroz y frijoles, y por libra).", en: "Standard portions per dish and per tray (with rice and beans, and by the pound)." },
      { es: "Fichas técnicas y etiquetas de ingredientes de cada proveedor, incluyendo productos de marca.", en: "Spec sheets and ingredient labels from every supplier, including branded products." },
    ],
    owners: ["rafa", "mario"],
    target: { es: "Meta: Q1 2027", en: "Target: Q1 2027" },
  },
  {
    n: 2,
    title: { es: "Análisis verificado de calorías y nutrición por platillo", en: "Verified per-item calorie and nutrition analysis" },
    goal: {
      es: "Obtener calorías y valores nutricionales calculados por un nutriólogo acreditado o laboratorio, con base en la base de datos del USDA y las recetas oficiales. Sin aproximaciones.",
      en: "Get calories and nutrition values calculated by an accredited nutritionist or lab, using the USDA database and the official recipes. No approximations.",
    },
    items: [
      { es: "Calorías por platillo y por tamaño de porción.", en: "Calories per dish and per portion size." },
      { es: "Información nutricional completa disponible por escrito para quien la pida.", en: "Full written nutrition information available to anyone who asks." },
      { es: "Declaración de la FDA: «2,000 calories a day is used for general nutrition advice, but calorie needs vary».", en: "FDA statement: “2,000 calories a day is used for general nutrition advice, but calorie needs vary.”" },
    ],
    owners: ["888", "rafa"],
    target: { es: "Meta: Q2 2027", en: "Target: Q2 2027" },
  },
  {
    n: 3,
    title: { es: "Matriz completa de los 9 alérgenos por platillo", en: "Full 9-allergen matrix per menu item" },
    goal: {
      es: "Marcar, platillo por platillo, cuáles de los 9 alérgenos principales contiene cada uno, revisando recetas y etiquetas de proveedores.",
      en: "Mark, dish by dish, which of the 9 major allergens each one contains, checking recipes and supplier labels.",
    },
    items: [
      { es: "Revisión de los 9 alérgenos en cada platillo, salsa, guarnición y bebida.", en: "Review of all 9 allergens in every dish, salsa, side, and beverage." },
      { es: "Nota de contacto cruzado por cocina, verificada en tienda.", en: "Per-kitchen cross-contact note, verified in store." },
      { es: "Firma de seguridad alimentaria de Mario y aprobación final de Rafael.", en: "Food-safety sign-off from Mario and final approval from Rafael." },
    ],
    owners: ["mario", "rafa", "888"],
    target: { es: "Meta: Q2 2027", en: "Target: Q2 2027" },
  },
  {
    n: 4,
    title: { es: "Publicar en carnitaselrincon.com/nutrition y en códigos QR y tableros de tienda", en: "Publish on carnitaselrincon.com/nutrition and on in-store QR codes and menu boards" },
    goal: {
      es: "Poner la información verificada donde el cliente la ve, en español e inglés, con una alternativa escrita en tienda como pide la SB 68.",
      en: "Put the verified information where guests see it, in Spanish and English, with a written in-store alternative as SB 68 asks.",
    },
    items: [
      { es: "Tabla bilingüe e interactiva en carnitaselrincon.com/nutrition y /es/nutrition.", en: "Bilingual interactive chart on carnitaselrincon.com/nutrition and /es/nutrition." },
      { es: "Código QR en tienda que lleva a la tabla digital.", en: "In-store QR code linking to the digital chart." },
      { es: "Carpeta impresa de alérgenos para cada tienda (alternativa escrita).", en: "Printed allergen binder for every store (written alternative)." },
      { es: "Tarjeta de referencia rápida para el personal.", en: "Staff quick-reference card." },
      { es: "Calorías en menús y tableros, con la declaración de 2,000 calorías.", en: "Calories on menus and menu boards, with the 2,000-calorie statement." },
    ],
    owners: ["888", "mario"],
    target: { es: "Meta: Q2 2027 en las 22+ tiendas", en: "Target: Q2 2027 across all 22+ stores" },
  },
];

export interface OwnerCard {
  id: Owner;
  name: Bi;
  role: Bi;
  duties: Bi[];
}

export const OWNERS: OwnerCard[] = [
  {
    id: "rafa",
    name: { es: "Rafael («Rafa»)", en: "Rafael (“Rafa”)" },
    role: { es: "Recetas, proveedores y aprobación final", en: "Recipes, suppliers, and final approval" },
    duties: [
      { es: "Entregar las recetas estandarizadas con porciones y pesos.", en: "Provide standardized recipes with portions and weights." },
      { es: "Compartir las fichas técnicas y etiquetas de ingredientes de proveedores.", en: "Share supplier spec sheets and ingredient labels." },
      { es: "Dar la aprobación final de la matriz y las calorías antes de publicar.", en: "Give final approval of the matrix and calories before publishing." },
    ],
  },
  {
    id: "mario",
    name: { es: "Mario", en: "Mario" },
    role: { es: "Verificación en tienda y seguridad alimentaria", en: "Store-side verification and food safety" },
    duties: [
      { es: "Verificar preparación y porciones en las cocinas.", en: "Verify prep and portions across the kitchens." },
      { es: "Revisar contacto cruzado y firmar la revisión de seguridad alimentaria.", en: "Review cross-contact and sign off on food safety." },
      { es: "Dirigir la implementación con los gerentes de tienda (QR, carpeta y tarjeta del personal).", en: "Lead rollout with store managers (QR, binder, and staff card)." },
    ],
  },
  {
    id: "888",
    name: { es: "888 Marketing (Marco y equipo)", en: "888 Marketing (Marco & team)" },
    role: { es: "Coordinación y construcción técnica", en: "Coordination and technical build" },
    duties: [
      { es: "Coordinar al nutriólogo o laboratorio para el análisis.", en: "Coordinate the nutritionist or lab for the analysis." },
      { es: "Construir la matriz bilingüe de 9 alérgenos y calorías en /nutrition y /es/nutrition.", en: "Build the bilingual 9-allergen and calorie matrix on /nutrition and /es/nutrition." },
      { es: "Actualizar las páginas legales y de cumplimiento.", en: "Update the legal and compliance pages." },
      { es: "Integrar el código QR en menús y tableros.", en: "Integrate the QR code into menus and boards." },
    ],
  },
];

export interface CheckItem {
  id: string;
  text: Bi;
  owner: Owner;
}

export interface CheckGroup {
  id: string;
  title: Bi;
  when: Bi;
  items: CheckItem[];
}

export const CHECKLIST: CheckGroup[] = [
  {
    id: "q1",
    title: { es: "Paso 1 · Recetas y etiquetas", en: "Step 1 · Recipes and labels" },
    when: { es: "Q1 2027", en: "Q1 2027" },
    items: [
      { id: "q1-1", owner: "rafa", text: { es: "Lista final de todos los platillos del menú y de charolas.", en: "Final list of every menu and tray item." } },
      { id: "q1-2", owner: "rafa", text: { es: "Recetas estandarizadas con porciones y pesos (carnes, salsas, marinados, aceites).", en: "Standardized recipes with portions and weights (meats, salsas, marinades, oils)." } },
      { id: "q1-3", owner: "rafa", text: { es: "Recetas de tortillas, frijoles, arroz, guarniciones, bebidas y postres.", en: "Recipes for tortillas, beans, rice, sides, beverages, and desserts." } },
      { id: "q1-4", owner: "rafa", text: { es: "Etiquetas de ingredientes y fichas técnicas de todos los proveedores.", en: "Ingredient labels and spec sheets from every supplier." } },
      { id: "q1-5", owner: "mario", text: { es: "Confirmar en tienda que las porciones reales coinciden con las recetas.", en: "Confirm in store that real portions match the recipes." } },
      { id: "q1-6", owner: "888", text: { es: "Organizar todo en una sola hoja maestra compartida.", en: "Organize everything into one shared master sheet." } },
    ],
  },
  {
    id: "q2a",
    title: { es: "Pasos 2 y 3 · Calorías verificadas y matriz de 9 alérgenos", en: "Steps 2 & 3 · Verified calories and 9-allergen matrix" },
    when: { es: "Q2 2027", en: "Q2 2027" },
    items: [
      { id: "q2-1", owner: "888", text: { es: "Elegir nutriólogo acreditado o laboratorio para el análisis.", en: "Choose an accredited nutritionist or lab for the analysis." } },
      { id: "q2-2", owner: "888", text: { es: "Recibir calorías y nutrición verificadas por platillo.", en: "Receive verified calories and nutrition per dish." } },
      { id: "q2-3", owner: "888", text: { es: "Armar la matriz de los 9 alérgenos por platillo.", en: "Build the 9-allergen matrix per menu item." } },
      { id: "q2-4", owner: "mario", text: { es: "Revisar contacto cruzado en cocinas y firmar seguridad alimentaria.", en: "Review kitchen cross-contact and sign off on food safety." } },
      { id: "q2-5", owner: "rafa", text: { es: "Aprobación final de calorías y matriz.", en: "Final approval of calories and matrix." } },
      { id: "q2-6", owner: "counsel", text: { es: "Revisión legal de un abogado con licencia en California antes de publicar.", en: "Legal review by a California-licensed attorney before publishing." } },
    ],
  },
  {
    id: "q2b",
    title: { es: "Paso 4 · Publicación en línea y en tienda", en: "Step 4 · Online and in-store publishing" },
    when: { es: "Q2 2027 · 22+ tiendas", en: "Q2 2027 · 22+ stores" },
    items: [
      { id: "q2-7", owner: "888", text: { es: "Publicar la tabla bilingüe en carnitaselrincon.com/nutrition y /es/nutrition.", en: "Publish the bilingual chart on carnitaselrincon.com/nutrition and /es/nutrition." } },
      { id: "q2-8", owner: "888", text: { es: "Agregar calorías y la declaración de 2,000 calorías en menús.", en: "Add calories and the 2,000-calorie statement to menus." } },
      { id: "q2-9", owner: "mario", text: { es: "Colocar códigos QR en cada tienda.", en: "Place QR codes in every store." } },
      { id: "q2-10", owner: "mario", text: { es: "Entregar la carpeta impresa de alérgenos y la tarjeta del personal a cada tienda.", en: "Deliver the printed allergen binder and staff card to every store." } },
      { id: "q2-11", owner: "mario", text: { es: "Capacitar a gerentes y personal sobre cómo responder preguntas de alergias.", en: "Train managers and staff on answering allergy questions." } },
    ],
  },
  {
    id: "q3",
    title: { es: "Plantilla para tiendas nuevas · rumbo a 35+ tiendas", en: "New-store template · on the way to 35+ stores" },
    when: { es: "Q3–Q4 2027", en: "Q3–Q4 2027" },
    items: [
      { id: "q3-1", owner: "888", text: { es: "Crear la plantilla de cumplimiento para tiendas nuevas (matriz, QR, carpeta, tarjeta).", en: "Create the compliance template for new stores (matrix, QR, binder, card)." } },
      { id: "q3-2", owner: "mario", text: { es: "Incluir la capacitación de alérgenos en la apertura de cada tienda nueva.", en: "Include allergen training in every new store opening." } },
      { id: "q3-3", owner: "rafa", text: { es: "Avisar cuando cambie un proveedor, receta o porción para actualizar la matriz.", en: "Flag any supplier, recipe, or portion change so the matrix is updated." } },
      { id: "q3-4", owner: "888", text: { es: "Revisar reglas estatales de alérgenos y etiquetado al abrir fuera de California y Nevada.", en: "Review state allergen and labeling rules when opening outside California and Nevada." } },
    ],
  },
];

export const OWNER_LABEL: Record<Owner, Bi> = {
  rafa: { es: "Rafa", en: "Rafa" },
  mario: { es: "Mario", en: "Mario" },
  "888": { es: "888 Marketing", en: "888 Marketing" },
  counsel: { es: "Abogado", en: "Attorney" },
};
