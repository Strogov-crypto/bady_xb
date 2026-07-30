"use client";

import Link from "next/link";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyIP = async () => {
    await navigator.clipboard.writeText("play.florida.ru");

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <footer className="border-t border-white/10 bg-[#070709]">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Логотип */}

          <div>

            <h2 className="text-3xl font-black text-white">
              FLORIDA
            </h2>

            <p className="mt-4 leading-7 text-zinc-400">
              Приватный Minecraft сервер
              с автоматическим доступом
              через whitelist.
            </p>

          </div>

          {/* Навигация */}

          <div>

            <h3 className="mb-5 font-bold text-white">
              Навигация
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                href="/"
                className="text-zinc-400 transition hover:text-green-400"
              >
                Главная
              </Link>

              <Link
                href="/buy"
                className="text-zinc-400 transition hover:text-green-400"
              >
                Купить проходку
              </Link>

              <Link
                href="/news"
                className="text-zinc-400 transition hover:text-green-400"
              >
                Новости
              </Link>

            </div>

          </div>

          {/* Информация */}

          <div>

            <h3 className="mb-5 font-bold text-white">
              Сервер
            </h3>

            <div className="space-y-3 text-zinc-400">

              <div>
                Версия
                <br />
                <span className="text-white">
                  1.21.x
                </span>
              </div>

              <div>
                Whitelist
                <br />
                <span className="text-green-400">
                  Включён
                </span>
              </div>

            </div>

          </div>

          {/* IP */}

          <div>

            <h3 className="mb-5 font-bold text-white">
              Подключение
            </h3>

            <button
              onClick={copyIP}
              className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-zinc-900 px-5 py-4 transition hover:border-green-500"
            >

              <div className="text-left">

                <p className="text-sm text-zinc-500">
                  IP сервера
                </p>

                <p className="font-bold text-white">
                  play.florida.ru
                </p>

              </div>

              {copied ? (
                <Check
                  className="text-green-400"
                  size={22}
                />
              ) : (
                <Copy
                  className="text-zinc-400"
                  size={22}
                />
              )}

            </button>

            <p className="mt-3 text-sm text-zinc-500">
              Нажмите, чтобы скопировать IP.
            </p>

          </div>

        </div>

        {/* Нижняя линия */}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">

          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} FLORIDA. Все права защищены.
          </p>

          <div className="flex gap-6">

            <Link
              href="/privacy"
              className="text-sm text-zinc-500 transition hover:text-white"
            >
              Политика конфиденциальности
            </Link>

            <Link
              href="/offer"
              className="text-sm text-zinc-500 transition hover:text-white"
            >
              Пользовательское соглашение
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}