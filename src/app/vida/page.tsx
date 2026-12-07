import type { Metadata } from "next";
import { FilmFeature } from "@/features/film/FilmFeature";

export const metadata: Metadata = {
  title: "Vida",
  description:
    "La historia íntima detrás de Fravelz, contada como una película de scroll.",
  alternates: { canonical: "/vida" },
};

export default function VidaPage() {
  return (
    <main id="main-content">
      <FilmFeature />
    </main>
  );
}
