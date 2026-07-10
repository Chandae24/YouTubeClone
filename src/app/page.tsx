import Image from "next/image";
export default function page() {
  return (
    <div>
      <Image src="images/youtube.svg" alt="Logo" width={500} height={300} />
      <p className="text-xl font-semibold tracking-tight">Youtube Clone</p>
    </div>
  )
}
