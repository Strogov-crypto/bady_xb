"use client";

import { User, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: User,
    title: "1. Введите ник",
    text: "Укажите ваш ник Minecraft.",
  },
  {
    icon: CreditCard,
    title: "2. Оплатите проходку",
    text: "Оплата занимает меньше минуты.",
  },
  {
    icon: CheckCircle,
    title: "3. Играйте",
    text: "Мы автоматически добавим вас в whitelist.",
  },
];

export default function HowToPlay() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Как начать играть
          </h2>

          <p className="mt-4 text-zinc-400">
            Всего три простых шага.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-zinc-900 p-8 text-center transition hover:border-green-500"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                <Icon className="text-green-400" size={30} />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-white">
                {title}
              </h3>

              <p className="text-zinc-400">
                {text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}