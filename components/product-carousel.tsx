"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  images: string[];
  alt: string;
};

export function ProductCarousel({ images, alt }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="space-y-4">
      <div className="glass relative overflow-hidden rounded-[2rem] p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,238,201,0.6),transparent_55%)]" />
        <div className="relative flex min-h-[380px] items-center justify-center">
          <Image
            src={images[activeIndex]}
            alt={`${alt} ${activeIndex + 1}`}
            width={640}
            height={640}
            className="h-auto max-h-[360px] w-auto object-contain"
            priority
          />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`glass overflow-hidden rounded-3xl border p-2 transition ${
              activeIndex === index
                ? "border-[var(--brand)] ring-2 ring-[rgba(47,125,50,0.18)]"
                : "border-transparent"
            }`}
          >
            <Image
              src={image}
              alt={`${alt} thumbnail ${index + 1}`}
              width={160}
              height={160}
              className="mx-auto h-16 w-auto object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
