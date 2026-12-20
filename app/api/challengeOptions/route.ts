import { NextRequest, NextResponse } from "next/server";
import { asc, desc } from "drizzle-orm";

import db from "@/db/drizzle";
import { isAdmin } from "@/lib/admin";
import { challengeOptions } from "@/db/schema";

export const GET = async (req: NextRequest) => {
  if (!(await isAdmin())) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(req.url);
    const sortParam = searchParams.get("sort");
    let orderBy; 
    if (sortParam) {
      try {
        const parsedSort = JSON.parse(sortParam);
  
        if (Array.isArray(parsedSort) && parsedSort.length === 2) {
          const [sortColumn, sortDirection] = parsedSort;
  
          const isAscending = sortDirection?.toUpperCase() === "ASC";
          const isDescending = sortDirection?.toUpperCase() === "DESC";
  
          if (sortColumn && (isAscending || isDescending)) {
            const column = (challengeOptions as any)[sortColumn];
  
            if (column) { 
              orderBy = isAscending ? [asc(column)] : [desc(column)];
            } else {
              console.warn(`Sorting column "${sortColumn}" not found in schema. No sorting applied.`);
            }
          }
        } else {
          console.warn('Sort parameter is not in the expected ["column", "direction"] format.');
        }
      } catch (e) {
        console.error("Failed to parse 'sort' parameter as JSON:", e);
      }
    }

  const data = await db.query.challengeOptions.findMany({
    orderBy,
  });

  return NextResponse.json(data);
};

export const POST = async (req: Request) => {
  if (!(await isAdmin())) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const data = await db.insert(challengeOptions).values({
    ...body,
  }).returning();

  return NextResponse.json(data[0]);
};
