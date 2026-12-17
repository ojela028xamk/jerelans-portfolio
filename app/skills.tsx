import { SkillItem } from "@/app/skillItem";

export function Skills() {
  return (
    <div className="text-black bg-neutral-50">
      <div className="max-w-7xl m-auto p-4 sm:p-8">
        <h1 className="mb-8 text-center">Frontend ja UI/UX-suunnittelu samassa paketissa</h1>
        <div className="flex flex-col lg:flex-row gap-4">
          {["Frontend", "UI/UX", "Suunnittelu"].map((skill, index) => (
            <SkillItem key={index} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}
