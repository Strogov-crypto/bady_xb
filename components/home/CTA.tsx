"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock3,
} from "lucide-react";

export default function PurchaseCard() {
  return (
    <section className="bg-[#09090B] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            relative
            overflow-hidden
            rounded-[32px]
            border
            p-10
            md:p-14
          "
          style={{
            borderColor:
              "rgb(var(--primary-rgb) / 0.25)",

            backgroundImage:
              "linear-gradient(to bottom right, var(--primary-dark), var(--primary), var(--primary-darker))",

            boxShadow:
              "0 30px 100px rgb(var(--primary-rgb) / 0.18)",
          }}
        >
          {/* Декор */}

          <div
            className="
              absolute
              -right-24
              -top-24
              h-72
              w-72
              rounded-full
              bg-white/10
              blur-3xl
            "
          />

          <div
            className="
              absolute
              -bottom-20
              -left-20
              h-72
              w-72
              rounded-full
              bg-black/20
              blur-3xl
            "
          />

          <div
            className="
              relative
              z-10
              grid
              items-center
              gap-14
              lg:grid-cols-2
            "
          >
            {/* Левая часть */}

            <div>
              <span
                className="
                  rounded-full
                  border
                  border-white/10
                  bg-white/15
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-white
                "
              >
                🎮 Доступ открывается автоматически
              </span>

              <h2
                className="
                  mt-6
                  text-5xl
                  font-black
                  leading-tight
                  text-white
                "
              >
                Начните играть
                <br />
                уже сегодня
              </h2>

              <p
                className="
                  mt-6
                  max-w-lg
                  text-lg
                  text-white/90
                "
              >
                После успешной оплаты мы автоматически
                проверим ваш ник, получим UUID и добавим
                аккаунт в whitelist.
              </p>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="text-white" />
                  Без ожидания администрации
                </div>

                <div className="flex items-center gap-3 text-white">
                  <ShieldCheck className="text-white" />
                  Автоматическое добавление в whitelist
                </div>

                <div className="flex items-center gap-3 text-white">
                  <Clock3 className="text-white" />
                  Обычно занимает меньше минуты
                </div>
              </div>
            </div>

            {/* Правая часть */}

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-black/20
                p-8
                backdrop-blur-md
              "
            >
              <p className="text-center text-white/80">
                Стоимость проходки
              </p>

              <h3
                className="
                  mt-3
                  text-center
                  text-6xl
                  font-black
                  text-white
                "
              >
                299 ₽
              </h3>

              <p className="mt-5 text-center text-white/80">
                Ключ на сезон
              </p>

              <Link
                href="/buy"
                className="
                  mt-10
                  flex
                  h-16
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-white
                  text-lg
                  font-bold
                  transition
                  hover:scale-[1.02]
                  hover:bg-zinc-100
                "
                style={{
                  color: "var(--primary-dark)",
                }}
              >
                Начать играть
                <ArrowRight size={22} />
              </Link>

              <div className="mt-8 space-y-3 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>Whitelist</span>
                  <span>✓</span>
                </div>

                <div className="flex justify-between">
                  <span>Проверка ника</span>
                  <span>✓</span>
                </div>

                <div className="flex justify-between">
                  <span>
                    Автоматическая выдача доступа
                  </span>
                  <span>✓</span>
                </div>

                <div className="flex justify-between">
                  <span>Поддержка</span>
                  <span>24/7</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}