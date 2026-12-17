import { About } from "./about";
import { Contact } from "./contact";
import { Header } from "./header";
import { Skills } from "./skills";

export default function Home() {
  return (
    <main>
      <Header />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
