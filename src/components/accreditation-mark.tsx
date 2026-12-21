import Image from "next/image";

export function AccreditationMark({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    <figure className="flex h-full flex-col items-center rounded-xl border border-slate-200 bg-white px-6 py-6 shadow-sm">
      <div className="flex h-20 w-full items-center justify-center">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-16 w-auto max-w-full object-contain sm:h-20"
        />
      </div>
      <figcaption className="mt-4 text-center text-sm leading-5 text-[#0F2A44]">
        {caption}
      </figcaption>
    </figure>
  );
}
