"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  User,
  Shield,
  LogOut,
  Ticket,
  CalendarDays,
  CircleCheck,
  Crown,
  ShoppingCart,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";

type ProfileUser = {
  id: number;
  username: string;
  role: string;
  access: string;
  expiresAt: string | null;
};

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<ProfileUser | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok) {
          router.replace("/login");
          return;
        }

        const data: ProfileUser = await res.json();

        setUser(data);
      } catch (error) {
        console.error("Ошибка загрузки профиля:", error);
        router.replace("/login");
      }
    }

    loadUser();
  }, [router]);

  async function logout() {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      setUser(null);

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Ошибка выхода:", error);
      setIsLoggingOut(false);
    }
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#050505] text-white">
        <Navbar />

        <div className="flex min-h-screen items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div
              className="
                h-10
                w-10
                animate-spin
                rounded-full
                border-4
                border-white/10
              "
              style={{
                borderTopColor: "var(--primary)",
              }}
            />

            <p className="text-lg text-zinc-400">
              Загрузка профиля...
            </p>
          </div>
        </div>
      </main>
    );
  }

  const normalizedRole = user.role.toLowerCase();

  const roleLabel =
    normalizedRole === "admin"
      ? "Администратор"
      : normalizedRole === "user"
        ? "Пользователь"
        : user.role;

  const formattedExpiresAt = user.expiresAt
    ? new Date(user.expiresAt).toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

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

      {/* Центральное свечение */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-28
          h-[650px]
          w-[650px]
          -translate-x-1/2
          rounded-full
          blur-[210px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.16)",
        }}
      />

      {/* Дополнительные свечения */}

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
            "rgb(var(--primary-rgb) / 0.07)",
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
            "rgb(var(--primary-rgb) / 0.07)",
        }}
      />

      <section
        className="
          relative
          z-10
          mx-auto
          max-w-6xl
          px-5
          pb-24
          pt-28
          sm:px-6
        "
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-[34px]
            border
            border-white/10
            bg-white/[0.045]
            p-6
            shadow-2xl
            backdrop-blur-2xl
            sm:p-8
            lg:p-10
          "
        >
          {/* Тонкая декоративная подсветка сверху */}

          <div
            className="
              pointer-events-none
              absolute
              left-1/2
              top-0
              h-px
              w-2/3
              -translate-x-1/2
            "
            style={{
              backgroundImage:
                "linear-gradient(to right, transparent, var(--primary), transparent)",
            }}
          />

          {/* HEADER */}

          <div
            className="
              relative
              flex
              flex-col
              gap-6
              sm:flex-row
              sm:items-center
            "
          >
            <div
              className="
                flex
                h-28
                w-28
                shrink-0
                items-center
                justify-center
                rounded-[28px]
              "
              style={{
                backgroundImage:
                  "linear-gradient(to bottom right, var(--primary-light), var(--primary-dark))",

                color:
                  "var(--primary-contrast)",

                boxShadow:
                  "0 0 55px rgb(var(--primary-rgb) / 0.35)",
              }}
            >
              <User size={55} strokeWidth={2.2} />
            </div>

            <div className="min-w-0">
              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-3
                "
              >
                <h1
                  className="
                    break-all
                    text-4xl
                    font-black
                    tracking-tight
                    sm:text-5xl
                  "
                >
                  {user.username}
                </h1>

                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    px-3
                    py-1.5
                    text-xs
                    font-black
                    uppercase
                    tracking-wide
                  "
                  style={{
                    color: "var(--primary-light)",

                    backgroundColor:
                      "rgb(var(--primary-rgb) / 0.14)",

                    borderColor:
                      "rgb(var(--primary-rgb) / 0.25)",
                  }}
                >
                  <span
                    className="
                      h-2
                      w-2
                      rounded-full
                    "
                    style={{
                      backgroundColor: "var(--primary-light)",

                      boxShadow:
                        "0 0 10px rgb(var(--primary-rgb) / 0.8)",
                    }}
                  />

                  Online
                </span>
              </div>

              <p className="mt-3 text-lg text-zinc-400">
                Добро пожаловать в FLORIDA 🌴
              </p>
            </div>
          </div>

          {/* CARDS */}

          <div
            className="
              mt-10
              grid
              gap-5
              md:grid-cols-3
            "
          >
            {/* Роль */}

            <div
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-black/30
                p-6
                transition
                duration-300
                hover:-translate-y-1
              "
              style={{
                boxShadow:
                  "0 0 0 0 rgb(var(--primary-rgb) / 0)",
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.borderColor =
                  "rgb(var(--primary-rgb) / 0.38)";

                event.currentTarget.style.boxShadow =
                  "0 16px 45px rgb(var(--primary-rgb) / 0.08)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.borderColor =
                  "rgb(255 255 255 / 0.1)";

                event.currentTarget.style.boxShadow =
                  "0 0 0 0 rgb(var(--primary-rgb) / 0)";
              }}
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-zinc-400
                "
              >
                <Shield
                  size={22}
                  style={{
                    color: "var(--primary-light)",
                  }}
                />

                Роль
              </div>

              <h2 className="mt-5 text-2xl font-black">
                {roleLabel}
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                {normalizedRole === "admin"
                  ? "Полный доступ к управлению"
                  : "Участник сервера"}
              </p>
            </div>

            {/* Статус */}

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-black/30
                p-6
                transition
                duration-300
                hover:-translate-y-1
              "
              onMouseEnter={(event) => {
                event.currentTarget.style.borderColor =
                  "rgb(var(--primary-rgb) / 0.38)";

                event.currentTarget.style.boxShadow =
                  "0 16px 45px rgb(var(--primary-rgb) / 0.08)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.borderColor =
                  "rgb(255 255 255 / 0.1)";

                event.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="flex items-center gap-3 text-zinc-400">
                <CircleCheck
                  size={22}
                  style={{
                    color: "var(--primary-light)",
                  }}
                />

                Статус
              </div>

              <h2
                className="
                  mt-5
                  text-xl
                  font-black
                "
                style={{
                  color: "var(--primary-light)",
                }}
              >
                Аккаунт активен
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Авторизация выполнена
              </p>
            </div>

            {/* Проходка */}

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-black/30
                p-6
                transition
                duration-300
                hover:-translate-y-1
              "
              onMouseEnter={(event) => {
                event.currentTarget.style.borderColor =
                  "rgb(var(--primary-rgb) / 0.38)";

                event.currentTarget.style.boxShadow =
                  "0 16px 45px rgb(var(--primary-rgb) / 0.08)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.borderColor =
                  "rgb(255 255 255 / 0.1)";

                event.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-zinc-400
                "
              >
                <Ticket
                  size={22}
                  style={{
                    color: "var(--primary-light)",
                  }}
                />

                Проходка
              </div>

              {user.access === "forever" ? (
                <>
                  <h2
                    className="
                      mt-5
                      flex
                      items-center
                      gap-2
                      text-xl
                      font-black
                      text-yellow-400
                    "
                  >
                    <Crown size={21} />
                    Навсегда
                  </h2>

                  <p className="mt-2 text-sm text-zinc-500">
                    Доступ без ограничения срока
                  </p>
                </>
              ) : user.access === "season" ? (
                <>
                  <h2
                    className="
                      mt-5
                      text-xl
                      font-black
                    "
                    style={{
                      color: "var(--primary-light)",
                    }}
                  >
                    🌴 Сезонный ключ
                  </h2>

                  {formattedExpiresAt ? (
                    <p
                      className="
                        mt-3
                        flex
                        items-center
                        gap-2
                        text-sm
                        text-zinc-400
                      "
                    >
                      <CalendarDays size={16} />
                      До {formattedExpiresAt}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-500">
                      До завершения текущего сезона
                    </p>
                  )}
                </>
              ) : (
                <>
                  <h2
                    className="
                      mt-5
                      text-xl
                      font-black
                      text-red-400
                    "
                  >
                    Нет доступа
                  </h2>

                  <p className="mt-2 text-sm text-zinc-500">
                    Купите проходку на сервер
                  </p>

                  <Link
                    href="/buy"
                    className="
                      mt-5
                      inline-flex
                      items-center
                      gap-2
                      rounded-xl
                      px-5
                      py-2.5
                      font-bold
                      transition
                      hover:scale-[1.03]
                    "
                    style={{
                      backgroundColor: "var(--primary-light)",
                      color: "var(--primary-contrast)",
                    }}
                  >
                    <ShoppingCart size={17} />
                    Купить
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* LOGOUT */}

          <button
            type="button"
            onClick={logout}
            disabled={isLoggingOut}
            className="
              mt-10
              flex
              w-full
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-red-500/30
              bg-red-500/10
              py-4
              font-black
              text-red-400
              transition
              duration-300
              hover:border-red-500/60
              hover:bg-red-500
              hover:text-white
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            <LogOut size={20} />

            {isLoggingOut
              ? "Выходим..."
              : "Выйти из аккаунта"}
          </button>
        </div>
      </section>
    </main>
  );
}