"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  backgroundImage: string;
  buttonText: string;
  buttonLink: string;
}

interface HeroSliderProps {
  slides: Slide[];
  autoplay?: boolean;
  autoplayInterval?: number;
  overlayOpacity?: number;
  height?: string;
  alignment?: "left" | "center" | "right";
}

export default function HeroSlider({
  slides,
  autoplay = true,
  autoplayInterval = 5000,
  overlayOpacity = 0.3,
  height = "h-100",
  alignment = "center",
}: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const slide = slides[currentSlide];

  return (
    <section className={`${height} w-full relative overflow-hidden flex items-center`}>
      {/* Slides */}
      {slides.map((s, index) => (
        <div
          key={s.id}
          className={`absolute border-l border-r border-b inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${s.backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: overlayOpacity }}
          ></div>
        </div>
      ))}

      {/* Content */}
      <div className={`relative z-10 px-4 md:px-10 max-w-2xl ${alignmentClasses[alignment]} w-full`}>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
          {slide.title}
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mb-8">
          {slide.subtitle}
        </p>

        <Link
          href={slide.buttonLink}
          className="inline-block bg-amber-400 text-black font-bold px-8 py-3 rounded hover:bg-amber-300 transition duration-300 ease-in-out transform hover:scale-105"
        >
          {slide.buttonText}
        </Link>
      </div>

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? "bg-amber-400" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
