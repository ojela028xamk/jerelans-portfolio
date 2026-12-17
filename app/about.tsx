import Image from "next/image";

export function About() {
  return (
    <div className="text-white bg-neutral-800">
      <div className="max-w-7xl m-auto p-4 sm:p-8">
        <h1 className="mb-4 text-center">Tietoa minusta</h1>
        <div className="flex flex-col gap-4 lg:flex-row bg-neutral-700 rounded-md p-8">
          <div className="lg:flex-3">
            <h2 className="mb-4">Kuka olen?</h2>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="mb-4">Mitä haluan opetella seuraavaksi?</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div className="justify-items-center content-center lg:flex-2">
            <Image
              className="border-2 border-pink-500 rounded-md"
              src={"/globe.svg"}
              alt="Placeholder image"
              width={200}
              height={200}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
