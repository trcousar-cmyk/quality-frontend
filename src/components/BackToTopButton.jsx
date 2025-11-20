// frontend/src/components/BackToTopButton.jsx
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react"; // nice minimal icon

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <button onClick={scrollToTop} className="back-to-top">
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}
