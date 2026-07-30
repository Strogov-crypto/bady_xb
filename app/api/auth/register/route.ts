import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { prisma } from "../../../../prisma/lib/prisma";

async function isRegistrationEnabled(): Promise<boolean> {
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

  return settings.registrationEnabled;
}

export async function POST(
  req: Request
) {
  try {
    const registrationEnabled =
      await isRegistrationEnabled();

    if (!registrationEnabled) {
      return NextResponse.json(
        {
          error:
            "Регистрация новых пользователей временно отключена",

          code:
            "REGISTRATION_DISABLED",
        },
        {
          status: 403,
        }
      );
    }

    const body =
      await req.json();

    const username =
      typeof body.username === "string"
        ? body.username.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email
            .trim()
            .toLowerCase()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    // Ник
    if (!username) {
      return NextResponse.json(
        {
          error: "Введите ник",
        },
        {
          status: 400,
        }
      );
    }

    if (
      username.length < 3 ||
      username.length > 16
    ) {
      return NextResponse.json(
        {
          error:
            "Ник должен быть от 3 до 16 символов",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !/^[a-zA-Z0-9_]+$/.test(
        username
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Ник может содержать только латинские буквы, цифры и _",
        },
        {
          status: 400,
        }
      );
    }

    // Email
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Введите корректный Email",
        },
        {
          status: 400,
        }
      );
    }

    // Пароль
    if (password.length < 8) {
      return NextResponse.json(
        {
          error:
            "Пароль должен быть минимум 8 символов",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !/[A-Za-z]/.test(password)
    ) {
      return NextResponse.json(
        {
          error:
            "Пароль должен содержать буквы",
        },
        {
          status: 400,
        }
      );
    }

    if (!/[0-9]/.test(password)) {
      return NextResponse.json(
        {
          error:
            "Пароль должен содержать цифры",
        },
        {
          status: 400,
        }
      );
    }

    const exists =
      await prisma.user.findFirst({
        where: {
          OR: [
            {
              username,
            },
            {
              email,
            },
          ],
        },
      });

    if (exists) {
      return NextResponse.json(
        {
          error:
            exists.username ===
            username
              ? "Этот ник уже занят"
              : "Этот Email уже используется",
        },
        {
          status: 400,
        }
      );
    }

    const hash =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await prisma.user.create({
        data: {
          username,
          email,
          password: hash,

          role: "user",
          access: "none",
        },
      });

    const jwtSecret =
      process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error(
        "JWT_SECRET не указан"
      );

      return NextResponse.json(
        {
          error:
            "Ошибка конфигурации сервера",
        },
        {
          status: 500,
        }
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },

      jwtSecret,

      {
        expiresIn: "7d",
      }
    );

    const response =
      NextResponse.json({
        success: true,

        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          access: user.access,
        },
      });

    response.cookies.set(
      "token",
      token,
      {
        httpOnly: true,

        secure:
          process.env.NODE_ENV ===
          "production",

        sameSite: "lax",

        path: "/",

        maxAge:
          60 * 60 * 24 * 7,
      }
    );

    return response;
  } catch (error) {
    console.error(
      "REGISTER ERROR:",
      error
    );

    return NextResponse.json(
      {
        error: "Ошибка сервера",
      },
      {
        status: 500,
      }
    );
  }
}