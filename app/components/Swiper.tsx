"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useInView } from "./hooks/useInView";

export default function VideoSwiper() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`relative w-full max-w-5xl mx-auto px-4 py-8 ${
        inView ? "animate__animated animate__fadeIn" : "opacity-0"
      }`}
    >
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
        }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        loop={true}
        className="rounded-2xl overflow-hidden shadow-xl"
      >
        <SwiperSlide>
          <div className="relative h-[400px] md:h-[500px] w-full">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="/video1.mp4"
              controls
              muted
              playsInline
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[400px] md:h-[500px] w-full">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="/video2.mp4"
              controls
              muted
              playsInline
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[400px] md:h-[500px] w-full">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="/video3.mp4"
              controls
              muted
              playsInline
            />
          </div>
        </SwiperSlide>
      </Swiper>

      <div className="custom-pagination flex justify-center mt-6 gap-2"></div>

      <button className="custom-prev absolute -left-20 top-1/2 transform -translate-y-1/2 z-10 bg-[#C898C2] hover:bg-[#b07ea8] text-[#774E76] rounded-full p-2 shadow-lg transition hidden md:block hover:animate__pulse">
        <img src={"arrow-swiper.svg"} className="rotate-180" />
      </button>
      <button className="custom-next absolute -right-20 top-1/2 transform -translate-y-1/2 z-10 bg-[#C898C2] hover:bg-[#b07ea8] text-[#774E76] rounded-full p-2 shadow-lg transition hidden md:block hover:animate__pulse">
        <img src={"arrow-swiper.svg"} />
      </button>

      <style jsx>{`
        :global(.custom-pagination .swiper-pagination-bullet) {
          width: 30px;
          height: 30px;
          background-color: #c898c2;
          opacity: 1;
          margin: 0 6px;
        }
        :global(.custom-pagination .swiper-pagination-bullet-active) {
          background-color: #774e76;
        }
      `}</style>
    </div>
  );
}
