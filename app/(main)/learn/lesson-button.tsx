"use client";

import Link from "next/link";
import { BookCheck, Square, CheckSquare } from "lucide-react";
import { CircularProgressbarWithChildren } from "react-circular-progressbar";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import "react-circular-progressbar/dist/styles.css";

type Props = {
  id: number;
  index: number;
  totalCount: number;
  locked?: boolean;
  current?: boolean;
  percentage: number;
};

export const LessonButton = ({
  id,
  index,
  totalCount,
  locked,
  current,
  percentage
}: Props) => {
  const cycleLength = 4;
  const cycleIndex = index % cycleLength;

  let indentationLevel;

  if (cycleIndex === 0) {
    indentationLevel = cycleIndex;
  } else if (cycleIndex === 1) {
    indentationLevel = -1;
  } else if (cycleIndex === 2) {
    indentationLevel = 0;
  } else {
    indentationLevel = 1;
  }

  const rightPosition = indentationLevel * 80;

  const isFirst = index === 0;
  const isLast = index === totalCount;
  const isCompleted = !current && !locked;

  const Icon = isCompleted ? CheckSquare : isLast ? BookCheck : Square;

  const href = isCompleted ? `/lesson/${id}` : "/lesson";

  return (
    <Link 
      href={href} 
      aria-disabled={locked} 
      style={{ pointerEvents: locked ? "none" : "auto" }}
    >
      <div
        className="relative"
        style={{
          right: `${rightPosition}px`,
          marginTop: isFirst && !isCompleted ? 60 : 24,
        }}
      >
        {current ? (
          <div className="h-[102px] w-[102px] relative">
            <div className="absolute -top-6 left-2.5 px-3 py-2.5 border-2 font-bold text-green-600 bg-white rounded-xl animate-bounce tracking-wide z-10">
              Start✍🏻
              <div
                className="absolute left-1/2 -bottom-2 w-0 h-0 border-x-8 border-x-transparent border-t-8 transform -translate-x-1/2"
              />
            </div>
            <div className="absolute inset-0 rounded-full bg-[#e5e7eb] z-0">
            <CircularProgressbarWithChildren
              value={Number.isNaN(percentage) ? 0 : percentage}
              strokeWidth={5}
              styles={{
                path: {
                  stroke: "#3B82F6", //blue-500 //"#60A5FA", //blue-400
                },
                trail: {
                  stroke: "#d1d5db",
                },
              }}
            >
              <Button
                size="rounded"
                variant={locked ? "locked" : "primary"}
                className="h-[70px] w-[70px] border-b-4"
              >
                <Icon
                  className={cn(
                    "h-10 w-10",
                    locked
                    ? "stroke-neutral-400 stroke-[2]"
                    : "text-primary-foreground stroke-[2]",
                    isCompleted && "stroke-[2]"
                  )}
                />
              </Button>
            </CircularProgressbarWithChildren>
            </div>
          </div>
        ) : (
          <Button
            size="rounded"
            variant={locked ? "locked" : "primary"}
            className="h-[70px] w-[70px] border-b-4"
          >
            <Icon
              className={cn(
                "h-10 w-10",
                locked
                ? "stroke-neutral-400 stroke-[2]"
                : "text-primary-foreground stroke-[2]",
                isCompleted && "stroke-[2]"
              )}
            />
          </Button>
        )}
      </div>
    </Link>
  );
};
