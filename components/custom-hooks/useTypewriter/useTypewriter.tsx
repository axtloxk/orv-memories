import { useState, useEffect } from "react";
function useTypewriter(
  text: string,
  ms: number,
  index: number,
  isInView: boolean,
) {
  const [currentIndex, setCurrentIndex] = useState(index);
  useEffect(() => {
    if (currentIndex < text.length && isInView) {
      const timeout = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, ms);
      return () => clearTimeout(timeout);
    }
  }, [text, ms, currentIndex, isInView]);
  return text.slice(0, currentIndex);
}

export default useTypewriter;
