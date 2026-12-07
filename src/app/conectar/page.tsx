import type { Metadata } from "next";
import { ConnectFeature } from "@/features/connect/ConnectFeature";

export const metadata: Metadata = {
  title: "Conectar",
  description:
    "Cómo encontrarme y seguir los canales.",
  alternates: { canonical: "/conectar" },
};

export default function ConectarPage() {
  return (
    <main id="main-content">
      <ConnectFeature />
    </main>
  );
}
