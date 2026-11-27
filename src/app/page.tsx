import { FilmFeature } from "@/features/film/FilmFeature";
import { MakerFeature } from "@/features/maker/MakerFeature";
import { LifeFeature } from "@/features/life/LifeFeature";
import { ConnectFeature } from "@/features/connect/ConnectFeature";

export default function HomePage() {
  return (
    <main id="main-content">
      <FilmFeature />
      <MakerFeature />
      <LifeFeature />
      <ConnectFeature />
    </main>
  );
}
