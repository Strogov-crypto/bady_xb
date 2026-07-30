import { NextResponse } from "next/server";

import { prisma } from "../../../prisma/lib/prisma";

async function getOrCreateSettings() {
  let settings =
    await prisma.siteSettings.findFirst();

  if (!settings) {
    settings =
      await prisma.siteSettings.create({
        data: {
          projectName: "FLORIDA",

          description:
            "Игровой проект FLORIDA",

          registrationEnabled: true,

          notificationsEnabled: true,

          primaryColor: "#22c55e",

          seasonEndDate: null,

          seasonEndDateUnknown: true,
        },
      });
  }

  return settings;
}

// Получить публичные настройки
export async function GET() {
  try {
    const settings =
      await getOrCreateSettings();

    return NextResponse.json({
      projectName:
        settings.projectName,

      description:
        settings.description,

      registrationEnabled:
        settings.registrationEnabled,

      primaryColor:
        settings.primaryColor,

      seasonEndDate:
        settings.seasonEndDate,

      seasonEndDateUnknown:
        settings.seasonEndDateUnknown,
    });
  } catch (error) {
    console.error(
      "PUBLIC SETTINGS ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Не удалось получить настройки сайта",
      },
      {
        status: 500,
      }
    );
  }
}