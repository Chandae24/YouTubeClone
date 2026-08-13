import Image from "next/image";
export default function page() {
  return (
    <div>
      <Image src="images/youtube.svg" width={50} height={30} alt="Logo" />
      <p className="text-xl font-semibold tracking-tight">Youtube Clone</p>
    </div>
  )
};
