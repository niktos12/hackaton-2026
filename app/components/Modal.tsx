"use client";

import { useEffect, useState } from "react";
import "animate.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      setClosing(false);
    } else {
      setClosing(true);
    }
  }, [isOpen]);

  const handleAnimationEnd = () => {
    if (closing) {
      setIsMounted(false);
      setClosing(false);
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate__animated ${
        closing ? "animate__fadeOut" : "animate__fadeIn"
      }`}
      onClick={onClose}
      onAnimationEnd={handleAnimationEnd}
    >
      <div
        className={`bg-white rounded-2xl max-w-182 w-full max-h-[90vh] overflow-y-auto p-12 shadow-xl animate__animated ${
          closing ? "animate__slideOutUp" : "animate__slideInDown"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {children}
      </div>
    </div>
  );
}
