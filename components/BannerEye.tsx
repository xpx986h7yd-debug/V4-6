import Image from "next/image";

export default function BannerEye() {
  return (
    <section className="relative w-full h-[220px] md:h-[300px] overflow-hidden bg-black">
      <Image
        src="/bandeau-original.jpg"
        alt="Regard"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-red-600/20 mix-blend-screen halo-pulse pointer-events-none" />
    </section>
  );
}