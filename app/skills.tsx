export function Skills() {
  return (
    <div className="text-black bg-neutral-50">
      <div className="max-w-7xl m-auto p-4 text-center sm:p-8">
        <h1 className="mb-8">Frontend ja UI/UX-suunnittelu samassa paketissa</h1>
        <div className="grid grid-cols-3 gap-4">
          {["Taito1", "Taito2", "Taito3", "Taito4", "Taito5", "Taito6"].map((skill, index) => (
            <div key={index} className="border border-black rounded-md">
              <h2>{skill}</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
