import type { Metadata } from "next";
import { codeMatches } from "@/reports/brief-access";

// Private test sheet for Mario: every El Rincón link to test, and what to check. No PINs or passwords here.
// Opens only with the shared link (?access=…), the same code as the other El Rincón client pages.

export const metadata: Metadata = {
  title: "Pruebas — Carnitas El Rincón",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

const OS = "https://carnitas-el-rincon.vercel.app";
const TAB = "https://carnitaselrincon.vercel.app";
const WEB = "https://carnitaselrincon.com";

type L = { label: string; url: string; note?: string };
type Section = { title: string; intro?: string; links: L[]; checks?: string[] };

const SECTIONS: Section[] = [
  {
    title: "1 · iPad de la tienda — «Órdenes tienda»",
    intro: "La app que tiene cada tienda. Escoge la tienda y pon su PIN.",
    links: [{ label: "Órdenes tienda", url: `${TAB}/es/tienda` }],
    checks: [
      "La etiqueta dice Abierto (verde) en horario, Cerrado fuera de horario, En pausa si se pausa.",
      "«Órdenes por teléfono y en persona»: una charola de 15 y una de 30; luego pollo entero, patas y carne por libra.",
      "Pollo entero para HOY debe negarse y decir el primer día posible.",
      "Pestaña «Encargos»: ahí salen las órdenes de otros días.",
      "«Foto de la nota»: foto de una nota a mano; que lea «paquete 15» y las carnes; la foto original se abre con un toque.",
      "Foto del recibo de Clover: toma los precios del recibo y dice si el total cuadra.",
      "Orden pagada para otro día: pide la foto del recibo.",
      "Aceptar una charola de la página web: el cliente recibe la confirmación solo al aceptar.",
      "Agregar o quitar extras a una charola de la web (más carne, tortillas, arroz, frijoles, salsas, refrescos).",
      "Cancelar una orden y marcar otra como «no vino»: piden PIN de gerente y quedan en el historial.",
      "Agotado: se bloquea para hoy en todo tipo de orden, pero se puede para otro día.",
      "Salsas: solo roja (picante), verde y mixta. Arroz y frijoles: «tina chica / tina grande».",
      "Carne entre tiendas: «Necesito carne» → solo ofrece tiendas con carne de sobra → otra tienda «Yo la mando» → enviada → recibida.",
      "Apaga el Wi-Fi, toma una orden, vuelve a prenderlo: la orden se manda sola.",
    ],
  },
  {
    title: "2 · Lo que ve el cliente",
    intro: "Las tiendas reciben estas órdenes de verdad: usa el nombre PRUEBA y cancélala enseguida.",
    links: [
      { label: "Ordenar en una tienda (Stockton)", url: `${TAB}/es/menu?store=stockton`, note: "Recoger, pagar en el mostrador" },
      { label: "Página web", url: `${WEB}/es` },
      { label: "Charolas para fiestas", url: `${WEB}/es/catering` },
      { label: "Sucursales", url: `${WEB}/es/locations` },
    ],
  },
  {
    title: "3 · Rafa y la oficina (entra con tu correo)",
    links: [
      { label: "Entrar / teclado de PIN", url: `${OS}/os` },
      { label: "Centro de Mando (pendientes, ventas, salud de tiendas)", url: `${OS}/os/owner` },
      { label: "Charolas de todas las tiendas", url: `${OS}/os/charolas` },
      { label: "Ajustes: precios, personas y PINs, iPads, listas", url: `${OS}/os/admin` },
      { label: "Manual de la empresa", url: `${OS}/os/manual` },
      { label: "Listas, «Foto de hoja», revisar hojas", url: `${OS}/os/tienda` },
      { label: "Inventario (gerente)", url: `${OS}/os/inventario` },
      { label: "iPad de recibir (escanear entradas y salidas)", url: `${OS}/os/stock` },
      { label: "Etiquetas QR", url: `${OS}/os/inventario/etiquetas` },
      { label: "Inspección de salud (demo)", url: `${OS}/os/listos/demo` },
    ],
  },
  {
    title: "4 · Entrega propia",
    links: [
      { label: "Tablero de repartidores", url: `${OS}/es/drivers/office` },
      { label: "App del chofer (teléfono)", url: `${OS}/es/drivers/app` },
      { label: "Registro de choferes", url: `${OS}/es/drivers` },
    ],
  },
  {
    title: "5 · Pantallas de TV",
    intro: "Cambia «stockton» por cualquier tienda: vallejo, lodi, fairfield…",
    links: [{ label: "Pantallas de Stockton", url: `${OS}/display/stockton` }],
    checks: ["Los precios cuadran con la web: 15 personas $122, 30 personas $230."],
  },
  {
    title: "6 · Letreros, QR y tarjetas de reseñas",
    links: [{ label: "Kit QR para gerentes", url: `${WEB}/kit/dd4d393a7b1d` }],
    checks: ["Toca una tarjeta de reseñas con el teléfono: debe ir directo a Google de esa tienda."],
  },
];

const LATER = [
  "Ventas de Clover y revisión del cajón: hechos, se activan cuando Rafa conecte Clover.",
  "Hoja del día de carne (la de Melina) en la tableta: hecha, aún no publicada.",
  "Notas privadas de las tarjetas de reseñas para Rafa: hechas, aún no publicadas.",
];

export default async function Page({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  if (!codeMatches(one(sp.access))) {
    return (
      <main className="min-h-screen grid place-items-center bg-[#faf6ef] p-8 text-[#332d2b]">
        <p className="text-lg">Página privada. Pide el enlace a 888 Marketing.</p>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-[#faf6ef] text-[#332d2b]">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#c02c28]">Carnitas El Rincón × 888 Marketing</p>
        <h1 className="mt-2 text-4xl font-bold">Pruebas — todos los enlaces</h1>
        <p className="mt-4 text-lg">
          Usa tus PINs y tu login. En cada orden de prueba pon el nombre <b>PRUEBA</b> y cancélala al terminar. Cada pantalla tiene ES / EN.
          Si algo falla, anota tienda, hora y toma captura.
        </p>
        {SECTIONS.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            {s.intro && <p className="mt-2 text-base opacity-80">{s.intro}</p>}
            <div className="mt-4 grid gap-3">
              {s.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
                  className="flex min-h-14 flex-col justify-center rounded-2xl bg-[#c02c28] px-5 py-3 text-white active:opacity-80">
                  <span className="text-lg font-semibold">{l.label}</span>
                  <span className="break-all text-sm opacity-80">{l.url.replace("https://", "")}{l.note ? ` · ${l.note}` : ""}</span>
                </a>
              ))}
            </div>
            {s.checks && (
              <ul className="mt-4 grid gap-2">
                {s.checks.map((c) => (
                  <li key={c}>
                    <label className="flex gap-3 rounded-xl bg-white p-3 text-base shadow-sm">
                      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#c02c28]" />
                      <span>{c}</span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section className="mt-10 rounded-2xl bg-[#fde5da] p-5">
          <h2 className="text-xl font-bold">Todavía no se prueba</h2>
          <ul className="mt-2 list-disc pl-5">{LATER.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <p className="mt-8 text-sm opacity-70">Aquí nunca se escriben PINs ni contraseñas.</p>
      </div>
    </main>
  );
}
