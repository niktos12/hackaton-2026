"use client";
import { useInView } from "./hooks/useInView";

const Footer = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`py-14.25 bg-[#774E76] ${
        inView ? "animate__animated animate__fadeInUp" : "opacity-0"
      }`}
    >
      <div className="flex flex-row gap-95 container mx-auto justify-center">
        <div className="flex flex-col">
          <div className="flex flex-row gap-3.5">
            <img src={"logo.svg"} />
            <div className="text-2xl text-white">
              <p className="tracking-[0.013em]">Студенческий</p>
              <p>Клуб СПО ТЛТ</p>
            </div>
          </div>
          <p className="text-white text-2xl font-light mt-2.5">
            Движение, которое объединяет активных,
            <br /> творческих и целеустремленных студентов
          </p>
        </div>
        <div className="flex flex-col">
          <h1 className="mb-8.75 text-2xl text-[#FAFAFA]">Навигация</h1>
          <div className="flex flex-col gap-6.25">
            <p className="text-[#FAFAFA] hover:animate__pulse">О движении</p>
            <p className="text-[#FAFAFA] hover:animate__pulse">Направления</p>
            <p className="text-[#FAFAFA] hover:animate__pulse">События</p>
            <p className="text-[#FAFAFA] hover:animate__pulse">Галерея</p>
          </div>
        </div>
        <div className="flex flex-col mb-18">
          <h1 className="mb-8.75 text-2xl text-[#FAFAFA]">Контакты</h1>
          <div className="flex flex-col gap-6.25">
            <p className="text-[#FAFAFA] hover:animate__pulse">
              г. Тольятти, ул. Молодежная, д.1
            </p>
            <p className="text-[#FAFAFA] hover:animate__pulse">
              +7 (800) 000-00-00
            </p>
            <p className="text-[#FAFAFA] hover:animate__pulse">
              studclubtlt@mail.ru
            </p>
          </div>
        </div>
      </div>
      <div className="h-px bg-[#c898c2] mx-auto container"></div>
      <div className="flex flex-row items-center justify-end container mx-auto mt-12.5">
        <div className="flex flex-row gap-2.5 mr-8.25 hover:animate__pulse">
          <img src={"vk.svg"} />
          <p className="text-[#FAFAFA]">ВКонтакте</p>
        </div>
        <div className="flex flex-row gap-2.5 hover:animate__pulse">
          <img src={"tg.svg"} />
          <p className="text-[#FAFAFA]">Telegram</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
