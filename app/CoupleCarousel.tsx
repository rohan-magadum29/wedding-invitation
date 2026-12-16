
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import {
  Autoplay,
  EffectCoverflow,
  Pagination,
} from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const images = [
  "/Images/Couple-1.jpeg",
  "/Images/Couple-2.jpeg",
  "/Images/Couple-3.jpeg",
  "/Images/Couple-4.jpeg",
  "/Images/Couple-5.jpeg",
  "/Images/Couple-6.jpeg",
];

export default function CoupleCarousel() {
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const swiper = swiperRef.current;

        if (!swiper || swiper.destroyed) return;

        if (entry.isIntersecting) {
          swiper.autoplay.start();
        } else {
          swiper.autoplay.stop();
        }
      },
      {
        threshold: 0.75,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full px-2 md:px-48"
    >
      <div className="text-center mb-8 text-primary">
        <p className="text-4xl font-semibold">Our Memories</p>
        <h2 className="text-3xl mt-3 font-medium">
          Together Forever
        </h2>
      </div>

      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          swiper.autoplay.stop();
        }}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        effect="coverflow"
        centeredSlides
        grabCursor
        slidesPerView={1.5}
        speed={1000}
        coverflowEffect={{
          rotate: 10,
          stretch: 10,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop
        // pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2.5 },
          1024: { slidesPerView: 2.5 },
        }}
        className="couple-swiper pb-12!"
      >
        {images.map((src, index) => (
          <SwiperSlide key={src}>
            <div className="relative aspect-3/4 rounded-xl border border-primary shadow-xl overflow-hidden">
              <Image
                src={src}
                alt={`Pooja and Dhananjay - Memory ${index + 1}`}
                fill
                loading={index === 0 ? "eager" : "lazy" }
                sizes="(max-width: 640px) 80vw, 50vw"
                className="object-cover rounded-xl"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
