import { NextResponse } from "next/server";
import { prisma } from "../../../../prisma/lib/prisma";
import { requireAdmin } from "../../../../prisma/lib/auth";


export async function GET(req: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") ?? "";
    const page = Number(searchParams.get("page") ?? 1);
    const limit = 10;

    const where =
      search.length > 0
        ? {
            OR: [
              {
                username: {
                  contains: search,
                },
              },
              {
                email: {
                  contains: search,
                },
              },
            ],
          }
        : {};

    const users = await prisma.user.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
      skip: (page - 1) * limit,
      take: limit,
    });

    const total = await prisma.user.count({
      where,
    });

    return NextResponse.json({
      users,
      total,
      pages: Math.ceil(total / limit),
      page,
    });
  } catch (e) {
    console.log(e);

    return NextResponse.json(
      {
        error: "Server error",
      },
      {
        status: 500,
      }
    );
  }
}