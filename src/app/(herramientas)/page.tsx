import type { Metadata } from "next";
import InicioPage from "@/features/herramientas/inicio/InicioPage";
import { inicioMetadata } from "@/features/herramientas/inicio/metadata";

/** Regenera cada hora: la fase actual se calcula con la fecha de hoy. */
export const revalidate = 3600;

export const metadata: Metadata = inicioMetadata;
export default InicioPage;
