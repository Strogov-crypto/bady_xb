"use client";

import Link from "next/link";
import Navbar from "../../components/layout/Navbar";

import { useEffect, useState } from "react";

import {
  ArrowRight,
  CalendarDays,
  Newspaper,
  Sparkles,
} from "lucide-react";

import {
  motion,
  type Variants,
} from "framer-motion";

type NewsItem = {
  id: number;
  slug: string | null;
  title: string;
  excerpt: string;
  createdAt: string;
};

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
  },

  show: {
    opacity: 1,

    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.45,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNews() {
      try {
        setIsLoading(true);
        setError("");

        const res = await fetch("/api/news", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Не удалось загрузить новости");
        }

        const data: NewsItem[] = await res.json();

        setNews(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Ошибка загрузки новостей:", err);

        setError(
          "Не удалось загрузить новости. Попробуйте обновить страницу.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadNews();
  }, []);

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#050505]
        text-white
      "
    >
      <Navbar />

      {/* Основное свечение */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-16
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          blur-[190px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.16)",
        }}
      />

      {/* Боковые свечения */}

      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/2
          h-96
          w-96
          rounded-full
          blur-[180px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.06)",
        }}
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-1/3
          h-96
          w-96
          rounded-full
          blur-[180px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.06)",
        }}
      />

      <section
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-5
          pb-24
          pt-36
          sm:px-6
        "
      >
        {/* HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="text-center"
        >
          <div
            className="
              mx-auto
              flex
              w-fit
              items-center
              gap-2
              rounded-full
              border
              px-5
              py-2
              text-sm
              font-bold
            "
            style={{
              color: "var(--primary-light)",

              backgroundColor:
                "rgb(var(--primary-rgb) / 0.12)",

              borderColor:
                "rgb(var(--primary-rgb) / 0.25)",
            }}
          >
            <Sparkles size={16} />

            Новости сервера
          </div>

          <h1
            className="
              mt-7
              text-5xl
              font-black
              tracking-tight
              sm:text-6xl
              md:text-7xl
            "
          >
            Новости{" "}

            <span
              className="
                bg-clip-text
                text-transparent
              "
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--primary-light), var(--primary), #ffffff)",
              }}
            >
              FLORIDA
            </span>
          </h1>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-base
              leading-relaxed
              text-zinc-400
              sm:text-lg
            "
          >
            Следите за обновлениями, ивентами и новыми
            возможностями сервера 🌴
          </p>
        </motion.div>

        {/* LOADING */}

        {isLoading && (
          <div
            className="
              mt-20
              flex
              flex-col
              items-center
              justify-center
              gap-4
            "
          >
            <div
              className="
                h-11
                w-11
                animate-spin
                rounded-full
                border-4
                border-white/10
              "
              style={{
                borderTopColor: "var(--primary)",
              }}
            />

            <p className="text-zinc-400">
              Загружаем новости...
            </p>
          </div>
        )}

        {/* ERROR */}

        {!isLoading && error && (
          <div
            className="
              mx-auto
              mt-16
              max-w-xl
              rounded-3xl
              border
              border-red-500/20
              bg-red-500/10
              p-8
              text-center
            "
          >
            <p className="font-semibold text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* EMPTY */}

        {!isLoading && !error && news.length === 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="
              mx-auto
              mt-16
              max-w-xl
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              p-10
              text-center
              backdrop-blur-xl
            "
          >
            <div
              className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
              "
              style={{
                color: "var(--primary-light)",

                backgroundColor:
                  "rgb(var(--primary-rgb) / 0.13)",
              }}
            >
              <Newspaper size={38} />
            </div>

            <h2 className="mt-6 text-2xl font-black">
              Новостей пока нет
            </h2>

            <p className="mt-3 text-zinc-400">
              Здесь появятся обновления сервера,
              объявления и информация об ивентах.
            </p>
          </motion.div>
        )}

        {/* NEWS GRID */}

        {!isLoading && !error && news.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="
              mt-16
              grid
              gap-7
              md:grid-cols-2
              xl:grid-cols-3
            "
          >
            {news.map((item) => {
              const newsUrl =
                `/news/${item.slug || item.id}`;

              return (
                <motion.article
                  variants={cardVariants}
                  key={item.id}
                  className="
                    group
                    relative
                    flex
                    min-h-[320px]
                    flex-col
                    overflow-hidden
                    rounded-[32px]
                    border
                    border-white/10
                    bg-white/[0.045]
                    p-7
                    backdrop-blur-xl
                    transition
                    duration-300
                    hover:-translate-y-2
                  "
                  onMouseEnter={(event) => {
                    event.currentTarget.style.borderColor =
                      "rgb(var(--primary-rgb) / 0.35)";

                    event.currentTarget.style.boxShadow =
                      "0 24px 70px rgb(var(--primary-rgb) / 0.1)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.borderColor =
                      "rgb(255 255 255 / 0.1)";

                    event.currentTarget.style.boxShadow =
                      "none";
                  }}
                >
                  {/* Свечение карточки */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      -right-12
                      -top-12
                      h-40
                      w-40
                      rounded-full
                      blur-3xl
                      transition
                      duration-300
                      group-hover:scale-125
                    "
                    style={{
                      backgroundColor:
                        "rgb(var(--primary-rgb) / 0.18)",
                    }}
                  />

                  {/* Верхняя линия */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      left-8
                      right-8
                      top-0
                      h-px
                    "
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, transparent, rgb(var(--primary-rgb) / 0.55), transparent)",
                    }}
                  />

                  <div
                    className="
                      relative
                      z-10
                      flex
                      h-full
                      flex-1
                      flex-col
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-sm
                        font-semibold
                      "
                      style={{
                        color: "var(--primary-light)",
                      }}
                    >
                      <CalendarDays size={16} />

                      {new Date(
                        item.createdAt,
                      ).toLocaleDateString("ru-RU", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </div>

                    <h2
                      className="
                        mt-6
                        text-2xl
                        font-black
                        leading-tight
                        tracking-tight
                      "
                    >
                      {item.title}
                    </h2>

                    <p
                      className="
                        mt-4
                        line-clamp-3
                        leading-relaxed
                        text-zinc-400
                      "
                    >
                      {item.excerpt ||
                        "Подробности новости доступны на отдельной странице."}
                    </p>

                    <Link
                      href={newsUrl}
                      className="
                        mt-auto
                        inline-flex
                        w-fit
                        items-center
                        gap-2
                        rounded-xl
                        px-5
                        py-3
                        font-bold
                        transition
                        duration-300
                        hover:scale-[1.03]
                      "
                      style={{
                        backgroundColor:
                          "var(--primary-light)",

                        color:
                          "var(--primary-contrast)",

                        boxShadow:
                          "0 10px 30px rgb(var(--primary-rgb) / 0.18)",
                      }}
                    >
                      Читать

                      <ArrowRight
                        size={18}
                        className="
                          transition-transform
                          duration-300
                          group-hover:translate-x-1
                        "
                      />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </section>
    </main>
  );
}