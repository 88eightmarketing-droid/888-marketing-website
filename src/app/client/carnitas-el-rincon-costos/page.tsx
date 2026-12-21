import type { Metadata } from "next";
import { codeMatches } from "@/reports/brief-access";

// Private monthly cost forecast for the El Rincón system (vendor costs, estimates as of 21 Dec 2026).
// Opens only with the shared link (?access=…). ?lang=en for English.

export const metadata: Metadata = {
  title: "Costos mensuales — Carnitas El Rincón",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
type T = { es: string; en: string };
type Row = { what: T; cost: string; why: T };

const TODAY: Row[] = [
  { what: { es: "Hospedaje (Vercel)", en: "Hosting (Vercel)" }, cost: "≈ $30",
    why: { es: "La parte de El Rincón: el sistema, la página y las tabletas. Sube con cada cambio que se publica.", en: "El Rincón's share: the system, the website and the tablets. Goes up with each change we publish." } },
  { what: { es: "Base de datos (Supabase)", en: "Database (Supabase)" }, cost: "$0 → $25",
    why: { es: "Hoy en plan gratis (usa 45 MB de 500 MB). Recomendado: plan Pro de $25 para respaldos diarios, porque ya guarda órdenes reales.", en: "Free plan today (45 MB of 500 MB used). Recommended: $25 Pro plan for daily backups, since it now holds real orders." } },
  { what: { es: "IA (leer fotos de notas y recibos, revisiones de salud)", en: "AI (reading slip and receipt photos, health checks)" }, cost: "≈ $20–50",
    why: { es: "Se paga por foto leída. Se puede bajar 3 a 5 veces usando un modelo de IA más económico.", en: "Paid per photo read. Can drop 3–5× by using a cheaper AI model." } },
  { what: { es: "WhatsApp y llamadas a tiendas (Twilio)", en: "WhatsApp and store calls (Twilio)" }, cost: "≈ $5–20",
    why: { es: "El número de WhatsApp de charolas y las llamadas de aviso cuando entra una charola.", en: "The tray WhatsApp number and alert calls when a tray comes in." } },
  { what: { es: "Correo, buzón órdenes@ y dominio", en: "Email, órdenes@ mailbox and domain" }, cost: "≈ $5–10",
    why: { es: "Confirmaciones por correo, el buzón de órdenes y carnitaselrincon.com.", en: "Email confirmations, the orders mailbox and carnitaselrincon.com." } },
];

const FULL: Row[] = [
  { what: { es: "Base de datos", en: "Database" }, cost: "$25–50", why: { es: "Más datos: ventas de Clover, inventario, fotos.", en: "More data: Clover sales, inventory, photos." } },
  { what: { es: "Hospedaje", en: "Hosting" }, cost: "$40–60", why: { es: "20 tiendas usando las tabletas todo el día.", en: "20 stores using the tablets all day." } },
  { what: { es: "IA, incluidas las cámaras de la caja", en: "AI, including the register cameras" }, cost: "$150–400",
    why: { es: "La parte más grande: la cámara sobre la caja que revisa el cajón contra Clover, $10–30 por tienda, más lectura de fotos.", en: "The biggest piece: the camera over the register checking the drawer against Clover, $10–30 per store, plus photo reads." } },
  { what: { es: "Contestar teléfonos con IA y mensajes", en: "AI phone answering and texts" }, cost: "$50–150", why: { es: "Depende de cuántas llamadas entren.", en: "Depends on how many calls come in." } },
];

const NOTES: T[] = [
  { es: "Son estimados. Solo se pudieron ver las cuentas de hospedaje y base de datos; los recibos de IA, Twilio y correo no.", en: "These are estimates. Only the hosting and database accounts could be checked; the AI, Twilio and email bills could not." },
  { es: "No incluye equipo de una sola vez (iPads, Fire Sticks, cámaras de ~$130 y la computadora de ~$150–200 por tienda).", en: "Does not include one-time hardware (iPads, Fire Sticks, ~$130 cameras and the ~$150–200 computer per store)." },
  { es: "Las comisiones de tarjeta en pedidos en línea (Stripe, 2.9% + 30¢) salen de cada venta, no de esta cuenta. 888 no cobra comisión.", en: "Card fees on online orders (Stripe, 2.9% + 30¢) come out of each sale, not this bill. 888 takes no commission." },
  { es: "Para comparar: Olo cobra una cuota mensual por cada tienda.", en: "For comparison: Olo charges a monthly fee for every store." },
];

function Table({ rows, lang }: { rows: Row[]; lang: "es" | "en" }) {
  return (
    <div className="mt-4 grid gap-3">
      {rows.map((r) => (
        <div key={r.what.en} className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-lg font-semibold">{r.what[lang]}</span>
            <span className="shrink-0 text-lg font-bold text-[#c02c28]">{r.cost}</span>
          </div>
          <p className="mt-1 text-base opacity-80">{r.why[lang]}</p>
        </div>
      ))}
    </div>
  );
}

export default async function Page({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const access = one(sp.access);
  const lang = one(sp.lang) === "en" ? "en" : "es";
  const es = lang === "es";
  if (!codeMatches(access)) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#faf6ef] p-8 text-[#332d2b]">
        <p className="text-lg">Página privada. Pide el enlace a 888 Marketing.</p>
      </main>
    );
  }
  const other = `?access=${encodeURIComponent(access ?? "")}${es ? "&lang=en" : ""}`;
  return (
    <main className="min-h-screen bg-[#faf6ef] text-[#332d2b]">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#c02c28]">Carnitas El Rincón × 888 Marketing</p>
          <a href={other} className="rounded-full border-2 border-[#332d2b] px-4 py-1 text-sm font-semibold">{es ? "English" : "Español"}</a>
        </div>
        <h1 className="mt-2 text-4xl font-bold">{es ? "Lo que cuesta el sistema al mes" : "What the system costs per month"}</h1>
        <p className="mt-2 text-sm opacity-70">{es ? "Estimado al 21 de diciembre de 2026" : "Estimate as of 21 December 2026"}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#c02c28] p-6 text-white">
            <p className="text-sm uppercase opacity-80">{es ? "Hoy (piloto, ~16 tiendas)" : "Today (pilot, ~16 stores)"}</p>
            <p className="mt-1 text-4xl font-bold">$70–130</p>
            <p className="text-sm opacity-80">{es ? "al mes" : "per month"}</p>
          </div>
          <div className="rounded-2xl bg-[#332d2b] p-6 text-white">
            <p className="text-sm uppercase opacity-80">{es ? "Todo encendido, 20 tiendas" : "Everything on, 20 stores"}</p>
            <p className="mt-1 text-4xl font-bold">$300–700</p>
            <p className="text-sm opacity-80">{es ? "al mes · $15–35 por tienda" : "per month · $15–35 per store"}</p>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-bold">{es ? "Hoy" : "Today"}</h2>
        <Table rows={TODAY} lang={lang} />

        <h2 className="mt-12 text-2xl font-bold">{es ? "Con todo encendido en 20 tiendas" : "With everything on at 20 stores"}</h2>
        <p className="mt-2 text-base opacity-80">{es ? "Ventas de Clover, cámaras de caja, contestar teléfonos con IA, pagos en línea." : "Clover sales, register cameras, AI phone answering, online payments."}</p>
        <Table rows={FULL} lang={lang} />

        <h2 className="mt-12 text-2xl font-bold">{es ? "Cómo bajarlo" : "How to lower it"}</h2>
        <ul className="mt-3 list-disc pl-5 text-base leading-relaxed">
          <li>{es ? "Leer las fotos con un modelo de IA más económico: la IA cuesta de 3 a 5 veces menos." : "Read photos with a cheaper AI model: AI costs 3–5× less."}</li>
          <li>{es ? "Que cada cambio publique una sola vez en lugar de dos: $5–10 menos de hospedaje." : "Publish each change once instead of twice: $5–10 less hosting."}</li>
          <li>{es ? "Prender las cámaras tienda por tienda, empezando por Vallejo, y medir el ahorro antes de seguir." : "Turn cameras on store by store, starting with Vallejo, and measure the savings before going further."}</li>
        </ul>

        <section className="mt-12 rounded-2xl bg-[#fde5da] p-5">
          <ul className="list-disc pl-5 text-base leading-relaxed">{NOTES.map((n) => <li key={n.en}>{n[lang]}</li>)}</ul>
        </section>
      </div>
    </main>
  );
}
