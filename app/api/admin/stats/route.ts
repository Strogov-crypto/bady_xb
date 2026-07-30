import {
  NextResponse,
} from "next/server";

import {
  prisma,
} from "../../../../prisma/lib/prisma";

import {
  requireAdmin,
} from "../../../../prisma/lib/auth";

function getDateKey(
  date: Date,
): string {
  return date
    .toISOString()
    .slice(0, 10);
}

function getShortDate(
  date: Date,
): string {
  return new Intl.DateTimeFormat(
    "ru-RU",
    {
      day: "2-digit",
      month: "2-digit",
      timeZone: "UTC",
    },
  ).format(date);
}

export async function GET() {
  try {
    await requireAdmin();

    const now = new Date();

    const chartStartDate =
      new Date(
        Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth(),
          now.getUTCDate() - 6,
          0,
          0,
          0,
          0,
        ),
      );

    const [
      users,
      news,
      purchases,
      money,
      lastUsers,
      lastPurchases,
      recentPurchases,
      seasonPurchases,
      foreverPurchases,
    ] = await Promise.all([
      prisma.user.count(),

      prisma.news.count(),

      prisma.purchase.count(),

      prisma.purchase.aggregate({
        _sum: {
          price: true,
        },
      }),

      prisma.user.findMany({
        take: 5,

        orderBy: {
          createdAt: "desc",
        },

        select: {
          id: true,
          username: true,
          email: true,
          createdAt: true,
        },
      }),

      prisma.purchase.findMany({
        take: 10,

        orderBy: {
          createdAt: "desc",
        },

        select: {
          id: true,
          paymentId: true,
          product: true,
          accessType: true,
          price: true,
          currency: true,
          createdAt: true,

          user: {
            select: {
              id: true,
              username: true,
              email: true,
            },
          },
        },
      }),

      prisma.purchase.findMany({
        where: {
          createdAt: {
            gte: chartStartDate,
          },
        },

        select: {
          price: true,
          createdAt: true,
        },

        orderBy: {
          createdAt: "asc",
        },
      }),

      prisma.purchase.count({
        where: {
          accessType: "season",
        },
      }),

      prisma.purchase.count({
        where: {
          accessType:
            "forever",
        },
      }),
    ]);

    const salesMap =
      new Map<
        string,
        {
          purchases: number;
          revenue: number;
        }
      >();

    for (
      let index = 0;
      index < 7;
      index += 1
    ) {
      const date = new Date(
        chartStartDate,
      );

      date.setUTCDate(
        chartStartDate.getUTCDate() +
          index,
      );

      salesMap.set(
        getDateKey(date),
        {
          purchases: 0,
          revenue: 0,
        },
      );
    }

    for (
      const purchase
      of recentPurchases
    ) {
      const key = getDateKey(
        purchase.createdAt,
      );

      const current =
        salesMap.get(key);

      if (!current) {
        continue;
      }

      current.purchases += 1;
      current.revenue +=
        purchase.price;
    }

    const salesChart = Array.from(
      salesMap.entries(),
    ).map(
      ([
        dateKey,
        values,
      ]) => {
        const date = new Date(
          `${dateKey}T00:00:00.000Z`,
        );

        return {
          date: dateKey,
          name:
            getShortDate(date),
          purchases:
            values.purchases,
          revenue:
            values.revenue,
        };
      },
    );

    return NextResponse.json({
      users,
      news,
      purchases,

      money:
        money._sum.price ?? 0,

      purchaseTypes: {
        season:
          seasonPurchases,

        forever:
          foreverPurchases,
      },

      lastUsers,
      lastPurchases,
      salesChart,
    });
  } catch (error) {
    console.error(
      "ADMIN STATS ERROR:",
      error,
    );

    const message =
      error instanceof Error
        ? error.message
        : "Server error";

    const status =
      message ===
      "Unauthorized"
        ? 401
        : message ===
            "Forbidden"
          ? 403
          : 500;

    return NextResponse.json(
      {
        error: message,
      },
      {
        status,
      },
    );
  }
}