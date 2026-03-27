import PropertyScene from "./components/PropertyScene";
import { Content, Loader } from "./components/Overlay";

export default function Home() {
  return (
    <main className="selection:bg-black selection:text-white">
      <Loader />
      <PropertyScene />
      <Content />
    </main>
  );
}