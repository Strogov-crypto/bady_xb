"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faq = [
  {
    question: "Как попасть на сервер?",
    answer:
      "Нажмите «Начать играть», введите свой ник Minecraft, оплатите проходку и мы автоматически добавим вас в whitelist.",
  },
  {
    question: "Через сколько я смогу зайти?",
    answer:
      "Обычно доступ появляется в течение нескольких секунд после успешной оплаты.",
  },
  {
    question: "Какая версия Minecraft поддерживается?",
    answer:
      "Сервер работает на последней актуальной версии Minecraft. Точная версия всегда указана на главной странице.",
  },
  {
    question: "Нужна ли лицензия Minecraft?",
    answer:
      "Да. Для игры необходим лицензионный аккаунт Minecraft, чтобы мы могли получить UUID вашего персонажа.",
  },
  {
    question: "Если я ошибся в нике?",
    answer:
      "Если вы указали неправильный ник, обратитесь в поддержку. Мы поможем исправить его.",
  },
  {
    question: "Можно вернуть деньги?",
    answer:
      "Возврат рассматривается администрацией индивидуально. Если доступ уже был активирован, возврат обычно невозможен.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#09090B] py-24">
      <div className="mx-auto max-w-4xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-green-400">
            FAQ
          </span>

          <h2 className="mt-4 text-4xl font-black text-white">
            Часто задаваемые вопросы
          </h2>

          <p className="mt-5 text-zinc-400">
            Ответы на самые популярные вопросы игроков.
          </p>
        </motion.div>

        <div className="space-y-4">

          {faq.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
              >

                <button
                  onClick={() =>
                    setOpen(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-semibold text-white">
                    {item.question}
                  </span>

                  <ChevronDown
                    size={22}
                    className={`transition ${
                      isOpen ? "rotate-180 text-green-400" : "text-zinc-500"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>

                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: .25,
                      }}
                    >
                      <div className="border-t border-white/10 px-6 py-5 text-zinc-400 leading-7">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}