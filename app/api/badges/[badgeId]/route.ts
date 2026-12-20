import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import db from "@/db/drizzle";
import { badges } from "@/db/schema";
import { isAdmin } from "@/lib/admin";

export const GET = async (
  req: Request,
  { params }: { params: { badgeId: number } }
) => {
  if (!(await isAdmin())) {
    return new NextResponse("Unauthorized", { status: 403 });
  }
  const resolvedParams = await params;
  const data = await db.query.badges.findFirst({
    where: eq(badges.id, resolvedParams.badgeId),
  });

  return NextResponse.json(data);
};

export const PUT = async (
  req: Request,
  { params }: { params: { badgeId: number } }
) => {
  if (!(await isAdmin())) {
    return new NextResponse("Unauthorized", { status: 403 });
  }

  const resolvedParams = await params;
  const body = await req.json();

  const data = await db
    .update(badges)
    .set({ ...body })
    .where(eq(badges.id, resolvedParams.badgeId))
    .returning();

  return NextResponse.json(data[0]);
};

export const DELETE = async (
  req: Request,
  { params }: { params: { badgeId: number } }
) => {
  if (!(await isAdmin())) {
    return new NextResponse("Unauthorized", { status: 403 });
  }
  const resolvedParams = await params;
  const data = await db
    .delete(badges)
    .where(eq(badges.id, resolvedParams.badgeId))
    .returning();
  return NextResponse.json(data[0]);
};