import { FeaturePageShell } from "@/components/herramientas/FeaturePageShell";
import { HoraSection } from "@/features/herramientas/hora/components/HoraSection";

export default function HoraPage() {
  return (
    <FeaturePageShell
      title="Hora mundial"
      description="Hora actual en las capitales de las 8 principales potencias mundiales y Colombia."
    >
      <HoraSection />
    </FeaturePageShell>
  );
}
