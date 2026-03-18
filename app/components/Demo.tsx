"use client";
import { useInView } from "./hooks/useInView";
import SwiperComponent from "./Swiper";

const Demo = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <div className="min-h-screen bg-[#FAFAFA] mx-auto container" ref={ref}>
      <h1
        className={`text-[40px] text-center mt-10 mb-24 ${
          inView ? "animate__animated animate__fadeIn" : "opacity-0"
        }`}
      >
        Студенческий клуб — это не просто организация, это движение молодых,
        <br />
        активных и целеустремленных людей, которые хотят делать мир лучше.
      </h1>
      <SwiperComponent />
    </div>
  );
};

export default Demo;
