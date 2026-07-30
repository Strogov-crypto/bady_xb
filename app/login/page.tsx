"use client";

import Link from "next/link";
import { ArrowLeft, LogIn } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleLogin(
    event: React.FormEvent,
  ) {
    event.preventDefault();

    if (loading) {
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          credentials: "include",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error ||
            "Ошибка входа",
        );

        return;
      }

      router.push("/profile");
      router.refresh();
    } catch (error) {
      console.error(
        "LOGIN ERROR:",
        error,
      );

      setError(
        "Не удалось связаться с сервером",
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClassName = `
    w-full
    rounded-2xl
    border
    border-white/10
    bg-black/30
    px-5
    py-4
    text-white
    outline-none
    transition
    placeholder:text-zinc-500
  `;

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
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          blur-[200px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.18)",
        }}
      />

      {/* Боковые свечения */}

      <div
        className="
          pointer-events-none
          absolute
          -left-48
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
          -right-48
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
          flex
          min-h-screen
          items-center
          justify-center
          px-5
          pb-20
          pt-28
          sm:px-6
        "
      >
        <div
          className="
            relative
            w-full
            max-w-md
            overflow-hidden
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.045]
            p-8
            shadow-2xl
            backdrop-blur-2xl
          "
        >
          {/* Верхняя тематическая линия */}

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

          <Link
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              text-zinc-400
              transition
              hover:opacity-80
            "
            style={{
              color:
                "var(--primary-light)",
            }}
          >
            <ArrowLeft size={18} />
            На главную
          </Link>

          <div className="mt-8 text-center">
            <div
              className="
                mx-auto
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-3xl
              "
              style={{
                backgroundImage:
                  "linear-gradient(to bottom right, var(--primary-light), var(--primary-dark))",

                color:
                  "var(--primary-contrast)",

                boxShadow:
                  "0 0 50px rgb(var(--primary-rgb) / 0.4)",
              }}
            >
              <LogIn size={45} />
            </div>

            <h1
              className="
                mt-6
                text-4xl
                font-black
                tracking-tight
              "
            >
              Вход в FLORIDA
            </h1>

            <p className="mt-3 text-zinc-400">
              Продолжи свой путь на сервере 🌴
            </p>
          </div>

          {error && (
            <div
              className="
                mt-6
                rounded-2xl
                border
                border-red-500/30
                bg-red-500/10
                p-4
                text-center
                font-semibold
                text-red-400
              "
            >
              {error}
            </div>
          )}

          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-5"
          >
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Email
              </label>

              <input
                value={email}
                onChange={(event) =>
                  setEmail(
                    event.target.value,
                  )
                }
                type="email"
                placeholder="Введите email"
                autoComplete="email"
                required
                className={inputClassName}
                onFocus={(event) => {
                  event.currentTarget.style.borderColor =
                    "var(--primary)";
                }}
                onBlur={(event) => {
                  event.currentTarget.style.borderColor =
                    "rgb(255 255 255 / 0.1)";
                }}
              />
            </div>

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Пароль
              </label>

              <input
                value={password}
                onChange={(event) =>
                  setPassword(
                    event.target.value,
                  )
                }
                type="password"
                placeholder="Введите пароль"
                autoComplete="current-password"
                required
                className={inputClassName}
                onFocus={(event) => {
                  event.currentTarget.style.borderColor =
                    "var(--primary)";
                }}
                onBlur={(event) => {
                  event.currentTarget.style.borderColor =
                    "rgb(255 255 255 / 0.1)";
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                rounded-2xl
                py-4
                font-black
                transition
                hover:scale-[1.02]
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
              style={{
                backgroundColor:
                  "var(--primary-light)",

                color:
                  "var(--primary-contrast)",

                boxShadow:
                  "0 12px 35px rgb(var(--primary-rgb) / 0.2)",
              }}
            >
              {loading
                ? "Входим..."
                : "Войти"}
            </button>
          </form>

          <p
            className="
              mt-8
              text-center
              text-sm
              text-zinc-400
            "
          >
            Нет аккаунта?{" "}

            <Link
              href="/register"
              className="
                font-bold
                transition
                hover:opacity-80
              "
              style={{
                color:
                  "var(--primary-light)",
              }}
            >
              Создать
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}