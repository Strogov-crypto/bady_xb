"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  Crown,
  Newspaper,
  Settings,
  ShoppingCart,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import Navbar from "../../components/layout/Navbar";

type LastUser = {
  id: number;
  username: string;
  email: string;
  createdAt: string;
};

type LastPurchase = {
  id: number;
  paymentId: string;
  product: string;
  accessType:
    | "season"
    | "forever";
  price: number;
  currency: string;
  createdAt: string;

  user: {
    id: number;
    username: string;
    email: string;
  };
};

type SalesChartItem = {
  date: string;
  name: string;
  purchases: number;
  revenue: number;
};

type AdminStats = {
  users: number;
  news: number;
  purchases: number;
  money: number;

  purchaseTypes: {
    season: number;
    forever: number;
  };

  lastUsers: LastUser[];
  lastPurchases: LastPurchase[];
  salesChart: SalesChartItem[];
};

function formatDate(
  dateString: string,
): string {
  return new Intl.DateTimeFormat(
    "ru-RU",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  ).format(
    new Date(dateString),
  );
}

function formatMoney(
  value: number,
): string {
  return new Intl.NumberFormat(
    "ru-RU",
  ).format(value);
}

export default function AdminPage() {
  const [stats, setStats] =
    useState<AdminStats | null>(
      null,
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function loadStats() {
      try {
        setError("");

        const res = await fetch(
          "/api/admin/stats",
          {
            credentials:
              "include",
            cache: "no-store",
          },
        );

        if (res.status === 401) {
          window.location.href =
            "/login";

          return;
        }

        if (res.status === 403) {
          window.location.href =
            "/";

          return;
        }

        const data =
          await res.json();

        if (!res.ok) {
          throw new Error(
            data.error ||
              "Ошибка загрузки статистики",
          );
        }

        setStats(data);
      } catch (error) {
        console.error(
          "ADMIN PAGE ERROR:",
          error,
        );

        setError(
          error instanceof Error
            ? error.message
            : "Ошибка загрузки админ-панели",
        );
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
        <Navbar />

        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-20
            h-[600px]
            w-[600px]
            -translate-x-1/2
            rounded-full
            blur-[200px]
          "
          style={{
            backgroundColor:
              "rgb(var(--primary-rgb) / 0.12)",
          }}
        />

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-4">
          <div
            className="
              h-12
              w-12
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
            Загружаем админ-панель...
          </p>
        </div>
      </main>
    );
  }

  if (error || !stats) {
    return (
      <main className="min-h-screen bg-[#050505] text-white">
        <Navbar />

        <div className="flex min-h-screen items-center justify-center px-6">
          <div className="max-w-md rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center">
            <h1 className="text-2xl font-black text-red-400">
              Ошибка загрузки
            </h1>

            <p className="mt-3 text-zinc-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                window.location.reload()
              }
              className="mt-6 rounded-2xl bg-white px-6 py-3 font-bold text-black"
            >
              Попробовать снова
            </button>
          </div>
        </div>
      </main>
    );
  }

  const cards = [
    {
      title: "Пользователи",
      value: stats.users,
      icon: Users,
    },

    {
      title: "Новости",
      value: stats.news,
      icon: Newspaper,
    },

    {
      title: "Покупки",
      value: stats.purchases,
      icon: ShoppingCart,
    },

    {
      title: "Выручка",
      value:
        `${formatMoney(
          stats.money,
        )} ₽`,
      icon: Wallet,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <Navbar />

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[700px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          blur-[220px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.1)",
        }}
      />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32">
        <Link
          href="/"
          className="
            inline-flex
            items-center
            gap-2
            text-zinc-400
            transition
            hover:text-white
          "
        >
          <ArrowLeft size={18} />
          На главную
        </Link>

        <div className="mt-10">
          <h1 className="text-5xl font-black">
            Админ-панель
          </h1>

          <p className="mt-3 text-lg text-zinc-400">
            Управление проектом FLORIDA
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((item) => {
            const Icon =
              item.icon;

            return (
              <div
                key={item.title}
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-6
                  backdrop-blur-xl
                "
              >
                <Icon
                  size={32}
                  style={{
                    color:
                      "var(--primary-light)",
                  }}
                />

                <p className="mt-6 text-zinc-400">
                  {item.title}
                </p>

                <h2 className="mt-2 text-4xl font-black">
                  {item.value}
                </h2>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-white/5 p-3">
                <CalendarDays
                  style={{
                    color:
                      "var(--primary-light)",
                  }}
                />
              </div>

              <div>
                <p className="text-sm text-zinc-400">
                  Сезонные проходки
                </p>

                <p className="mt-1 text-3xl font-black">
                  {
                    stats
                      .purchaseTypes
                      .season
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/5 p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-yellow-400/10 p-3">
                <Crown className="text-yellow-300" />
              </div>

              <div>
                <p className="text-sm text-zinc-400">
                  Проходки навсегда
                </p>

                <p className="mt-1 text-3xl font-black">
                  {
                    stats
                      .purchaseTypes
                      .forever
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div>
              <h2 className="text-2xl font-black">
                Выручка
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                За последние 7 дней
              </p>
            </div>

            <div className="mt-6 h-[300px]">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <LineChart
                  data={
                    stats.salesChart
                  }
                >
                  <XAxis
                    dataKey="name"
                    stroke="#71717a"
                  />

                  <YAxis
                    stroke="#71717a"
                    allowDecimals={
                      false
                    }
                  />

                  <Tooltip
                    contentStyle={{
                      background:
                        "#111111",

                      border:
                        "1px solid rgb(255 255 255 / 0.1)",

                      borderRadius:
                        "16px",

                      color:
                        "#ffffff",
                    }}

                    formatter={(
                      value,
                    ) => [
                      `${formatMoney(
                        Number(value),
                      )} ₽`,

                      "Выручка",
                    ]}
                  />

                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--primary)"
                    strokeWidth={3}
                    dot={{
                      fill:
                        "var(--primary)",
                    }}
                    activeDot={{
                      r: 6,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-black">
              Последние пользователи
            </h2>

            <div className="mt-5 space-y-3">
              {stats.lastUsers.length >
              0 ? (
                stats.lastUsers.map(
                  (user) => (
                    <Link
                      key={user.id}
                      href={`/admin/users/${user.id}`}
                      className="
                        flex
                        items-center
                        justify-between
                        gap-4
                        rounded-2xl
                        bg-black/30
                        p-4
                        transition
                        hover:bg-white/10
                      "
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <UserPlus
                          size={20}
                          className="shrink-0"
                          style={{
                            color:
                              "var(--primary-light)",
                          }}
                        />

                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {
                              user.username
                            }
                          </p>

                          <p className="truncate text-xs text-zinc-500">
                            {
                              user.email
                            }
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-xs text-zinc-500">
                        {formatDate(
                          user.createdAt,
                        )}
                      </span>
                    </Link>
                  ),
                )
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-zinc-500">
                  Пользователей пока нет
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <div className="flex flex-col gap-2 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-black">
                Последние покупки
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                Последние успешные платежи
                через ЮKassa
              </p>
            </div>

            <div
              className="
                rounded-full
                px-4
                py-2
                text-sm
                font-bold
              "
              style={{
                backgroundColor:
                  "rgb(var(--primary-rgb) / 0.12)",

                color:
                  "var(--primary-light)",
              }}
            >
              Всего:{" "}
              {stats.purchases}
            </div>
          </div>

          {stats.lastPurchases
            .length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px]">
                <thead>
                  <tr className="border-b border-white/10 text-left text-sm text-zinc-500">
                    <th className="px-6 py-4 font-medium">
                      Пользователь
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Товар
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Тип
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Дата
                    </th>

                    <th className="px-6 py-4 text-right font-medium">
                      Сумма
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {stats.lastPurchases.map(
                    (purchase) => {
                      const isForever =
                        purchase.accessType ===
                        "forever";

                      return (
                        <tr
                          key={
                            purchase.id
                          }
                          className="
                            border-b
                            border-white/5
                            transition
                            last:border-0
                            hover:bg-white/[0.03]
                          "
                        >
                          <td className="px-6 py-5">
                            <Link
                              href={`/admin/users/${purchase.user.id}`}
                              className="font-bold hover:underline"
                            >
                              {
                                purchase
                                  .user
                                  .username
                              }
                            </Link>

                            <p className="mt-1 text-xs text-zinc-500">
                              {
                                purchase
                                  .user
                                  .email
                              }
                            </p>
                          </td>

                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              {isForever ? (
                                <Crown
                                  size={
                                    18
                                  }
                                  className="text-yellow-300"
                                />
                              ) : (
                                <CalendarDays
                                  size={
                                    18
                                  }
                                  style={{
                                    color:
                                      "var(--primary-light)",
                                  }}
                                />
                              )}

                              <span className="font-semibold">
                                {
                                  purchase.product
                                }
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`
                                inline-flex
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-bold

                                ${
                                  isForever
                                    ? "bg-yellow-400/10 text-yellow-300"
                                    : ""
                                }
                              `}
                              style={
                                isForever
                                  ? undefined
                                  : {
                                      backgroundColor:
                                        "rgb(var(--primary-rgb) / 0.12)",

                                      color:
                                        "var(--primary-light)",
                                    }
                              }
                            >
                              {isForever
                                ? "Навсегда"
                                : "Сезон"}
                            </span>
                          </td>

                          <td className="px-6 py-5 text-sm text-zinc-400">
                            {formatDate(
                              purchase.createdAt,
                            )}
                          </td>

                          <td
                            className="
                              px-6
                              py-5
                              text-right
                              text-lg
                              font-black
                            "
                            style={{
                              color:
                                "var(--primary-light)",
                            }}
                          >
                            {formatMoney(
                              purchase.price,
                            )}{" "}
                            ₽
                          </td>
                        </tr>
                      );
                    },
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center">
              <ShoppingCart
                size={42}
                className="mx-auto text-zinc-700"
              />

              <p className="mt-4 font-semibold text-zinc-300">
                Покупок пока нет
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                После первой успешной
                оплаты покупка появится
                здесь автоматически.
              </p>
            </div>
          )}
        </div>

        <h2 className="mt-14 text-3xl font-black">
          Управление
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              href: "/admin/news",
              title: "Новости",
              description:
                "Создание и изменение новостей",
              icon: Newspaper,
            },

            {
              href: "/admin/users",
              title:
                "Пользователи",
              description:
                "Управление аккаунтами",
              icon: Users,
            },

            {
              href:
                "/admin/settings",
              title:
                "Настройки",
              description:
                "Настройки сайта",
              icon: Settings,
            },
          ].map((item) => {
            const Icon =
              item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-6
                  transition
                  hover:-translate-y-1
                "
                onMouseEnter={(
                  event,
                ) => {
                  event.currentTarget.style.borderColor =
                    "rgb(var(--primary-rgb) / 0.4)";
                }}
                onMouseLeave={(
                  event,
                ) => {
                  event.currentTarget.style.borderColor =
                    "rgb(255 255 255 / 0.1)";
                }}
              >
                <Icon
                  style={{
                    color:
                      "var(--primary-light)",
                  }}
                />

                <h3 className="mt-5 text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-2 text-zinc-400">
                  {
                    item.description
                  }
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}