"use client";

import { useEffect, useState } from "react";
import {
  useParams,
  useRouter,
} from "next/navigation";

import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Infinity,
  Save,
  ShieldX,
  Trash2,
} from "lucide-react";

import Navbar from "../../../../components/layout/Navbar";

type Purchase = {
  id: number;
  product: string;
  price: number;
  createdAt: string;
};

type User = {
  id: number;
  username: string;
  email: string;
  role: string;
  access: string;
  expiresAt: string | null;
  blocked: boolean;
  purchases: Purchase[];
};

type SiteSettings = {
  seasonEndDate: string | null;
  seasonEndDateUnknown: boolean;
};

export default function UserPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [user, setUser] =
    useState<User | null>(null);

  const [settings, setSettings] =
    useState<SiteSettings>({
      seasonEndDate: null,
      seasonEndDateUnknown: true,
    });

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          userResponse,
          settingsResponse,
        ] = await Promise.all([
          fetch(`/api/admin/users/${id}`, {
            credentials: "include",
            cache: "no-store",
          }),

          fetch("/api/admin/settings", {
            credentials: "include",
            cache: "no-store",
          }),
        ]);

        const userData =
          await userResponse.json();

        const settingsData =
          await settingsResponse.json();

        if (!userResponse.ok) {
          throw new Error(
            userData.error ||
              "Не удалось загрузить пользователя"
          );
        }

        if (!settingsResponse.ok) {
          throw new Error(
            settingsData.error ||
              "Не удалось загрузить настройки"
          );
        }

        setUser(userData);

        setSettings({
          seasonEndDate:
            settingsData.seasonEndDate ?? null,

          seasonEndDateUnknown:
            settingsData.seasonEndDateUnknown ??
            true,
        });
      } catch (error) {
        console.error(
          "USER PAGE LOAD ERROR:",
          error
        );

        alert(
          error instanceof Error
            ? error.message
            : "Ошибка загрузки страницы"
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  function updateUser<K extends keyof User>(
    key: K,
    value: User[K]
  ) {
    setUser((previous) => {
      if (!previous) {
        return previous;
      }

      return {
        ...previous,
        [key]: value,
      };
    });
  }

  function changeAccess(
    access: string
  ) {
    setUser((previous) => {
      if (!previous) {
        return previous;
      }

      if (access === "season") {
        return {
          ...previous,
          access: "season",

          expiresAt:
            settings.seasonEndDateUnknown
              ? null
              : settings.seasonEndDate,
        };
      }

      if (access === "forever") {
        return {
          ...previous,
          access: "forever",
          expiresAt: null,
        };
      }

      return {
        ...previous,
        access: "none",
        expiresAt: null,
      };
    });
  }

  async function save() {
    if (!user) {
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin/users/${id}`,
        {
          method: "PUT",

          credentials: "include",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            username: user.username,
            email: user.email,
            role: user.role,

            access: user.access,

            expiresAt:
              user.access === "season"
                ? settings
                    .seasonEndDateUnknown
                  ? null
                  : settings.seasonEndDate
                : null,

            blocked: user.blocked,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Не удалось сохранить пользователя"
        );
      }

      setUser((previous) => {
        if (!previous) {
          return previous;
        }

        return {
          ...previous,
          ...data,

          purchases:
            data.purchases ??
            previous.purchases,
        };
      });

      alert("Пользователь сохранён");
    } catch (error) {
      console.error(
        "USER SAVE ERROR:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Ошибка сохранения"
      );
    } finally {
      setSaving(false);
    }
  }

  async function removeUser() {
    if (
      !confirm(
        "Удалить пользователя? Это действие нельзя отменить."
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/users/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Не удалось удалить пользователя"
        );
      }

      router.push("/admin/users");
      router.refresh();
    } catch (error) {
      console.error(
        "USER DELETE ERROR:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Ошибка удаления"
      );
    }
  }

  function getAccessTitle() {
    if (!user) {
      return "Нет проходки";
    }

    if (user.access === "season") {
      return "Сезонная проходка";
    }

    if (user.access === "forever") {
      return "Проходка навсегда";
    }

    return "Нет проходки";
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#050505] text-white">
        <Navbar />

        <div className="flex min-h-screen items-center justify-center">
          Загрузка...
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#050505] text-white">
        <Navbar />

        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
          <p className="text-xl font-bold">
            Пользователь не найден
          </p>

          <Link
            href="/admin/users"
            className="text-green-400 hover:text-green-300"
          >
            Вернуться к пользователям
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-32">
        <Link
          href="/admin/users"
          className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Назад
        </Link>

        <div className="mt-10">
          <h1 className="text-4xl font-black sm:text-5xl">
            {user.username}
          </h1>

          <p className="mt-3 text-zinc-400">
            Управление аккаунтом,
            проходкой и блокировкой
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-bold">
              Основная информация
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="text-sm text-zinc-400">
                  Username
                </label>

                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 outline-none transition focus:border-green-500/50"
                  value={user.username}
                  onChange={(event) =>
                    updateUser(
                      "username",
                      event.target.value
                    )
                  }
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400">
                  Email
                </label>

                <input
                  type="email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 outline-none transition focus:border-green-500/50"
                  value={user.email}
                  onChange={(event) =>
                    updateUser(
                      "email",
                      event.target.value
                    )
                  }
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400">
                  Роль
                </label>

                <select
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#111111] p-3 outline-none transition focus:border-green-500/50"
                  value={user.role}
                  onChange={(event) =>
                    updateUser(
                      "role",
                      event.target.value
                    )
                  }
                >
                  <option value="user">
                    Пользователь
                  </option>

                  <option value="admin">
                    Администратор
                  </option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-4">
                <span>
                  <span className="block font-medium">
                    Заблокирован
                  </span>

                  <span className="mt-1 block text-sm text-zinc-400">
                    Запретить доступ к личному
                    кабинету
                  </span>
                </span>

                <input
                  type="checkbox"
                  checked={user.blocked}
                  onChange={(event) =>
                    updateUser(
                      "blocked",
                      event.target.checked
                    )
                  }
                  className="h-5 w-5 accent-red-500"
                />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center gap-3">
              <CalendarDays className="text-green-400" />

              <h2 className="text-2xl font-bold">
                Проходка
              </h2>
            </div>

            <div className="mt-6">
              <label className="text-sm text-zinc-400">
                Тип проходки
              </label>

              <select
                value={
                  user.access || "none"
                }
                onChange={(event) =>
                  changeAccess(
                    event.target.value
                  )
                }
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#111111] p-3 outline-none transition focus:border-green-500/50"
              >
                <option value="none">
                  Нет проходки
                </option>

                <option value="season">
                  Сезонная проходка
                </option>

                <option value="forever">
                  Проходка навсегда
                </option>
              </select>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-zinc-400">
                Текущий статус
              </p>

              <div className="mt-3 flex items-center gap-3">
                {user.access ===
                "season" ? (
                  <CalendarDays className="text-yellow-400" />
                ) : user.access ===
                  "forever" ? (
                  <Infinity className="text-green-400" />
                ) : (
                  <ShieldX className="text-zinc-500" />
                )}

                <p className="text-lg font-bold">
                  {getAccessTitle()}
                </p>
              </div>

              {user.access ===
                "season" && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  {settings.seasonEndDateUnknown ? (
                    <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4">
                      <p className="font-medium text-yellow-200">
                        Дата окончания сезона
                        пока неизвестна
                      </p>

                      <p className="mt-1 text-sm text-yellow-200/70">
                        У пользователя будет
                        сезонная проходка без
                        установленной даты
                        окончания.
                      </p>
                    </div>
                  ) : settings.seasonEndDate ? (
                    <div>
                      <p className="text-sm text-zinc-400">
                        Действует до
                      </p>

                      <p className="mt-2 text-xl font-bold text-green-400">
                        {new Date(
                          settings.seasonEndDate
                        ).toLocaleDateString(
                          "ru-RU",
                          {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>

                      <p className="mt-2 text-sm text-zinc-500">
                        Дата автоматически взята
                        из настроек проекта.
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-zinc-400">
                      Дата сезона не установлена.
                    </p>
                  )}
                </div>
              )}

              {user.access ===
                "forever" && (
                <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-5">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-green-400"
                  />

                  <div>
                    <p className="font-medium text-green-400">
                      Без ограничения по времени
                    </p>

                    <p className="mt-1 text-sm text-zinc-500">
                      Поле даты окончания будет
                      очищено.
                    </p>
                  </div>
                </div>
              )}

              {user.access !==
                "season" &&
                user.access !==
                  "forever" && (
                  <p className="mt-5 border-t border-white/10 pt-5 text-sm text-zinc-500">
                    Пользователь не имеет доступа
                    к серверу.
                  </p>
                )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 lg:col-span-2">
            <h2 className="text-2xl font-bold">
              История покупок
            </h2>

            <div className="mt-6 space-y-3">
              {user.purchases.length ===
                0 && (
                <p className="text-zinc-500">
                  Покупок пока нет
                </p>
              )}

              {user.purchases.map(
                (purchase) => (
                  <div
                    key={purchase.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-white/5 bg-black/30 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold">
                        {purchase.product}
                      </p>

                      <p className="mt-1 text-sm text-zinc-500">
                        {new Date(
                          purchase.createdAt
                        ).toLocaleString(
                          "ru-RU"
                        )}
                      </p>
                    </div>

                    <span className="font-bold text-green-400">
                      {purchase.price} ₽
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3 font-bold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={18} />

            {saving
              ? "Сохранение..."
              : "Сохранить"}
          </button>

          <button
            onClick={removeUser}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-bold transition hover:bg-red-500 disabled:opacity-50"
          >
            <Trash2 size={18} />
            Удалить
          </button>
        </div>
      </section>
    </main>
  );
}