/**
 * Registro único de URLs de todas las webs (idéntico en las webs de perfiles/).
 * En desarrollo cada web usa su puerto local único; en producción, su dominio.
 * `undefined` en producción = sin despliegue público (el enlace no se muestra).
 * Tabla completa de puertos y carpetas: perfiles/README.md.
 */

/**
 * Modo por defecto: "local" (puertos locales en dev) o "prod" (dominios reales).
 * Se cambia para todas las webs con `node webs-mode.mjs prod|local` (en perfiles/),
 * o puntualmente con NEXT_PUBLIC_WEBS_MODE.
 */
const DEFAULT_MODE: "local" | "prod" = "local"; // webs-mode
const mode = process.env.NEXT_PUBLIC_WEBS_MODE ?? DEFAULT_MODE;
const isDev = process.env.NODE_ENV === "development" && mode === "local";

export const WEB_PORTS = {
  portfolio: 3001,
  about: 3002,
  blender: 3003,
  fv: 3004,
  frontendMentor: 3006,
  fvStore: 3007,
  icfesMaster: 3008,
  notasHacking: 3009,
  starcrypt: 3010,
  webMarcadores: 3011,
  prosperity: 3012,
  todoList: 3013,
  comvelzAgency: 3014,
  videoStudio: 3015,
  ayudandoAndo: 3017,
  minutosBogota: 3018,
  perspectivaNoticias: 3019,
  spiderman: 3020,
  mejoresIdeas: 3021,
  geonexus: 3022,
  icfesAdmin: 3023,
} as const;

function pick(port: number, prod: string, path?: string): string;
function pick(port: number, prod: undefined, path?: string): string | undefined;
function pick(port: number, prod: string | undefined, path = "/") {
  return isDev ? `http://localhost:${port}${path}` : prod;
}

export const webs = {
  portfolio: pick(WEB_PORTS.portfolio, "https://web-fravelz.vercel.app/"),
  about: pick(WEB_PORTS.about, "https://web-about-fravelz.vercel.app/"),
  blender: pick(WEB_PORTS.blender, "https://web-blender-ten.vercel.app/"),
  fv: pick(WEB_PORTS.fv, "https://fv-hazel.vercel.app/"),
  frontendMentor: pick(
    WEB_PORTS.frontendMentor,
    "https://frontend-mentor-nextjs-one.vercel.app/",
  ),
  fvStore: pick(WEB_PORTS.fvStore, "https://fv-store-phi.vercel.app/"),
  icfesMaster: pick(WEB_PORTS.icfesMaster, "https://icfes-master.vercel.app/"),
  notasHacking: pick(
    WEB_PORTS.notasHacking,
    "https://fravelz.github.io/WEB-Notas-de-Hacking/",
    "/WEB-Notas-de-Hacking/",
  ),
  starcrypt: pick(WEB_PORTS.starcrypt, "https://starcrypt-fawn.vercel.app/"),
  webMarcadores: pick(WEB_PORTS.webMarcadores, "https://web-marcadores-woad.vercel.app/"),
  prosperity: pick(WEB_PORTS.prosperity, "https://web-prosperity.vercel.app/"),
  todoList: pick(WEB_PORTS.todoList, "https://web-to-do-list-pi.vercel.app/"),
  comvelzAgency: pick(WEB_PORTS.comvelzAgency, "https://comvelz-agency.vercel.app/"),
  videoStudio: pick(WEB_PORTS.videoStudio, "https://video-studio-nu.vercel.app/"),
  ayudandoAndo: pick(WEB_PORTS.ayudandoAndo, "https://ayudando-ando-beta.vercel.app/"),
  minutosBogota: pick(WEB_PORTS.minutosBogota, "https://minutos-bogota.vercel.app/"),
  perspectivaNoticias: pick(
    WEB_PORTS.perspectivaNoticias,
    "https://perspectiva-noticias.vercel.app/",
  ),
  spiderman: pick(WEB_PORTS.spiderman, "https://spiderman-bnd-landing-eight.vercel.app/"),
  mejoresIdeas: pick(WEB_PORTS.mejoresIdeas, "https://mejores-ideas-web.vercel.app/"),
  geonexus: pick(WEB_PORTS.geonexus, "https://geonexus-web.vercel.app/"),
  icfesAdmin: pick(WEB_PORTS.icfesAdmin, undefined),
} as const;

/**
 * Enlace a la sección de la app (`#app`) de una web, donde se descarga el APK.
 * `path` es la página pública que contiene esa sección (por defecto, la portada).
 * Sin URL base (web sin publicar) no hay enlace.
 */
export function appLink(url: string | undefined, path = "/"): string | undefined {
  if (!url) return undefined;
  const base = url.replace(/[#?].*$/, "").replace(/\/$/, "");
  return `${base}${path}#app`;
}
