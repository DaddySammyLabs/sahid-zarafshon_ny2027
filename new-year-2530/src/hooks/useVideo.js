import { useState } from "react";

export default function useVideo() {
  const [isOpen, setIsOpen] = useState(false);

  const openVideo = () => setIsOpen(true);
  const closeVideo = () => setIsOpen(false);

  return {
    isOpen,
    openVideo,
    closeVideo,
  };
}
