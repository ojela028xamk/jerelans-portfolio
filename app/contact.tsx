import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";

export function Contact() {
  return (
    <div className="text-black bg-neutral-50">
      <div className="max-w-7xl m-auto flex flex-col items-center gap-4 p-4 sm:p-8">
        <h1 className="mb-4">Ota yhteyttä</h1>
        <Button className="text-base p-5 cursor-pointer w-fit" size="lg">
          LinkedIn
        </Button>
        <div className="flex flex-row">
          <Mail /> <span className="ml-2">jerelansipii@outlook.com</span>
        </div>
        <div className="flex flex-row">
          <Phone /> <span className="ml-2">+358 407729448</span>
        </div>
      </div>
    </div>
  );
}
