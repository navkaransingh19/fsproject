import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json();
    const { title, content, mood } = body;

    if (!title || !content) {
      return new NextResponse("Missing title or content", { status: 400 });
    }

    const note = await prisma.note.findUnique({
      where: { id },
    });

    if (!note || note.userId !== session.user.id) {
      return new NextResponse("Not Found or Unauthorized", { status: 404 });
    }

    const updatedNote = await prisma.note.update({
      where: { id },
      data: {
        title,
        content,
        mood,
      },
    });
    return NextResponse.json(updatedNote);
  } catch (error) {
    console.error(error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const { id } = await params;
    const note = await prisma.note.findUnique({
      where: { id },
    });

    if (!note || note.userId !== session.user.id) {
      return new NextResponse("Not Found or Unauthorized", { status: 404 });
    }

    await prisma.note.delete({
      where: { id },
    });
    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error(error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
