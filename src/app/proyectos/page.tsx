import type { Metadata } from "next";
import { MakerFeature } from "@/features/maker/MakerFeature";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Mis webs y perfiles: portafolio web, portafolio 3D en Blender, FV y perfil de GitHub.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  return (
    <main id="main-content">
      <MakerFeature />
    </main>
  );
}
