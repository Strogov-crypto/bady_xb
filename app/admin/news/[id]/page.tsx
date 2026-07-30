"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import Link from "next/link";

import {
  ArrowLeft,
  ExternalLink,
  Image as ImageIcon,
  Save,
  Trash2,
} from "lucide-react";

import Navbar from "../../../../components/layout/Navbar";

type NewsForm = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
};

export default function EditNewsPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [deleting, setDeleting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [form, setForm] =
    useState<NewsForm>({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      image: "",
    });

  useEffect(() => {
    async function loadNews() {
      try {
        setError("");

        const response = await fetch(
          `/api/admin/news/${id}`,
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
              "Не удалось загрузить новость"
          );
        }

        setForm({
          title: data.title ?? "",
          slug: data.slug ?? "",
          excerpt: data.excerpt ?? "",
          content: data.content ?? "",
          image: data.image ?? "",
        });
      } catch (error) {
        console.error(
          "LOAD NEWS ERROR:",
          error
        );

        setError(
          error instanceof Error
            ? error.message
            : "Ошибка загрузки новости"
        );
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, [id]);

  function updateField(
    field: keyof NewsForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function save() {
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

    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/news/${id}`,
        {
          method: "PUT",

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
            "Не удалось сохранить новость"
        );
      }

      router.push("/admin/news");
      router.refresh();
    } catch (error) {
      console.error(
        "SAVE NEWS ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Ошибка сохранения"
      );
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    const confirmed = confirm(
      "Удалить эту новость? Это действие нельзя отменить."
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setError("");

    try {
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

      router.push("/admin/news");
      router.refresh();
    } catch (error) {
      console.error(
        "DELETE NEWS ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Ошибка удаления"
      );
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#050505] text-white">
        <Navbar />

        <div className="flex min-h-screen items-center justify-center">
          Загрузка новости...
        </div>
      </main>
    );
  }

  if (error && !form.title) {
    return (
      <main className="min-h-screen bg-[#050505] text-white">
        <Navbar />

        <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="text-xl font-bold text-red-400">
            {error}
          </p>

          <Link
            href="/admin/news"
            className="rounded-xl bg-white/10 px-5 py-3 transition hover:bg-white/20"
          >
            Вернуться к новостям
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-32">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <Link
            href="/admin/news"
            className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Назад
          </Link>

          {form.slug && (
            <Link
              href={`/news/${form.slug}`}
              target="_blank"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-green-400"
            >
              Открыть новость
              <ExternalLink size={16} />
            </Link>
          )}
        </div>

        <div className="mt-10">
          <h1 className="text-4xl font-black sm:text-5xl">
            Редактирование новости
          </h1>

          <p className="mt-3 text-zinc-400">
            Измените содержимое и сохраните
            изменения
          </p>
        </div>

        <div className="mt-10 space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-6 sm:p-8">
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-300">
              {error}
            </div>
          )}

          <div>
            <label className="text-sm text-zinc-400">
              Заголовок
            </label>

            <input
              value={form.title}
              onChange={(event) =>
                updateField(
                  "title",
                  event.target.value
                )
              }
              placeholder="Заголовок новости"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-green-400"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-400">
              Slug
            </label>

            <input
              value={form.slug}
              onChange={(event) =>
                updateField(
                  "slug",
                  event.target.value
                )
              }
              placeholder="server-opening"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-green-400"
            />

            <p className="mt-2 text-sm text-zinc-500">
              Адрес новости:
              {" "}
              `/news/{form.slug || "..."}`
            </p>
          </div>

          <div>
            <label className="text-sm text-zinc-400">
              Краткое описание
            </label>

            <textarea
              value={form.excerpt}
              onChange={(event) =>
                updateField(
                  "excerpt",
                  event.target.value
                )
              }
              placeholder="Короткий текст для карточки новости"
              rows={3}
              className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-green-400"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-400">
              Полный текст
            </label>

            <textarea
              value={form.content}
              onChange={(event) =>
                updateField(
                  "content",
                  event.target.value
                )
              }
              placeholder="Полный текст новости"
              rows={12}
              className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-green-400"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 text-zinc-400">
              <ImageIcon size={18} />
              Картинка
            </div>

            <input
              value={form.image}
              onChange={(event) =>
                updateField(
                  "image",
                  event.target.value
                )
              }
              placeholder="/news/image.webp"
              className="mt-3 w-full rounded-xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-green-400"
            />

            {form.image && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                <img
                  src={form.image}
                  alt="Предпросмотр"
                  className="h-64 w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <button
              onClick={save}
              disabled={
                saving || deleting
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-400 py-4 font-black text-black transition hover:bg-green-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={20} />

              {saving
                ? "Сохранение..."
                : "Сохранить изменения"}
            </button>

            <button
              onClick={remove}
              disabled={
                saving || deleting
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-red-500/15 px-6 py-4 font-bold text-red-400 transition hover:bg-red-500/25 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={20} />

              {deleting
                ? "Удаление..."
                : "Удалить"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}