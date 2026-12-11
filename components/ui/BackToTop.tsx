"use client";

import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackToTop() {

  const [show, setShow] = useState(false);

  useEffect(() => {

    let frame = 0;

    const update = () => {
      frame = 0;
      setShow(window.scrollY > 500);
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  if (!show) return null;

  return (

    <motion.button
      initial={{
        opacity: 0,
        scale: .5,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      exit={{
        opacity: 0,
      }}
      whileHover={{
        scale: 1.1,
        y: -4,
      }}
      whileTap={{
        scale: .95,
      }}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="
        fixed
        bottom-8
        right-8
        z-50
        rounded-full
        border
        border-purple-500/20
        bg-[#130d1d]/90
        p-4
        backdrop-blur-xl
        transition-all
        hover:border-purple-400
        hover:shadow-[0_0_35px_#a855f7]
      "
    >

      <ArrowUp
        size={24}
        className="text-purple-300"
      />

    </motion.button>

  );

}