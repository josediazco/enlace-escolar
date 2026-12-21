import Image from "next/image";

export function AccreditationMark({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <figure className="flex h-full items-center justify-center rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Image
        src={src}
        alt={alt}
        width={500}
        height={500}
        className="size-36 object-contain sm:size-40"
      />
    </figure>
  );
}
