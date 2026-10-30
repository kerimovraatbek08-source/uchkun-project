"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Имитация плавного прогресса загрузки от 0 до 100%
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsFading(true), 200); // Запуск анимации исчезновения
          setTimeout(() => setIsVisible(false), 700); // Полное удаление из DOM
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white overflow-hidden transition-opacity duration-700 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Декоративные элементы по углам */}
      
      {/* Верхний левый угол: плавная линия с точкой */}
      <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none">
        <svg className="w-full h-full text-[#002aa5]" viewBox="0 0 200 200" fill="none">
          <path d="M-20 40 Q 70 40, 110 130" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="61" cy="62" r="4" fill="currentColor" />
        </svg>
      </div>

      {/* Верхний правый угол: пересекающиеся синие полупрозрачные круги */}
      <div className="absolute -top-16 -right-16 w-96 h-96 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#d0dbfc] opacity-60 blur-xl" />
        <div className="absolute top-8 right-8 w-80 h-80 rounded-full bg-[#3b6fe8] opacity-25" />
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#1b44b8] opacity-40" />
      </div>

      {/* Нижний левый угол: синие круги */}
      <div className="absolute -bottom-16 -left-16 w-80 h-80 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#d0dbfc] opacity-70 blur-md" />
        <div className="absolute bottom-4 left-4 w-52 h-52 rounded-full bg-[#3b6fe8] opacity-30" />
      </div>

      {/* Нижний правый угол: плавная линия с точкой */}
      <div className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none">
        <svg className="w-full h-full text-[#002aa5]" viewBox="0 0 200 200" fill="none">
          <path d="M220 160 Q 130 160, 90 70" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="139" cy="138" r="4" fill="currentColor" />
        </svg>
      </div>

      {/* Центральный блок лоадера */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Стопка концентрических кругов и вращающееся кольцо */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* Внутренние многослойные синие круги */}
          <div className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center shadow-inner p-2.5">
            <div className="w-20 h-20 rounded-full bg-blue-700 flex items-center justify-center shadow-md">
              <div className="w-12 h-12 rounded-full bg-blue-900 shadow-inner" />
            </div>
          </div>

          {/* Внешнее анимированное кольцо с точкой */}
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: "2.5s" }}>
            <svg className="w-full h-full text-[#002aa5]" viewBox="0 0 100 100" fill="none">
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="210"
                strokeDashoffset="65"
                strokeLinecap="round"
              />
              {/* Точка на конце дуги */}
              <circle cx="94" cy="50" r="3.5" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Индикатор процентов и подпись */}
        <div className="mt-6 text-center">
          <div className="text-[30px] font-bold tracking-tight text-[#002aa5]">
            {Math.min(progress, 100)}%
          </div>
          <div className="text-[15px] font-medium text-[#002aa5] tracking-wide mt-0.5">
            Загрузка
          </div>
        </div>
      </div>
    </div>
  );
}