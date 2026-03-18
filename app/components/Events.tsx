"use client";
import { useInView } from "./hooks/useInView";

const Events = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <div className="min-h-screen bg-[#FAFAFA] mx-auto container" ref={ref} id="events">
      <h1
        className={`font-(family-name:--font-mont-alt) text-8xl ${
          inView ? "animate__animated animate__fadeInDown" : "opacity-0"
        }`}
      >
        Будь в центре{" "}
        <span className="font-semibold text-[#774E76]">событий</span>
      </h1>
      <div className="flex flex-col gap-11 mt-16">
        {[
          {
            day: "23",
            month: "Февраля",
            title: "Споем под гитару.",
            text: "Умеешь играть на гитаре? Тогда у тебя появилась возможность заявить о себе, раскрыть свои артистические способности, вокальные данные и умение виртуозно играть на гитаре, мы объявляем фестиваль самодеятельного творчества.",
            img: "1.svg",
          },
          {
            day: "06",
            month: "Ноября",
            title: "Студенты за спорт.",
            text: 'Спорт - это биение твоего сердца, твоё дыхание, это твой ритм жизни! Самые спортивные студенты ГБПОУ «ТСЭК» объявляют конкурс "Студенты за спорт"!',
            img: "2.svg",
          },
          {
            day: "15",
            month: "Мая",
            title: "Вторая жизнь мусора",
            text: "Мы привыкли видеть мусор как нечто ненужное и бесполезное, но на самом деле каждый выброшенный предмет способен обрести вторую жизнь.",
            img: "3.svg",
          },
        ].map((event, index) => (
          <div
            key={index}
            className={`flex flex-row rounded-2xl hover:animate__pulse ${
              inView
                ? `animate__animated animate__fadeInLeft animate__delay-${index}s`
                : "opacity-0"
            }`}
          >
            <div className="bg-[#774E76] flex flex-col items-center rounded-bl-2xl rounded-tl-2xl p-8">
              <h1 className="text-[#FAFAFA] text-8xl">{event.day}</h1>
              <h1 className="text-[#FAFAFA] text-2xl">{event.month}</h1>
            </div>
            <div className="flex flex-col bg-[#c898c2] max-w-[920px] pl-3 pr-6 pt-4">
              <h2 className="text-2xl font-bold text-[#FAFAFA] mb-3">
                {event.title}
              </h2>
              <p className="text-2xl text-[#FAFAFA]">{event.text}</p>
            </div>
            <img src={event.img} className="rounded-br-2xl rounded-tr-2xl" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
