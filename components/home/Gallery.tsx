"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSettings } from "../../app/hooks/useSettings";

const screenshots = [
  {
    title: "Спавн",
    image: "/gallery/spawn.webp",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Выживание",
    image: "/gallery/survival.webp",
    className: "",
  },
  {
    title: "Красивые биомы",
    image: "/gallery/biomes.webp",
    className: "",
  },
  {
    title: "Пейзажи",
    image: "/gallery/events.webp",
    className: "",
  },
  {
    title: "Постройки игроков",
    image: "/gallery/builds.webp",
    className: "md:col-span-2",
  },
];

export default function Gallery() {
  const settings = useSettings();
  return (
    <section className="bg-[#09090B] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .5 }}
          className="mb-14 text-center"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-green-400">
            Галерея
          </span>

          <h2 className="mt-4 text-4xl font-black text-white">
            Исследуйте мир {settings?.projectName ?? "FLORIDA"}
          </h2>

        </motion.div>

        <div className="grid auto-rows-[260px] gap-6 md:grid-cols-3">

          {screenshots.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 ${item.className}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-6">

                <h3 className="text-2xl font-bold text-white">
                  {item.title}
                </h3>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}