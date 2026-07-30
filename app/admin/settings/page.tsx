"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  Bell,
  CalendarDays,
  CheckCircle2,
  Globe,
  LockKeyhole,
  Palette,
  Save,
  Shield,
  ShieldAlert,
  UserPlus,
} from "lucide-react";

import Navbar from "../../../components/layout/Navbar";

import {
  applyPrimaryColor,
} from "../../../components/providers/ThemeProvider";

type Settings = {
  id?: number;

  projectName: string;
  description: string;

  registrationEnabled: boolean;
  notificationsEnabled: boolean;

  primaryColor: string;

  seasonEndDate:
    | string
    | null;

  seasonEndDateUnknown: boolean;
};

const initialSettings: Settings = {
  projectName: "",
  description: "",

  registrationEnabled: true,
  notificationsEnabled: true,

  primaryColor: "#22c55e",

  seasonEndDate: null,
  seasonEndDateUnknown: true,
};

export default function SettingsPage() {
  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    saving,
    setSaving,
  ] = useState(false);

  const [
    saved,
    setSaved,
  ] = useState(false);

  const [
    settings,
    setSettings,
  ] =
    useState<Settings>(
      initialSettings
    );

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch(
          "/api/admin/settings",
          {
            credentials:
              "include",

            cache:
              "no-store",
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          throw new Error(
            data.error ||
              "Ошибка загрузки настроек"
          );
        }

        setSettings({
          id: data.id,

          projectName:
            data.projectName ??
            "",

          description:
            data.description ??
            "",

          registrationEnabled:
            data.registrationEnabled ??
            true,

          notificationsEnabled:
            data.notificationsEnabled ??
            true,

          primaryColor:
            data.primaryColor ??
            "#22c55e",

          seasonEndDate:
            data.seasonEndDate ??
            null,

          seasonEndDateUnknown:
            data.seasonEndDateUnknown ??
            true,
        });
      } catch (error) {
        console.error(error);

        alert(
          error instanceof Error
            ? error.message
            : "Ошибка загрузки настроек"
        );
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function update<
    K extends keyof Settings,
  >(
    key: K,
    value: Settings[K]
  ) {
    setSaved(false);

    setSettings(
      (previous) => ({
        ...previous,
        [key]: value,
      })
    );

    if (
      key === "primaryColor" &&
      typeof value === "string" &&
      /^#[0-9a-fA-F]{6}$/.test(
        value
      )
    ) {
      applyPrimaryColor(value);
    }
  }

  async function save() {
    if (
      !settings.seasonEndDateUnknown &&
      !settings.seasonEndDate
    ) {
      alert(
        "Укажите дату окончания сезона или включите параметр «Дата окончания пока неизвестна»."
      );

      return;
    }

    if (
      !settings.registrationEnabled
    ) {
      const confirmed =
        confirm(
          "После сохранения новые пользователи не смогут зарегистрироваться. Уже созданные аккаунты продолжат работать. Отключить регистрацию?"
        );

      if (!confirmed) {
        return;
      }
    }

    setSaving(true);
    setSaved(false);

    try {
      const res = await fetch(
        "/api/admin/settings",
        {
          method: "PUT",

          credentials:
            "include",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            projectName:
              settings.projectName,

            description:
              settings.description,

            registrationEnabled:
              settings.registrationEnabled,

            notificationsEnabled:
              settings.notificationsEnabled,

            primaryColor:
              settings.primaryColor,

            seasonEndDate:
              settings.seasonEndDateUnknown
                ? null
                : settings.seasonEndDate,

            seasonEndDateUnknown:
              settings.seasonEndDateUnknown,
          }),
        }
      );

      const data =
        await res.json();

      if (!res.ok) {
        throw new Error(
          data.error ||
            "Ошибка сохранения настроек"
        );
      }

      setSettings({
        id: data.id,

        projectName:
          data.projectName,

        description:
          data.description,

        registrationEnabled:
          data.registrationEnabled,

        notificationsEnabled:
          data.notificationsEnabled,

        primaryColor:
          data.primaryColor,

        seasonEndDate:
          data.seasonEndDate ??
          null,

        seasonEndDateUnknown:
          data.seasonEndDateUnknown,
      });

      applyPrimaryColor(
        data.primaryColor
      );

      window.dispatchEvent(
        new CustomEvent(
          "site-theme-change",
          {
            detail: {
              color:
                data.primaryColor,
            },
          }
        )
      );

      setSaved(true);

      window.setTimeout(
        () => {
          setSaved(false);
        },
        2500
      );
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Ошибка сохранения"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] text-white">
        <Navbar />

        <div className="flex min-h-screen items-center justify-center">
          Загрузка...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-32">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft
            size={18}
          />

          Назад в админку
        </Link>

        <div className="mt-10">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Настройки проекта
          </h1>

          <p className="mt-3 text-lg text-zinc-400">
            Управление основными
            параметрами FLORIDA
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Globe className="text-green-400" />

              <h2 className="text-2xl font-bold">
                Основные настройки
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Название проекта
                </label>

                <input
                  value={
                    settings.projectName
                  }
                  onChange={(
                    event
                  ) =>
                    update(
                      "projectName",
                      event.target
                        .value
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-green-500/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Описание
                </label>

                <textarea
                  value={
                    settings.description
                  }
                  onChange={(
                    event
                  ) =>
                    update(
                      "description",
                      event.target
                        .value
                    )
                  }
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-green-500/50"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <CalendarDays className="text-green-400" />

              <h2 className="text-2xl font-bold">
                Сезонная проходка
              </h2>
            </div>

            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Эта дата применяется ко
              всем действующим сезонным
              проходкам и новым сезонным
              покупкам.
            </p>

            <label className="mt-6 flex cursor-pointer items-center justify-between gap-6 rounded-2xl border border-white/10 bg-black/20 p-5">
              <span>
                <span className="block font-medium">
                  Дата окончания пока
                  неизвестна
                </span>

                <span className="mt-1 block text-sm text-zinc-400">
                  Сезонные проходки будут
                  храниться без даты
                  окончания.
                </span>
              </span>

              <input
                type="checkbox"
                checked={
                  settings.seasonEndDateUnknown
                }
                onChange={(
                  event
                ) =>
                  update(
                    "seasonEndDateUnknown",
                    event.target
                      .checked
                  )
                }
                className="h-5 w-5 shrink-0 accent-green-500"
              />
            </label>

            <div
              className={`mt-5 transition ${
                settings.seasonEndDateUnknown
                  ? "pointer-events-none opacity-40"
                  : "opacity-100"
              }`}
            >
              <label className="mb-2 block text-sm text-zinc-400">
                Единая дата окончания
                сезона
              </label>

              <input
                type="date"
                disabled={
                  settings.seasonEndDateUnknown
                }
                value={
                  settings.seasonEndDate
                    ? settings.seasonEndDate.slice(
                        0,
                        10
                      )
                    : ""
                }
                onChange={(
                  event
                ) =>
                  update(
                    "seasonEndDate",
                    event.target
                      .value ||
                      null
                  )
                }
                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-green-500/50 disabled:cursor-not-allowed"
              />
            </div>

            {settings.seasonEndDateUnknown && (
              <div className="mt-5 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-sm text-yellow-200">
                После сохранения дата
                окончания будет удалена у
                всех пользователей с
                сезонной проходкой.
              </div>
            )}
          </div>

          <div
            className={`rounded-3xl border p-6 transition sm:p-8 ${
              settings.registrationEnabled
                ? "border-green-500/20 bg-green-500/[0.05]"
                : "border-yellow-500/30 bg-yellow-500/[0.07]"
            }`}
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Shield
                  className={
                    settings.registrationEnabled
                      ? "text-green-400"
                      : "text-yellow-300"
                  }
                />

                <div>
                  <h2 className="text-2xl font-bold">
                    Безопасность
                  </h2>

                  <p className="mt-1 text-sm text-zinc-400">
                    Управление доступом к
                    созданию аккаунтов
                  </p>
                </div>
              </div>

              <div
                className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                  settings.registrationEnabled
                    ? "border-green-500/20 bg-green-500/10 text-green-400"
                    : "border-yellow-500/20 bg-yellow-500/10 text-yellow-300"
                }`}
              >
                {settings.registrationEnabled ? (
                  <>
                    <CheckCircle2
                      size={16}
                    />

                    Регистрация открыта
                  </>
                ) : (
                  <>
                    <LockKeyhole
                      size={16}
                    />

                    Регистрация закрыта
                  </>
                )}
              </div>
            </div>

            <label
              className={`mt-7 flex cursor-pointer items-center justify-between gap-6 rounded-2xl border p-5 transition ${
                settings.registrationEnabled
                  ? "border-green-500/20 bg-green-500/[0.05]"
                  : "border-yellow-500/20 bg-yellow-500/[0.08]"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    settings.registrationEnabled
                      ? "bg-green-500/15 text-green-400"
                      : "bg-yellow-500/15 text-yellow-300"
                  }`}
                >
                  {settings.registrationEnabled ? (
                    <UserPlus
                      size={22}
                    />
                  ) : (
                    <ShieldAlert
                      size={22}
                    />
                  )}
                </div>

                <span>
                  <span className="block font-semibold">
                    Регистрация
                    пользователей
                  </span>

                  <span className="mt-1 block text-sm leading-6 text-zinc-400">
                    {settings.registrationEnabled
                      ? "Новые пользователи могут создавать аккаунты."
                      : "Новые аккаунты создавать нельзя. Уже существующие пользователи смогут входить как обычно."}
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  update(
                    "registrationEnabled",
                    !settings.registrationEnabled
                  )
                }
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  settings.registrationEnabled
                    ? "bg-green-500"
                    : "bg-zinc-700"
                }`}
                aria-label="Переключить регистрацию"
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                    settings.registrationEnabled
                      ? "left-6"
                      : "left-1"
                  }`}
                />
              </button>
            </label>

            {!settings.registrationEnabled && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-sm leading-6 text-yellow-100">
                <ShieldAlert
                  size={20}
                  className="mt-0.5 shrink-0 text-yellow-300"
                />

                <p>
                  После сохранения на
                  странице регистрации
                  появится сообщение о
                  временном отключении.
                  API также будет
                  блокировать любые новые
                  регистрации.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Palette className="text-green-400" />

              <div>
                <h2 className="text-2xl font-bold">
                  Внешний вид
                </h2>

                <p className="mt-1 text-sm text-zinc-400">
                  Управление основным цветом
                  всего сайта
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-[1fr_180px]">
              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Основной цвет сайта
                </label>

                <div className="flex gap-3">
                  <input
                    type="color"
                    value={
                      /^#[0-9a-fA-F]{6}$/.test(
                        settings.primaryColor
                      )
                        ? settings.primaryColor
                        : "#22c55e"
                    }
                    onChange={(event) =>
                      update(
                        "primaryColor",
                        event.target.value
                      )
                    }
                    className="h-14 w-16 shrink-0 cursor-pointer rounded-xl border border-white/10 bg-black/30 p-1"
                  />

                  <input
                    value={
                      settings.primaryColor
                    }
                    onChange={(event) =>
                      update(
                        "primaryColor",
                        event.target.value
                      )
                    }
                    placeholder="#22c55e"
                    maxLength={7}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono uppercase outline-none transition focus:border-green-500/50"
                  />
                </div>

                {!/^#[0-9a-fA-F]{6}$/.test(
                  settings.primaryColor
                ) && (
                  <p className="mt-3 text-sm text-red-400">
                    Цвет должен быть указан в
                    формате #22c55e
                  </p>
                )}

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  Цвет применяется к кнопкам,
                  ссылкам, иконкам, границам,
                  свечению и другим акцентам.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {[
                    "#22c55e",
                    "#3b82f6",
                    "#8b5cf6",
                    "#ec4899",
                    "#f97316",
                    "#06b6d4",
                    "#ef4444",
                  ].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() =>
                        update(
                          "primaryColor",
                          color
                        )
                      }
                      className={`h-10 w-10 rounded-xl border-2 transition hover:scale-110 ${
                        settings.primaryColor.toLowerCase() ===
                        color
                          ? "border-white"
                          : "border-white/10"
                      }`}
                      style={{
                        backgroundColor:
                          color,
                      }}
                      aria-label={`Выбрать цвет ${color}`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm text-zinc-400">
                  Предпросмотр
                </p>

                <div
                  className="flex h-full min-h-40 flex-col items-center justify-center rounded-2xl border p-5 text-center"
                  style={{
                    borderColor:
                      `${settings.primaryColor}55`,

                    backgroundColor:
                      `${settings.primaryColor}15`,
                  }}
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-black"
                    style={{
                      backgroundColor:
                        settings.primaryColor,

                      boxShadow:
                        `0 0 35px ${settings.primaryColor}66`,
                    }}
                  >
                    <Palette size={27} />
                  </div>

                  <p
                    className="mt-4 font-bold"
                    style={{
                      color:
                        settings.primaryColor,
                    }}
                  >
                    FLORIDA
                  </p>

                  <button
                    type="button"
                    className="mt-4 rounded-xl px-5 py-2 font-bold text-black"
                    style={{
                      backgroundColor:
                        settings.primaryColor,
                    }}
                  >
                    Кнопка
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={save}
            disabled={saving}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-4 font-semibold text-black transition disabled:cursor-not-allowed disabled:opacity-50 ${
              saved
                ? "bg-emerald-300"
                : "bg-green-500 hover:bg-green-400"
            }`}
          >
            {saved ? (
              <CheckCircle2
                size={20}
              />
            ) : (
              <Save
                size={20}
              />
            )}

            {saving
              ? "Сохранение..."
              : saved
                ? "Настройки сохранены"
                : "Сохранить настройки"}
          </button>
        </div>
      </section>
    </main>
  );
}