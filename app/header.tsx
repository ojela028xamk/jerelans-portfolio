import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <div className="pt-5 pb-5">
      <div className="m-auto w-7xl">
        <h1 className="text-4xl font-heading font-bold">Sovelluskehityksen ratkaisut</h1>
        <p>Rakennan end-to-end web-sovelluksia.</p>
        <Button className="text-base p-5 cursor-pointer" variant="outline" size="lg">
          OTA YHTEYTTÄ
        </Button>
      </div>
    </div>
  );
}
