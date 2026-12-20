export const POINTS_TO_REFILL = 400;
export const MAX_HEARTS = 5;
type QuestType = "xp" | "streak";

export const quests: {
  title: string;
  value: number;
  type: QuestType;
}[] = [
  {
    title: "Earn 50 XP",
    value: 50,
    type: "xp",
  },
  {
    title: "Earn 200 XP",
    value: 200,
    type: "xp",
  },
  {
    title: "Earn 500 XP",
    value: 500,
    type: "xp",
  },
  {
    title: "Earn 1000 XP",
    value: 1000,
    type: "xp",
  },
  {
    title: "Earn 5000 XP",
    value: 5000,
    type: "xp",
  },
  {
    title: "7-day streak",
    value: 7,
    type: "streak",
  },
  {
    title: "14-day streak",
    value: 14,
    type: "streak",
  },
  {
    title: "30-day streak",
    value: 30,
    type: "streak",
  },
];
