"use client";
import { useInView } from "./hooks/useInView";

const Offer = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  const items = [
    {
      img: "unity.svg",
      title: "Сообщество.",
      text: "Найди единомышленников и новых друзей среди активных студентов.",
    },
    {
      img: "events.svg",
      title: "События.",
      text: "Участвуй в захватывающих мероприятиях, форумах и фестивалях.",
    },
    {
      img: "success.svg",
      title: "Достижения.",
      text: "Развивай навыки, побеждай в конкурсах и получай признание.",
    },
    {
      img: "care.svg",
      title: "Волонтёрство.",
      text: "Делай мир лучше через социальные и благотворительные проекты.",
    },
    {
      img: "creativity.svg",
      title: "Творчество.",
      text: "Реализуй свои креативные идеи и таланты в команде.",
    },
    {
      img: "growth.svg",
      title: "Карьера.",
      text: "Получай опыт, знакомства и возможности для роста.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] mx-auto container" ref={ref} id="directions">
      <h1
        className={`font-(family-name:--font-mont-alt) text-8xl ${
          inView ? "animate__animated animate__fadeInDown" : "opacity-0"
        }`}
      >
        Что мы предлагаем
      </h1>
      <h3
        className={`text-[40px] mt-2.5 ${
          inView
            ? "animate__animated animate__fadeInDown animate__delay-1s"
            : "opacity-0"
        }`}
      >
        Направления деятельности для твоего развития
      </h3>
      <div className="grid grid-cols-3 gap-7.5 mt-29">
        {items.map((item, index) => {
          const delayClass = index === 0 ? "" : `animate__delay-${index}s`;
          return (
            <div
              key={index}
              className={`bg-[#774E76] w-121.25 py-10 px-6 flex flex-col gap-4 rounded-2xl hover:animate__pulse ${
                inView
                  ? `animate__animated animate__fadeInUp ${delayClass}`
                  : "opacity-0"
              }`}
            >
              <img src={item.img} className="max-w-20" />
              <div>
                <h2 className="text-2xl text-[#FAFAFA] font-bold">
                  {item.title}
                </h2>
                <p className="text-2xl text-[#FAFAFA]">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Offer;
