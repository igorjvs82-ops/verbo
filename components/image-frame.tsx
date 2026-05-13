"use client";

import { useState } from "react";

type ImageFrameProps = {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
};

export function ImageFrame({ src, label, className = "", priority = false }: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`group relative overflow-hidden border border-bone/12 bg-graphite/45 ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover grayscale-[18%] contrast-110 saturate-[0.86] transition duration-700 group-hover:scale-[1.025]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/76 via-ink/8 to-transparent" />
      {failed && (
        <div className="absolute inset-0 flex items-end justify-between bg-[linear-gradient(135deg,rgba(44,44,43,.9),rgba(17,16,14,.98))] p-4">
          <span className="max-w-[13rem] text-[0.62rem] font-black uppercase tracking-wideplus text-bone/56">{label}</span>
          <span className="h-2 w-2 bg-rust" aria-hidden="true" />
        </div>
      )}
      <div className="absolute left-4 top-4 h-8 w-px bg-rust" aria-hidden="true" />
      <div className="absolute bottom-4 left-4 text-[0.58rem] font-black uppercase tracking-wideplus text-bone/65">{label}</div>
    </div>
  );
}
