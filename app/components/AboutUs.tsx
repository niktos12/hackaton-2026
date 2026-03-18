"use client";
import { useInView } from "./hooks/useInView";

const AboutUs = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <div className="min-h-screen bg-[#FAFAFA] mx-auto container" ref={ref} id="about">
      <h1
        className={`font-(family-name:--font-mont-alt) text-[64px] mb-24 ${
          inView ? "animate__animated animate__fadeInDown" : "opacity-0"
        }`}
      >
        <span className="text-[#774E76] font-semibold">Мы</span> — студенческое
        движение, которое создает возможности для развития, самореализации и
        достижения целей каждого участника
      </h1>
      <div className="grid grid-cols-3">
        {[
          {
            img: "unity.svg",
            title: "Единство.",
            text: "Мы верим в силу сообщества и взаимной поддержки.",
          },
          {
            img: "growth.svg",
            title: "Развитие.",
            text: "Постоянное самосовершенствование и достижение целей.",
          },
          {
            img: "care.svg",
            title: "Забота.",
            text: "Ответственность перед обществом и желание помогать.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className={`bg-[#774E76] w-121.25 py-10 px-6 flex flex-row gap-8 items-center rounded-2xl hover:animate__pulse ${
              inView
                ? `animate__animated animate__fadeInUp animate__delay-${index + 1}s`
                : "opacity-0"
            }`}
          >
            <img src={item.img} />
            <div>
              <h2 className="text-2xl text-[#FAFAFA] font-bold">
                {item.title}
              </h2>
              <p className="text-2xl text-[#FAFAFA]">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-6 mt-10.5">
        <div
          className={`bg-[#774E76] py-8 px-18 flex flex-row gap-7.5 items-center rounded-2xl w-full max-w-[738px] hover:animate__pulse ${
            inView
              ? "animate__animated animate__fadeInUp animate__delay-4s"
              : "opacity-0"
          }`}
        >
          <img src={"energy.svg"} />
          <div>
            <h2 className="text-2xl text-[#FAFAFA] font-bold">Энергия.</h2>
            <p className="text-2xl text-[#FAFAFA]">
              Активная позиция и стремление менять мир к лучшему.
            </p>
          </div>
        </div>
        <div
          className={`bg-[#774E76] py-8 px-18 flex flex-row gap-7.5 items-center rounded-2xl w-full max-w-[729px] hover:animate__pulse ${
            inView
              ? "animate__animated animate__fadeInUp animate__delay-5s"
              : "opacity-0"
          }`}
        >
          <img src={"success.svg"} />
          <div>
            <h2 className="text-2xl text-[#FAFAFA] font-bold">
              Коллективный успех.
            </h2>
            <p className="text-2xl text-[#FAFAFA]">
              Вместе мы достигаем большего, объединяя усилия и вдохновляя друг
              друга на достижение общих целей и мечты о светлом будущем.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
