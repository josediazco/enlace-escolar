"use client";

import { useState } from "react";

export function AccreditationMark({
  src,
  alt,
  mark,
  caption,
}: {
  src: string;
  alt: string;
  mark: string;
  caption: string;
}) {
  const [missing, setMissing] = useState(false);

  return (
    <div className="flex h-24 items-center justify-center rounded-xl border border-[#0F2A44]/10 bg-white px-4">
      {missing ? (
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.14em] text-[#0F2A44] uppercase">
            {mark}
          </p>
          <p className="mt-1 text-xs leading-5 text-[#64748B]">{caption}</p>
        </div>
      ) : (
        // Official files can replace the wordmarks in /public/logos.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          width={280}
          height={72}
          className="h-14 w-auto max-w-full"
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}
