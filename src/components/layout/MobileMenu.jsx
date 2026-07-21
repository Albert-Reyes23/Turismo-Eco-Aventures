import { useEffect } from "react";

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 bg-black z-50 transform transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="p-6 flex justify-end">
        <button
          onClick={onClose}
          className="text-3xl"
        >
          ×
        </button>
      </div>

      <div className="flex flex-col items-center gap-8 mt-20 text-2xl">
        <a href="#home" onClick={onClose}>Home</a>
        <a href="#excursions" onClick={onClose}>Excursions</a>
        <a href="#about" onClick={onClose}>About</a>
        <a href="#faq" onClick={onClose}>FAQ</a>
        <a href="#contact" onClick={onClose}>Contact</a>
      </div>
    </div>
  );
}