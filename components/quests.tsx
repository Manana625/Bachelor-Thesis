import Link from "next/link";
import Image from "next/image";

import { quests } from "@/constants";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type Props = {
  points: number;
  currentStreak: number;
};

export const Quests = ({ points, currentStreak}: Props) => {
  let isEmpty = true;
  return (
    <div className="border-dashed border-2 rounded-sm p-4 space-y-4 bg-[#fcfbf9]">
      <div className="flex items-center justify-between w-full space-y-2">
        <h3 className="font-bold text-lg">
          Incomplete Milestones
        </h3>
        <Link href="/quests#quests-section">
          <Button
            size="sm"
            variant="primaryOutline"
          >
            View all
          </Button>
        </Link>
      </div>
      <ul className="w-full space-y-4">
        {quests.map((quest) => {
          const progressSource =
                quest.type === "xp"
                  ? points
                  : currentStreak;
          const iconSrc = quest.type === "xp" ? "/points.svg" : "/streak.svg";
          const progress = (progressSource / quest.value) * 100;
          if (progress >= 100) {
            // skip rendering completed quests
            return null;
          }
          isEmpty = false;
          return (
            <div
              className="flex items-center w-full pb-4 gap-x-3"
              key={quest.title}
            >
              <Image
                src={iconSrc}
                alt={quest.type === "xp" ? "Points" : "Streak"}
                width={40}
                height={40}
              />
              <div className="flex flex-col gap-y-2 w-full">
                <p className="text-neutral-700 text-sm font-bold">
                  {quest.title}
                </p>
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          )
        })}
        {/* displaying message if all quests are completed */}
        {isEmpty && (
          <p className="text-sm text-neutral-600 italic">🎉 All quests completed!</p>
        )}
      </ul>
    </div>
  );
};
