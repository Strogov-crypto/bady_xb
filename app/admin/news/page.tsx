"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  ArrowLeft,
  Edit3,
  Newspaper,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import Navbar from "../../../components/layout/Navbar";

type News = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string | null;
  createdAt: string;
};

type NewsForm = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
};

const emptyForm: NewsForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: "",
};

export default function AdminNews() {
  const [news, setNews] =
    useState<News[]>([]);

  const [open, setOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [creating, setCreating] =
    useState(false);

  const [error, setError] =
    useState("");

  const [form, setForm] =
    useState<NewsForm>(emptyForm);

  async function load() {
    try {
      setError("");

      const response = await fetch(
        "/api/admin/news",
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Не удалось загрузить новости"
        );
      }

      setNews(
        Array.isArray(data) ? data : []
      );
    } catch (error) {
      console.error(
        "LOAD NEWS ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Ошибка загрузки новостей"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function updateField(
    field: keyof NewsForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function create() {
    if (!form.title.trim()) {
      setError("Введите заголовок");
      return;
    }

    if (!form.content.trim()) {
      setError(
        "Введите полный текст новости"
      );
      return;
    }

    setCreating(true);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/news",
        {
          method: "POST",

          credentials: "include",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Не удалось создать новость"
        );
      }

      setForm(emptyForm);
      setOpen(false);

      await load();
    } catch (error) {
      console.error(
        "CREATE NEWS ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Ошибка создания новости"
      );
    } finally {
      setCreating(false);
    }
  }

  async function remove(
    id: number
  ) {
    const confirmed = confirm(
      "Удалить эту новость?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `/api/admin/news/${id}`,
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
            "Не удалось удалить новость"
        );
      }

      setNews((previous) =>
        previous.filter(
          (item) => item.id !== id
        )
      );
    } catch (error) {
      console.error(
        "DELETE NEWS ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Ошибка удаления новости"
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-32">
        <Link
          href="/admin"
          className="flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Назад
        </Link>

        <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-4xl font-black sm:text-5xl">
              Новости
            </h1>

            <p className="mt-3 text-zinc-400">
              Управление новостями FLORIDA
            </p>
          </div>

          <button
            onClick={() =>
              setOpen((previous) =>
                !previous
              )
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-green-400 px-5 py-3 font-bold text-black transition hover:bg-green-300"
          >
            {open ? (
              <X size={20} />
            ) : (
              <Plus size={20} />
            )}

            {open
              ? "Закрыть"
              : "Создать"}
          </button>
        </div>

        {error && (
          <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </div>
        )}

        {open && (
          <div className="mt-10 space-y-5 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div>
              <label className="text-sm text-zinc-400">
                Заголовок
              </label>

              <input
                placeholder="Открытие сервера"
                value={form.title}
                onChange={(event) =>
                  updateField(
                    "title",
                    event.target.value
                  )
                }
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none transition focus:border-green-400"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Slug
              </label>

              <input
                placeholder="Можно оставить пустым"
                value={form.slug}
                onChange={(event) =>
                  updateField(
                    "slug",
                    event.target.value
                  )
                }
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none transition focus:border-green-400"
              />

              <p className="mt-2 text-sm text-zinc-500">
                Если оставить пустым, slug
                создастся из заголовка.
              </p>
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Краткое описание
              </label>

              <textarea
                placeholder="Текст для карточки новости"
                rows={3}
                value={form.excerpt}
                onChange={(event) =>
                  updateField(
                    "excerpt",
                    event.target.value
                  )
                }
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 p-4 outline-none transition focus:border-green-400"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Полный текст
              </label>

              <textarea
                placeholder="Полный текст новости"
                rows={8}
                value={form.content}
                onChange={(event) =>
                  updateField(
                    "content",
                    event.target.value
                  )
                }
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 p-4 outline-none transition focus:border-green-400"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Изображение
              </label>

              <input
                placeholder="/news/image.webp"
                value={form.image}
                onChange={(event) =>
                  updateField(
                    "image",
                    event.target.value
                  )
                }
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none transition focus:border-green-400"
              />
            </div>

            <button
              onClick={create}
              disabled={creating}
              className="rounded-xl bg-green-400 px-6 py-3 font-bold text-black transition hover:bg-green-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {creating
                ? "Создание..."
                : "Создать новость"}
            </button>
          </div>
        )}

        {loading ? (
          <div className="mt-12 text-zinc-400">
            Загрузка новостей...
          </div>
        ) : news.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-12 text-center">
            <Newspaper className="mx-auto text-zinc-600" />

            <h2 className="mt-5 text-2xl font-bold">
              Новостей пока нет
            </h2>

            <p className="mt-2 text-zinc-500">
              Создайте первую новость проекта.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {news.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-black/30">
                    <Newspaper
                      size={42}
                      className="text-green-400"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-green-400">
                    /{item.slug}
                  </p>

                  <h2 className="mt-3 text-2xl font-bold">
                    {item.title}
                  </h2>

                  <p className="mt-3 line-clamp-3 flex-1 text-zinc-400">
                    {item.excerpt ||
                      "Без краткого описания"}
                  </p>

                  <span className="mt-5 text-sm text-zinc-500">
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString(
                      "ru-RU"
                    )}
                  </span>

                  <div className="mt-5 flex gap-3 border-t border-white/10 pt-5">
                    <Link
                      href={`/admin/news/${item.id}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-400/15 px-4 py-3 font-semibold text-green-400 transition hover:bg-green-400/25"
                    >
                      <Edit3 size={18} />
                      Изменить
                    </Link>

                    <button
                      onClick={() =>
                        remove(item.id)
                      }
                      className="rounded-xl bg-red-500/15 p-3 text-red-400 transition hover:bg-red-500/25"
                      title="Удалить новость"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}