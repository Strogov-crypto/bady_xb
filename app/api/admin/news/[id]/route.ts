import { NextResponse } from "next/server";
import { prisma } from "../../../../../prisma/lib/prisma";
import { requireAdmin } from "../../../../../prisma/lib/auth";

function createSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");
}

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function getErrorStatus(error: unknown): number {
  const message =
    error instanceof Error
      ? error.message
      : "";

  if (message === "Unauthorized") {
    return 401;
  }

  if (message === "Forbidden") {
    return 403;
  }

  return 500;
}

// Получить одну новость
export async function GET(
  request: Request,
  context: RouteContext
) {
  try {
    await requireAdmin();

    const { id } = await context.params;
    const newsId = Number(id);

    if (
      !Number.isInteger(newsId) ||
      newsId <= 0
    ) {
      return NextResponse.json(
        {
          error: "Некорректный ID новости",
        },
        {
          status: 400,
        }
      );
    }

    const news =
      await prisma.news.findUnique({
        where: {
          id: newsId,
        },
      });

    if (!news) {
      return NextResponse.json(
        {
          error: "Новость не найдена",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(news);
  } catch (error: unknown) {
    console.error(
      "GET NEWS ERROR:",
      error
    );

    const status =
      getErrorStatus(error);

    return NextResponse.json(
      {
        error:
          status === 500
            ? "Ошибка получения новости"
            : error instanceof Error
              ? error.message
              : "Ошибка авторизации",
      },
      {
        status,
      }
    );
  }
}

// Обновить новость
export async function PUT(
  request: Request,
  context: RouteContext
) {
  try {
    await requireAdmin();

    const { id } = await context.params;
    const newsId = Number(id);

    if (
      !Number.isInteger(newsId) ||
      newsId <= 0
    ) {
      return NextResponse.json(
        {
          error: "Некорректный ID новости",
        },
        {
          status: 400,
        }
      );
    }

    const body = await request.json();

    const title =
      typeof body.title === "string"
        ? body.title.trim()
        : "";

    const excerpt =
      typeof body.excerpt === "string"
        ? body.excerpt.trim()
        : "";

    const content =
      typeof body.content === "string"
        ? body.content.trim()
        : "";

    const image =
      typeof body.image === "string"
        ? body.image.trim()
        : "";

    const requestedSlug =
      typeof body.slug === "string"
        ? body.slug.trim()
        : "";

    if (!title || !content) {
      return NextResponse.json(
        {
          error:
            "Заголовок и текст новости обязательны",
        },
        {
          status: 400,
        }
      );
    }

    const slug =
      createSlug(
        requestedSlug || title
      );

    if (!slug) {
      return NextResponse.json(
        {
          error:
            "Не удалось сформировать slug",
        },
        {
          status: 400,
        }
      );
    }

    const existingNews =
      await prisma.news.findUnique({
        where: {
          id: newsId,
        },
      });

    if (!existingNews) {
      return NextResponse.json(
        {
          error: "Новость не найдена",
        },
        {
          status: 404,
        }
      );
    }

    const slugOwner =
      await prisma.news.findUnique({
        where: {
          slug,
        },
      });

    if (
      slugOwner &&
      slugOwner.id !== newsId
    ) {
      return NextResponse.json(
        {
          error:
            "Новость с таким slug уже существует",
        },
        {
          status: 409,
        }
      );
    }

    const updated =
      await prisma.news.update({
        where: {
          id: newsId,
        },

        data: {
          title,
          slug,
          excerpt,
          content,
          image: image || null,
        },
      });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    console.error(
      "UPDATE NEWS ERROR:",
      error
    );

    const status =
      getErrorStatus(error);

    return NextResponse.json(
      {
        error:
          status === 500
            ? "Ошибка обновления новости"
            : error instanceof Error
              ? error.message
              : "Ошибка авторизации",
      },
      {
        status,
      }
    );
  }
}

// Удалить новость
export async function DELETE(
  request: Request,
  context: RouteContext
) {
  try {
    await requireAdmin();

    const { id } = await context.params;
    const newsId = Number(id);

    if (
      !Number.isInteger(newsId) ||
      newsId <= 0
    ) {
      return NextResponse.json(
        {
          error: "Некорректный ID новости",
        },
        {
          status: 400,
        }
      );
    }

    const news =
      await prisma.news.findUnique({
        where: {
          id: newsId,
        },
      });

    if (!news) {
      return NextResponse.json(
        {
          error: "Новость не найдена",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.news.delete({
      where: {
        id: newsId,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error: unknown) {
    console.error(
      "DELETE NEWS ERROR:",
      error
    );

    const status =
      getErrorStatus(error);

    return NextResponse.json(
      {
        error:
          status === 500
            ? "Ошибка удаления новости"
            : error instanceof Error
              ? error.message
              : "Ошибка авторизации",
      },
      {
        status,
      }
    );
  }
}