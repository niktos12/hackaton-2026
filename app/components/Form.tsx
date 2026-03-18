"use client";

import { useState } from "react";

export default function Form() {
  const [phone, setPhone] = useState("");

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    const limited = digits.slice(0, 11);
    let formatted = "";
    if (limited.length > 0) {
      formatted = "+7";
      if (limited.length > 1) {
        formatted += " (" + limited.slice(1, 4);
      }
      if (limited.length >= 5) {
        formatted += ") " + limited.slice(4, 7);
      }
      if (limited.length >= 8) {
        formatted += "-" + limited.slice(7, 9);
      }
      if (limited.length >= 10) {
        formatted += "-" + limited.slice(9, 11);
      }
    }
    return formatted;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const formatted = formatPhone(raw);
    setPhone(formatted);
  };

  return (
    <div className="max-w-[728px] w-full mx-auto space-y-4 animate__animated animate__fadeIn">
      <h2 className="text-3xl font-bold text-[#2C2C2C] font-(family-name:--font-mont-alt) text-center">
        Заполни заявку
      </h2>
      <p className="text-gray-600 text-center">
        Мы свяжемся с вами в течение 24 часов
      </p>

      <form className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Имя *
            </label>
            <input
              type="text"
              placeholder="Введи своё имя"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Фамилия *
            </label>
            <input
              type="text"
              placeholder="Введи свою фамилию"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              placeholder="example@mail.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Телефон *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="+7 (999) 123-45-76"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Специальность *
            </label>
            <input
              type="text"
              placeholder="Введи свою специальность"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Курс *
            </label>
            <input
              type="text"
              placeholder="Введи свой курс"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Расскажи о себе
          </label>
          <textarea
            rows={4}
            placeholder="Почему хочешь присоединиться к нам?"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#636363] focus:border-transparent outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#774E76] text-white py-3 px-6 rounded-lg font-bold text-lg hover:bg-white hover:text-[#636363] hover:border-2 hover:border-[#636363] transition-colors flex items-center justify-center gap-2 hover:animate__pulse"
        >
          Отправить заявку
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </form>
    </div>
  );
}
