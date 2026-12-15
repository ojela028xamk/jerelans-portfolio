import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Header() {
  return (
    <div className="bg-neutral-50">
      <div className="max-w-7xl m-auto pt-7 pd-7">
        <div className="flex border-2 p-2 gap-2">
          <div className="border-2 flex-3">
            <h1 className="mb-2">Sovelluskehityksen ratkaisut</h1>
            <h2 className="mb-2">Rakennan end-to-end web-sovelluksia.</h2>
            <Button className="text-base p-5 cursor-pointer" variant="outline" size="lg">
              PALKKAA MINUT
            </Button>
          </div>
          <div className="border-2 flex-2">
            <Image
              className="justify-self-center"
              src={"/globe.svg"}
              alt="Placeholder image"
              width={160}
              height={160}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
