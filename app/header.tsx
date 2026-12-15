import { Button } from "@/components/ui/button";
import { BriefcaseBusiness, BuildingComplexPlus, Euro } from "lucide-react";
import Image from "next/image";

export function Header() {
  return (
    <div className="bg-neutral-50">
      <div className="max-w-7xl m-auto pt-7 pd-7">
        <div className="flex border-2 p-2 gap-2">
          <div className="border-2 flex-3">
            <h1 className="mb-4 font-bold">Sovelluskehityksen ratkaisut</h1>
            <p className="mb-4 text-[20px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <Button className="text-base p-5 cursor-pointer mb-4" variant="outline" size="lg">
              PALKKAA MINUT
            </Button>
            <p>
              <b>Nämä madaltavat palkkauksen kynnystä:</b>
            </p>
            <p>
              <Euro /> Palkkatuki 50% (enintään 1260 € / kk) max. 10kk.
            </p>
            <p>
              <BuildingComplexPlus /> Helsinki-lisää voidaan puoltaa 3. sektorin työnantajalle 50%
              (enintään 1500 € / kk) max. 12 kk.
            </p>
            <p>
              <BriefcaseBusiness /> Voin työskennellä koko- tai osa-aikaisesti paikan päällä tai
              etänä.
            </p>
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
