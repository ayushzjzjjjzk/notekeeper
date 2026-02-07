import React from "react";
import Image from "next/image";

export default function Science({ className }: { className?: string }) {
  return (
    <Image 
      width={256}
      height={256}
      className={className}
      alt="science"
      src="/doodle/science-d.png"
    />
  )
}