import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  prisma,
} from "../../../../prisma/lib/prisma";

import {
  addWhitelist,
} from "../../../../prisma/lib/minecraft";

type AccessType =
  | "season"
  | "forever";

type YooKassaPayment = {
  id: string;
  status: string;
  paid?: boolean;

  amount?: {
    value?: string;
    currency?: string;
  };

  metadata?: {
    userId?: string;
    access?: string;
    product?: string;
  };
};

const PRODUCTS = {
  season: {
    title: "Сезонный Ключ",
    price: 299,
  },

  forever: {
    title: "Ключ Навсегда",
    price: 599,
  },
} satisfies Record<
  AccessType,
  {
    title: string;
    price: number;
  }
>;

async function getPaymentFromYooKassa(
  paymentId: string,
): Promise<YooKassaPayment> {
  const shopId =
    process.env.YOOKASSA_SHOP_ID;

  const secretKey =
    process.env.YOOKASSA_SECRET_KEY;

  if (!shopId || !secretKey) {
    throw new Error(
      "YooKassa credentials are not configured",
    );
  }

  const authString = Buffer.from(
    `${shopId}:${secretKey}`,
  ).toString("base64");

  const response = await fetch(
    `https://api.yookassa.ru/v3/payments/${paymentId}`,
    {
      method: "GET",

      headers: {
        Authorization:
          `Basic ${authString}`,

        "Content-Type":
          "application/json",
      },

      cache: "no-store",
    },
  );

  const payment =
    await response.json();

  if (!response.ok) {
    console.error(
      "YOOKASSA PAYMENT CHECK ERROR:",
      payment,
    );

    throw new Error(
      "Failed to verify payment",
    );
  }

  return payment;
}

export async function POST(
  req: NextRequest,
) {
  try {
    const notification =
      await req.json();

    if (
      notification.event !==
      "payment.succeeded"
    ) {
      return NextResponse.json({
        ok: true,
        ignored: true,
      });
    }

    const notificationPaymentId =
      notification.object?.id;

    if (
      typeof notificationPaymentId !==
        "string" ||
      !notificationPaymentId
    ) {
      return NextResponse.json(
        {
          error:
            "Payment ID not found",
        },
        {
          status: 400,
        },
      );
    }

    /*
     * Не доверяем данным webhook напрямую.
     * Получаем платёж по API ЮKassa.
     */
    const payment =
      await getPaymentFromYooKassa(
        notificationPaymentId,
      );

    if (
      payment.id !==
      notificationPaymentId
    ) {
      return NextResponse.json(
        {
          error:
            "Payment ID mismatch",
        },
        {
          status: 400,
        },
      );
    }

    if (
      payment.status !== "succeeded" ||
      payment.paid !== true
    ) {
      return NextResponse.json(
        {
          error:
            "Payment is not succeeded",
        },
        {
          status: 400,
        },
      );
    }

    const existingPurchase =
      await prisma.purchase.findUnique({
        where: {
          paymentId: payment.id,
        },
      });

    if (existingPurchase) {
      return NextResponse.json({
        success: true,
        duplicate: true,
      });
    }

    const metadata =
      payment.metadata;

    if (!metadata) {
      return NextResponse.json(
        {
          error:
            "Payment metadata not found",
        },
        {
          status: 400,
        },
      );
    }

    const userId = Number(
      metadata.userId,
    );

    const access =
      metadata.access as
        | AccessType
        | undefined;

    if (
      !Number.isInteger(userId) ||
      userId <= 0
    ) {
      return NextResponse.json(
        {
          error: "Invalid userId",
        },
        {
          status: 400,
        },
      );
    }

    if (
      access !== "season" &&
      access !== "forever"
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid access type",
        },
        {
          status: 400,
        },
      );
    }

    const product =
      PRODUCTS[access];

    const paymentCurrency =
      payment.amount?.currency;

    const paymentValue = Number(
      payment.amount?.value,
    );

    if (
      paymentCurrency !== "RUB" ||
      !Number.isFinite(paymentValue) ||
      paymentValue !== product.price
    ) {
      console.error(
        "INVALID PAYMENT AMOUNT:",
        {
          paymentId: payment.id,
          expectedPrice:
            product.price,
          receivedPrice:
            paymentValue,
          currency:
            paymentCurrency,
        },
      );

      return NextResponse.json(
        {
          error:
            "Invalid payment amount",
        },
        {
          status: 400,
        },
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: userId,
        },

        select: {
          id: true,
          username: true,
        },
      });

    if (!user) {
      return NextResponse.json(
        {
          error:
            "User not found",
        },
        {
          status: 404,
        },
      );
    }

    let expiresAt: Date | null =
      null;

    if (access === "season") {
      const settings =
        await prisma.siteSettings.findFirst({
          select: {
            seasonEndDate: true,
            seasonEndDateUnknown: true,
          },
        });

      expiresAt =
        settings &&
        !settings.seasonEndDateUnknown
          ? settings.seasonEndDate
          : null;
    }

    await prisma.$transaction(
      async (tx) => {
        /*
         * Повторная проверка уже внутри
         * транзакции.
         */
        const duplicate =
          await tx.purchase.findUnique({
            where: {
              paymentId:
                payment.id,
            },
          });

        if (duplicate) {
          return;
        }

        await tx.user.update({
          where: {
            id: userId,
          },

          data:
            access === "forever"
              ? {
                  access:
                    "forever",
                  expiresAt:
                    null,
                }
              : {
                  access:
                    "season",
                  expiresAt,
                },
        });

        await tx.purchase.create({
          data: {
            paymentId:
              payment.id,

            userId,

            product:
              product.title,

            accessType:
              access,

            price:
              product.price,

            currency: "RUB",
          },
        });
      },
    );

    try {
      await addWhitelist(
        user.username,
      );

      console.log(
        `✅ ${user.username} добавлен в whitelist`,
      );
    } catch (error) {
      /*
       * Покупку не отменяем, если
       * Minecraft-сервер временно
       * недоступен.
       */
      console.error(
        "WHITELIST ERROR:",
        error,
      );
    }

    console.log(
      "✅ PURCHASE CREATED:",
      {
        paymentId:
          payment.id,
        userId,
        product:
          product.title,
        price:
          product.price,
      },
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "WEBHOOK ERROR:",
      error,
    );

    return NextResponse.json(
      {
        error: "Webhook error",
      },
      {
        status: 500,
      },
    );
  }
}