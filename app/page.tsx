import { AppSlider } from "@/components/app-slider";
import { slides } from "@/lib/slides";

export default function Home() {
  return (
    <main>
      <AppSlider slides={slides} />
    </main>
  );
}
