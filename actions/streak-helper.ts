"use server";

import db from "@/db/drizzle";
import { userProgress } from "@/db/schema";
import { eq } from "drizzle-orm";

function differenceInCalendarDays(dateLeft: Date, dateRight: Date) {
  // resetting time portion to midnight for both dates
  const left = Date.UTC(dateLeft.getFullYear(), dateLeft.getMonth(), dateLeft.getDate());
  const right = Date.UTC(dateRight.getFullYear(), dateRight.getMonth(), dateRight.getDate());

  const diffTime = left - right;
  // divide it by miliseconds in a day to get the difference in days
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export async function updateStreak(userId: string): Promise<{ status: "extended" | "started" | "unchanged" | "failed" }> {
  const now = new Date();

  const user = await db.query.userProgress.findFirst({
    where: eq(userProgress.userId, userId),
  });

  if (!user) return{ status: "failed" };

  const daysDiff = differenceInCalendarDays(now, user.lastActive);

  if (daysDiff === 0) {
    if (user.currentStreak === 0) {
      // first activity ever
      await db.update(userProgress).set({
        currentStreak: 1,
        longestStreak: 1,
        lastActive: now,
      }).where(eq(userProgress.userId, userId));
      return { status: "started" };
    }
    return { status: "unchanged" };
  }
  else if (daysDiff === 1) { //extend streak
    const newStreak = user.currentStreak + 1;

    await db.update(userProgress).set({
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, user.longestStreak),
      lastActive: now,
    }).where(eq(userProgress.userId, userId));
    return { status: "extended" };
  } else { //reset streak
    await db.update(userProgress).set({
      currentStreak: 1,
      lastActive: now,
    }).where(eq(userProgress.userId, userId));
    return { status: "started" };
  }
}
