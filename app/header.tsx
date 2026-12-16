import { Button } from "@/components/ui/button";
import { BriefcaseBusiness, BuildingComplexPlus, Euro } from "lucide-react";
import Image from "next/image";

export function Header() {
  return (
    <div className="text-white bg-neutral-800">
      <div className="max-w-7xl m-auto p-4 sm:p-8 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="lg:flex-3">
            <h1 className="mb-4 font-bold sm:text-5xl">Jere Länsipii</h1>
            <h2 className="mb-4 font-medium">Edistynyttä frontti- ja käyttöliittymäosaamista</h2>
            <p className="mb-4 text-[20px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <Button className="text-base p-5 cursor-pointer mb-4" variant="outline" size="lg">
              PALKKAA MINUT
            </Button>
            <p className="font-medium">Nämä madaltavat palkkauksen kynnystä:</p>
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
          <div className="justify-items-center content-center lg:flex-2">
            <Image src={"/globe.svg"} alt="Placeholder image" width={350} height={350} />
          </div>
        </div>
      </div>
    </div>
  );
}
