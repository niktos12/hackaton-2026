"use client";
import { useInView } from "./hooks/useInView";

const Club = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <div className="min-h-screen bg-[#FAFAFA] mx-auto container" ref={ref}>
      <div
        className={`flex justify-between flex-row items-end ${inView ? "animate__animated animate__fadeIn" : "opacity-0"}`}
      >
        <h1 className="font-(family-name:--font-mont-alt) text-8xl">
          Жизнь в клубе
        </h1>
        <div className="flex flex-row gap-2.5 hover:animate__pulse">
          <img src={"arrow.svg"} />
          <p className="text-[#774E76] text-3xl">Все медиа</p>
        </div>
      </div>
      <div className="flex flex-row gap-6.5 mb-6.5 mt-22.5">
        {["pic1.svg", "pic2.svg", "pic3.svg"].map((src, index) => (
          <img
            key={src}
            src={src}
            className={`${inView ? `animate__animated animate__fadeInUp animate__delay-${index}s` : "opacity-0"} hover:animate__pulse`}
          />
        ))}
      </div>
      <div className="flex flex-row gap-6.5">
        {["pic4.svg", "pic5.svg", "pic6.svg"].map((src, index) => (
          <img
            key={src}
            src={src}
            className={`${inView ? `animate__animated animate__fadeInUp animate__delay-${index + 3}s` : "opacity-0"} hover:animate__pulse`}
          />
        ))}
      </div>
    </div>
  );
};

export default Club;
