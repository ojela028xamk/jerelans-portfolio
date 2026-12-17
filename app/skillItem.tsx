import { Card, CardContent } from "@/components/ui/card";
import { Euro } from "lucide-react";

interface SkillItemProps {
  skill: string;
}

export function SkillItem({ skill }: SkillItemProps) {
  return (
    <Card className="rounded-md bg-neutral-700 text-white">
      <CardContent className="p-4">
        <div className="flex items-center mb-4">
          <div className="bg-white size-fit rounded-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <Euro className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          <h2 className="ml-2">{skill}</h2>
        </div>
        <p className="text-white mb-4 text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
        </p>
        <div className="flex gap-2">
          {["Esimerkki1", "Esimerkki2"].map((item, index) => (
            <div
              key={index}
              className="text-black bg-white text-base items-center rounded-md px-2 py-1"
            >
              <span>{item}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
