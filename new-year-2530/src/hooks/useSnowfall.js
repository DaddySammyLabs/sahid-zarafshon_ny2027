import { useMemo } from "react";

export default function useSnowfall(count = 65) {
  return useMemo(() => {
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      size: `${3 + Math.random() * 7}px`,
      duration: `${8 + Math.random() * 14}s`,
      delay: `${Math.random() * -20}s`,
      drift: `${-35 + Math.random() * 70}px`,
      opacity: 0.35 + Math.random() * 0.6,
    }));
  }, [count]);
}
