"use client";

import Image from "next/image";
import { useBadgeModal } from "@/store/use-badge-modal";
import type { Badge } from "@/store/use-badge-modal";

type BadgeGridProps = {
  badges: Badge[];
};

export const BadgeGrid = ({ badges }: BadgeGridProps) => {
  const { open } = useBadgeModal();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full max-w-4xl mt-4">
      {badges.map((badge) => (
        <div
          key={badge.id}
          onClick={() => open(badge)}
          className="flex flex-col items-center text-center p-2 cursor-pointer"
        >
          <Image
            src={badge.imageSrc}
            alt="badge"
            width={100}
            height={100}
            draggable={false}
            className={`mb-2 ${badge.earned ? "" : "opacity-20 brightness-0"}`}
          />
        </div>
      ))}
    </div>
  );
};
