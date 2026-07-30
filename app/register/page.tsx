"use client";

import Link from "next/link";

import {
  ArrowLeft,
  Check,
  Clock3,
  LogIn,
  ShieldAlert,
  UserPlus,
  X,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

type PublicSettings = {
  registrationEnabled: boolean;
};

export default function RegisterPage() {
  const router = useRouter();

  const [
    settingsLoading,
    setSettingsLoading,
  ] = useState(true);

  const [
    registrationEnabled,
    setRegistrationEnabled,
  ] = useState(true);

  const [
    username,
    setUsername,
  ] = useState("");

  const [
    email,
    setEmail,
  ] = useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [
    error,
    setError,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const usernameValid =
    /^[a-zA-Z0-9_]{3,16}$/.test(
      username,
    );

  const emailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email,
    );

  const passwordValid =
    password.length >= 8 &&
    /[A-Za-z]/.test(password) &&
    /[0-9]/.test(password);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch(
          "/api/settings",
          {
            cache: "no-store",
          },
        );

        const data:
          | PublicSettings
          | {
              error?: string;
            } = await res.json();

        if (!res.ok) {
          throw new Error(
            "Не удалось получить настройки",
          );
        }

        if (
          "registrationEnabled" in data
        ) {
          setRegistrationEnabled(
            data.registrationEnabled,
          );
        }
      } catch (error) {
        console.error(
          "REGISTRATION SETTINGS ERROR:",
          error,
        );

        setRegistrationEnabled(true);
      } finally {
        setSettingsLoading(false);
      }
    }

    loadSettings();
  }, []);

  async function register(
    event: React.FormEvent,
  ) {
    event.preventDefault();

    setError("");

    if (!registrationEnabled) {
      setError(
        "Регистрация новых пользователей временно отключена",
      );

      return;
    }

    if (!usernameValid) {
      setError(
        "Ник должен быть 3-16 символов и содержать только латиницу, цифры или _",
      );

      return;
    }

    if (!emailValid) {
      setError(
        "Введите корректный Email",
      );

      return;
    }

    if (!passwordValid) {
      setError(
        "Пароль должен быть минимум 8 символов и содержать буквы и цифры",
      );

      return;
    }

    if (
      password !==
      confirmPassword
    ) {
      setError(
        "Пароли не совпадают",
      );

      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "/api/auth/register",
        {
          method: "POST",

          credentials: "include",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            username,
            email,
            password,
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        if (
          data.code ===
          "REGISTRATION_DISABLED"
        ) {
          setRegistrationEnabled(false);
          setError("");

          return;
        }

        setError(
          data.error ||
            "Ошибка регистрации",
        );

        return;
      }

      router.push("/profile");
      router.refresh();
    } catch (error) {
      console.error(
        "REGISTER REQUEST ERROR:",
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

  if (settingsLoading) {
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

        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-32
            h-[500px]
            w-[500px]
            -translate-x-1/2
            rounded-full
            blur-[180px]
          "
          style={{
            backgroundColor:
              "rgb(var(--primary-rgb) / 0.18)",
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
            px-6
          "
        >
          <div
            className="
              flex
              flex-col
              items-center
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
                borderTopColor:
                  "var(--primary)",
              }}
            />

            <p className="text-zinc-400">
              Проверяем доступность регистрации...
            </p>
          </div>
        </section>
      </main>
    );
  }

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
            "rgb(var(--primary-rgb) / 0.17)",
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
        {!registrationEnabled ? (
          <div
            className="
              relative
              w-full
              max-w-lg
              overflow-hidden
              rounded-[32px]
              border
              border-yellow-500/20
              bg-white/[0.045]
              p-8
              text-center
              shadow-2xl
              backdrop-blur-2xl
              sm:p-10
            "
          >
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-0
                h-px
                w-2/3
                -translate-x-1/2
                bg-gradient-to-r
                from-transparent
                via-yellow-400/70
                to-transparent
              "
            />

            <div
              className="
                mx-auto
                mt-3
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-3xl
                border
                border-yellow-400/20
                bg-yellow-400/10
                text-yellow-300
                shadow-[0_0_50px_rgba(250,204,21,.15)]
              "
            >
              <ShieldAlert size={46} />
            </div>

            <h1
              className="
                mt-7
                text-4xl
                font-black
                tracking-tight
              "
            >
              Регистрация временно отключена
            </h1>

            <p
              className="
                mt-4
                leading-7
                text-zinc-400
              "
            >
              Сейчас создание новых аккаунтов
              недоступно. Администрация проекта
              временно приостановила регистрацию
              пользователей.
            </p>

            <div
              className="
                mt-7
                rounded-2xl
                border
                border-white/10
                bg-black/25
                p-5
                text-left
              "
            >
              <div className="flex items-start gap-3">
                <Clock3
                  className="
                    mt-0.5
                    shrink-0
                    text-yellow-300
                  "
                />

                <div>
                  <p className="font-semibold">
                    Это временное ограничение
                  </p>

                  <p
                    className="
                      mt-1
                      text-sm
                      leading-6
                      text-zinc-400
                    "
                  >
                    Попробуйте вернуться позже.
                    Уже созданные аккаунты
                    продолжают работать без
                    ограничений.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="
                mt-7
                flex
                flex-col
                gap-3
                sm:flex-row
              "
            >
              <Link
                href="/"
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-5
                  py-4
                  font-semibold
                  transition
                  hover:bg-white/10
                "
              >
                <ArrowLeft size={18} />
                На главную
              </Link>

              <Link
                href="/login"
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  px-5
                  py-4
                  font-black
                  transition
                  hover:scale-[1.02]
                "
                style={{
                  backgroundColor:
                    "var(--primary-light)",

                  color:
                    "var(--primary-contrast)",
                }}
              >
                <LogIn size={18} />
                Войти
              </Link>
            </div>
          </div>
        ) : (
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
                <UserPlus size={45} />
              </div>

              <h1
                className="
                  mt-6
                  text-4xl
                  font-black
                  tracking-tight
                "
              >
                Регистрация
              </h1>

              <p className="mt-3 text-zinc-400">
                Создай аккаунт и присоединяйся
                к FLORIDA 🌴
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
              onSubmit={register}
              className="mt-8 space-y-5"
            >
              <div>
                <input
                  value={username}
                  onChange={(event) =>
                    setUsername(
                      event.target.value,
                    )
                  }
                  placeholder="Игровой ник"
                  autoComplete="username"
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

                <p
                  className="
                    mt-2
                    flex
                    min-h-4
                    items-center
                    gap-2
                    text-xs
                  "
                >
                  {username.length > 0 &&
                    (usernameValid ? (
                      <>
                        <Check
                          size={14}
                          style={{
                            color:
                              "var(--primary-light)",
                          }}
                        />

                        <span
                          style={{
                            color:
                              "var(--primary-light)",
                          }}
                        >
                          Ник подходит
                        </span>
                      </>
                    ) : (
                      <>
                        <X
                          size={14}
                          className="text-red-400"
                        />

                        <span className="text-red-400">
                          3-16 символов, латиница,
                          цифры или _
                        </span>
                      </>
                    ))}
                </p>
              </div>

              <input
                value={email}
                onChange={(event) =>
                  setEmail(
                    event.target.value,
                  )
                }
                type="email"
                placeholder="Email"
                autoComplete="email"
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

              <div>
                <input
                  value={password}
                  onChange={(event) =>
                    setPassword(
                      event.target.value,
                    )
                  }
                  type="password"
                  placeholder="Пароль"
                  autoComplete="new-password"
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

                <p className="mt-2 text-xs text-zinc-500">
                  Минимум 8 символов • буква + цифра
                </p>
              </div>

              <input
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(
                    event.target.value,
                  )
                }
                type="password"
                placeholder="Повторите пароль"
                autoComplete="new-password"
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

              <button
                type="submit"
                disabled={loading}
                className="
                  mt-4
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
                  ? "Создание..."
                  : "Создать аккаунт"}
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
              Уже есть аккаунт?{" "}

              <Link
                href="/login"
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
                Войти
              </Link>
            </p>
          </div>
        )}
      </section>
    </main>
  );
}