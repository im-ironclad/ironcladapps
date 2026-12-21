import { AppSlider } from "@/components/app-slider";
import { apps } from "@/lib/apps";

export default function Home() {
  return (
    <main>
      <AppSlider apps={apps} />
    </main>
  );
}
