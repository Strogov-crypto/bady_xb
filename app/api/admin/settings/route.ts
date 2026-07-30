import {
  NextResponse,
} from "next/server";

import {
  prisma,
} from "../../../../prisma/lib/prisma";

import {
  requireAdmin,
} from "../../../../prisma/lib/auth";

const DEFAULT_PRIMARY_COLOR =
  "#22c55e";

function normalizePrimaryColor(
  value: unknown
): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const color =
    value.trim();

  if (
    /^#[0-9a-fA-F]{6}$/.test(
      color
    )
  ) {
    return color.toLowerCase();
  }

  if (
    /^#[0-9a-fA-F]{3}$/.test(
      color
    )
  ) {
    const r = color[1];
    const g = color[2];
    const b = color[3];

    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }

  return null;
}

async function getOrCreateSettings() {
  let settings =
    await prisma.siteSettings.findFirst();

  if (!settings) {
    settings =
      await prisma.siteSettings.create({
        data: {
          projectName:
            "FLORIDA",

          description:
            "Игровой проект FLORIDA",

          registrationEnabled:
            true,

          notificationsEnabled:
            true,

          primaryColor:
            DEFAULT_PRIMARY_COLOR,

          seasonEndDate:
            null,

          seasonEndDateUnknown:
            true,
        },
      });
  }

  return settings;
}

export async function GET() {
  try {
    await requireAdmin();

    const settings =
      await getOrCreateSettings();

    return NextResponse.json(
      settings
    );
  } catch (error: unknown) {
    console.error(
      "ADMIN SETTINGS GET ERROR:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Неизвестная ошибка";

    const status =
      message === "Unauthorized"
        ? 401
        : message === "Forbidden"
          ? 403
          : 500;

    return NextResponse.json(
      {
        error:
          status === 500
            ? "Не удалось получить настройки"
            : message,
      },
      {
        status,
      }
    );
  }
}

export async function PUT(
  req: Request
) {
  try {
    await requireAdmin();

    const body =
      await req.json();

    const current =
      await getOrCreateSettings();

    const primaryColor =
      normalizePrimaryColor(
        body.primaryColor
      );

    if (!primaryColor) {
      return NextResponse.json(
        {
          error:
            "Основной цвет должен быть в формате HEX, например #22c55e",
        },
        {
          status: 400,
        }
      );
    }

    const seasonEndDateUnknown =
      body.seasonEndDateUnknown ===
      true;

    let seasonEndDate:
      | Date
      | null = null;

    if (!seasonEndDateUnknown) {
      if (!body.seasonEndDate) {
        return NextResponse.json(
          {
            error:
              "Укажите дату окончания сезона или включите «Дата окончания неизвестна».",
          },
          {
            status: 400,
          }
        );
      }

      const dateString =
        String(
          body.seasonEndDate
        ).slice(0, 10);

      seasonEndDate =
        new Date(
          `${dateString}T23:59:59.999Z`
        );

      if (
        Number.isNaN(
          seasonEndDate.getTime()
        )
      ) {
        return NextResponse.json(
          {
            error:
              "Некорректная дата окончания сезона",
          },
          {
            status: 400,
          }
        );
      }
    }

    const result =
      await prisma.$transaction(
        async (tx) => {
          const settings =
            await tx.siteSettings.update({
              where: {
                id: current.id,
              },

              data: {
                projectName:
                  typeof body.projectName ===
                  "string"
                    ? body.projectName.trim()
                    : current.projectName,

                description:
                  typeof body.description ===
                  "string"
                    ? body.description.trim()
                    : current.description,

                registrationEnabled:
                  typeof body.registrationEnabled ===
                  "boolean"
                    ? body.registrationEnabled
                    : current.registrationEnabled,

                notificationsEnabled:
                  typeof body.notificationsEnabled ===
                  "boolean"
                    ? body.notificationsEnabled
                    : current.notificationsEnabled,

                primaryColor,

                seasonEndDate,
                seasonEndDateUnknown,
              },
            });

          const updatedUsers =
            await tx.user.updateMany({
              where: {
                access: "season",
              },

              data: {
                expiresAt:
                  seasonEndDate,
              },
            });

          return {
            settings,

            updatedSeasonUsers:
              updatedUsers.count,
          };
        }
      );

    return NextResponse.json({
      ...result.settings,

      updatedSeasonUsers:
        result.updatedSeasonUsers,
    });
  } catch (error: unknown) {
    console.error(
      "ADMIN SETTINGS UPDATE ERROR:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Неизвестная ошибка";

    const status =
      message === "Unauthorized"
        ? 401
        : message === "Forbidden"
          ? 403
          : 500;

    return NextResponse.json(
      {
        error:
          status === 500
            ? "Ошибка сохранения настроек"
            : message,
      },
      {
        status,
      }
    );
  }
}