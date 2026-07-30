"use client";

import {
  Shield,
  Users,
  Hammer,
  Sparkles,
} from "lucide-react";
import { useSettings } from "../../app/hooks/useSettings";

const features = [
  
  {
    icon: Shield,
    title: "Whitelist",
    description: "На сервер попадают только проверенные игроки.",
  },
  {
    icon: Users,
    title: "Комьюнити",
    description: "Дружелюбная атмосфера без токсичности и гриферов.",
  },
  {
    icon: Hammer,
    title: "Качественная сборка",
    description: "Продуманные механики, оптимизация и стабильная работа.",
  },
  {
    icon: Sparkles,
    title: "Постоянные обновления",
    description: "Новые события, улучшения и контент.",
  },
];

export default function Features() {
  const settings = useSettings();
  return (
    <section className="bg-[#09090B] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Почему именно {settings?.projectName ?? "FLORIDA"}?
          </h2>

          <p className="mt-4 text-zinc-400">
            Всё, что нужно для комфортной игры.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-green-500"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/10">
                  <Icon className="text-green-400" size={28} />
                </div>

                <h3 className="mb-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}