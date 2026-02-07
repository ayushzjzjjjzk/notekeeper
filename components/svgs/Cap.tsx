import React from "react";
import Image from "next/image";

export default function Cap({ className }: { className?: string }) {
  return (
    <div className={className + " relative overflow-visible"}>
      <Image
        src="/doodle/cap_d.png"
        alt="cap"
        fill
        sizes="(max-width: 640px) 6rem, 16rem"
        style={{ objectFit: "contain" }}
      />
    </div>
  );
}