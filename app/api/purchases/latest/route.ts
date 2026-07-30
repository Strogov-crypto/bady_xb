import { NextResponse } from "next/server";

import {
  prisma,
} from "../../../../prisma/lib/prisma";

export async function GET() {
  try {
    const purchases =
      await prisma.purchase.findMany({
        take: 15,

        orderBy: {
          createdAt: "desc",
        },

        select: {
          id: true,
          product: true,
          accessType: true,
          createdAt: true,

          user: {
            select: {
              username: true,
            },
          },
        },
      });

    return NextResponse.json(
      {
        purchases,
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=30, stale-while-revalidate=60",
        },
      },
    );
  } catch (error) {
    console.error(
      "LATEST PURCHASES ERROR:",
      error,
    );

    return NextResponse.json(
      {
        purchases: [],
      },
      {
        status: 500,
      },
    );
  }
}