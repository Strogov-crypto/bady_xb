"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";


export default function AnimatedArticle({
  children
}: {
  children: ReactNode;
}) {


  return (

    <motion.article

      initial={{
        opacity:0,
        y:30
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:.5
      }}

      className="
      mt-10
      rounded-[40px]
      border
      border-white/10
      bg-white/5
      p-8
      backdrop-blur-xl
      md:p-12
      "

    >

      {children}

    </motion.article>

  );

}