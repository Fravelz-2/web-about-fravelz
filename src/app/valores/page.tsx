import type { Metadata } from "next";
import { LifeFeature } from "@/features/life/LifeFeature";

/** Regenera cada hora: edad y fase actual se calculan con la fecha de hoy. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Valores",
  description:
    "Quién soy hoy: valores, hitos, mundos y hobbies.",
  alternates: { canonical: "/valores" },
};

export default function ValoresPage() {
  return (
    <main id="main-content">
      <LifeFeature />
    </main>
  );
}
