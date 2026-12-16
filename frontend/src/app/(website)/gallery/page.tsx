export const metadata = { title: "Gallery" };
import Gallery from "@/components/Gallery";
import { Intro } from "@/components/Editorial";
export default function Page() {
  return (
    <main className="paper">
      <Intro label="The gallery" title="Inside LOTUS" />
      <Gallery />
    </main>
  );
}
