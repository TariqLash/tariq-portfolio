import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white h-screen" >
      <h1 className="text-3xl font-bold text-center text-[#FFF8F0] absolute top-8 right-1/2 mr-5">Tariq Lashley</h1>
      <div className="text-center text-[#0F1108] absolute top-8 left-1/2 ml-5">
        Phone: (123) 456-7890
      </div>

      <div className="flex bg-blue-500  justify-between h-full">

        <div className="flex bg-[#0F1108] w-1/2 items-center justify-center">

          <h2 className="text-2xl font-semibold text-center text-[#FFF8F0] mt-4">With AI</h2>

        </div>

        <div className="flex bg-[#FFF8F0] w-1/2 items-center justify-center">

          <h2 className="text-2xl font-semibold text-center text-[#0F1108] mt-4">Without AI</h2>

        </div>
      </div>

    </div>

  );
}
