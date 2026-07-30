import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../prisma/lib/prisma";
import { requireAdmin } from "../../../../../prisma/lib/auth";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

// Получить пользователя
export async function GET(
  req: NextRequest,
  { params }: Context
) {
  try {
    await requireAdmin();
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        purchases: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

// Изменить пользователя
export async function PUT(
  req: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    const body = await req.json();

    const user = await prisma.user.update({
      where: {
        id: Number(id),
      },
      data: {
        username: body.username,
        email: body.email,
        role: body.role,
        access: body.access,
        blocked: body.blocked,
        expiresAt: body.expiresAt
          ? new Date(body.expiresAt)
          : null,
      },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

// Удалить пользователя
export async function DELETE(
  req: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    await prisma.user.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}