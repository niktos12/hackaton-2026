'use client';

import { useState } from 'react';
import { useInView } from './hooks/useInView';
import Modal from './Modal';
import Form from './Form';

const Main = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToAbout = () => {
    const about = document.getElementById('about');
    if (about) {
      about.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div
        ref={ref}
        className="min-h-screen bg-[#FAFAFA] flex flex-row gap-14 bg-[url(/bg.png)] bg-right bg-cover relative"
      >
        <div
          className={`flex flex-col gap-8 ml-40.5 mt-34 transition-opacity duration-1000 ${
            inView ? 'animate__animated animate__fadeInLeft' : 'opacity-0'
          }`}
        >
          <h1 className="text-8xl font-(family-name:--font-mont-alt)">
            Студенческий
            <br /> клуб
          </h1>
          <p
            className={`font-light text-3xl mb-5 transition-opacity duration-1000 delay-300 ${
              inView ? 'animate__animated animate__fadeInLeft' : 'opacity-0'
            }`}
          >
            Движение, которое объединяет активных, творческих
            <br /> и целеустремленных студентов
          </p>
          <div
            className={`flex flex-row gap-6 transition-opacity duration-1000 delay-500 ${
              inView ? 'animate__animated animate__fadeInUp' : 'opacity-0'
            }`}
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#774E76] text-white flex flex-row gap-2.5 text-2xl rounded-2xl py-3 px-6 hover:animate__pulse"
            >
              Стать участником <img src="arrow-right.svg" />
            </button>
            <button
              onClick={scrollToAbout}
              className="bg-[#c898c2] text-white flex flex-row gap-2.5 text-2xl rounded-2xl py-3 px-6 hover:animate__pulse"
            >
              Узнать больше <img src="arrow-right.svg" />
            </button>
          </div>
        </div>
        <div
          className={`absolute bg-[#c892c2] rounded-2xl p-3.5 flex flex-row gap-2.5 items-center right-38 bottom-32 transition-opacity duration-1000 delay-700 ${
            inView ? 'animate__animated animate__fadeInRight' : 'opacity-0'
          }`}
        >
          <div className="bg-[#774e76] p-3.5 py-5 rounded-[999px] flex items-center text-[#FAFAFA]">
            <p className="text-2xl">2,1K</p>
          </div>
          <p className="text-2xl text-[#FAFAFA]">
            Активных
            <br /> участников
          </p>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <Form />
      </Modal>
    </>
  );
};

export default Main;