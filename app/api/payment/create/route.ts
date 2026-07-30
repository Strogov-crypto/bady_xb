import {
  NextRequest,
  NextResponse,
} from "next/server";

import jwt from "jsonwebtoken";

type JwtPayload = {
  id: number;
};

type AccessType =
  | "season"
  | "forever";

const PRODUCTS = {
  season: {
    title: "Сезонный Ключ",
    price: "299.00",
  },

  forever: {
    title: "Ключ Навсегда",
    price: "599.00",
  },
} satisfies Record<
  AccessType,
  {
    title: string;
    price: string;
  }
>;

export async function POST(
  req: NextRequest,
) {
  try {
    const token =
      req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        {
          error: "Не авторизован",
        },
        {
          status: 401,
        },
      );
    }

    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET!,
    ) as JwtPayload;

    const body = await req.json();

    const type = body.type as
      | AccessType
      | undefined;

    if (
      type !== "season" &&
      type !== "forever"
    ) {
      return NextResponse.json(
        {
          error:
            "Некорректный тип проходки",
        },
        {
          status: 400,
        },
      );
    }

    const product = PRODUCTS[type];

    const shopId =
      process.env.YOOKASSA_SHOP_ID;

    const secretKey =
      process.env.YOOKASSA_SECRET_KEY;

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL;

    if (
      !shopId ||
      !secretKey ||
      !siteUrl
    ) {
      console.error(
        "Не заполнены переменные окружения ЮKassa",
      );

      return NextResponse.json(
        {
          error:
            "Платёжная система временно недоступна",
        },
        {
          status: 500,
        },
      );
    }

    const authString = Buffer.from(
      `${shopId}:${secretKey}`,
    ).toString("base64");

    const paymentResponse = await fetch(
      "https://api.yookassa.ru/v3/payments",
      {
        method: "POST",

        headers: {
          Authorization:
            `Basic ${authString}`,

          "Content-Type":
            "application/json",

          "Idempotence-Key":
            crypto.randomUUID(),
        },

        body: JSON.stringify({
          amount: {
            value: product.price,
            currency: "RUB",
          },

          capture: true,

          confirmation: {
            type: "redirect",

            return_url:
              `${siteUrl}/profile`,
          },

          description: product.title,

          metadata: {
            userId: String(payload.id),
            access: type,
            product: product.title,
          },
        }),
      },
    );

    const payment =
      await paymentResponse.json();

    if (!paymentResponse.ok) {
      console.error(
        "YOOKASSA CREATE ERROR:",
        payment,
      );

      return NextResponse.json(
        {
          error:
            "Не удалось создать платёж",
        },
        {
          status: 500,
        },
      );
    }

    const confirmationUrl =
      payment.confirmation
        ?.confirmation_url;

    if (!confirmationUrl) {
      return NextResponse.json(
        {
          error:
            "ЮKassa не вернула ссылку на оплату",
        },
        {
          status: 500,
        },
      );
    }

    return NextResponse.json({
      url: confirmationUrl,
    });
  } catch (error) {
    console.error(
      "PAYMENT CREATE ERROR:",
      error,
    );

    if (
      error instanceof jwt.JsonWebTokenError
    ) {
      return NextResponse.json(
        {
          error:
            "Сессия недействительна",
        },
        {
          status: 401,
        },
      );
    }

    return NextResponse.json(
      {
        error:
          "Ошибка создания платежа",
      },
      {
        status: 500,
      },
    );
  }
}