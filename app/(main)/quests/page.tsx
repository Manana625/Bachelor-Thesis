import Image from "next/image";
import { redirect } from "next/navigation";

import { FeedWrapper } from "@/components/feed-wrapper";
import { UserProgress } from "@/components/user-progress";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { getUserProgress, getUserSubscription, getUserBadges} from "@/db/queries";
import { Progress } from "@/components/ui/progress";
import { Promo } from "@/components/promo";
import { quests } from "@/constants";

import { ScrollToAnchor } from "@/components/scroll-to-anchor";
import { BadgeGrid } from "@/components/badge-grid";
import { BadgeModal } from "@/components/modals/badge-modal";

const QuestsPage = async () => {
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();
  const userBadgesData = getUserBadges();

  const [
    userProgress,
    userSubscription,
    userBadges
  ] = await Promise.all([
    userProgressData,
    userSubscriptionData,
    userBadgesData
  ]);

  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }

  const isPro = !!userSubscription?.isActive;

  return (
    <div className="flex flex-row-reverse gap-[48px] px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={isPro}
        />
        {!isPro && (
          <Promo />
        )}
      </StickyWrapper>
      <FeedWrapper>
        <ScrollToAnchor />
        <div className="w-full flex flex-col items-center mt-4">
          <Image
            src="/points.svg"
            alt="Points icon"
            height={90}
            width={90}
          />
          <h2 className="text-center font-bold text-neutral-800 text-2xl my-3">
            Points
          </h2>
          <p className="text-muted-foreground text-center text-lg mb-6">
            Complete lesson challenges to earn more points.
          </p>
          <p className="text-neutral-700 font-semibold text-center text-lg">
            Current Points: <span className="text-orange-500">{userProgress.points}</span>
          </p>
        </div>

        <div className="w-full p-1 border-t-2 my-8" />

        <div className="w-full flex flex-col items-center">
          <Image src="/streak.svg" alt="Streak" height={70} width={70} />
          <h2 className="text-center font-bold text-neutral-800 text-2xl my-6">
            Streak
          </h2>
          <p className="text-muted-foreground text-center text-lg mb-6">
            This is the number of consecutive days you complete lessons.
          </p>
          <p className="text-neutral-700 font-semibold text-center text-lg mb-1">
            Current Streak: <span className="text-orange-500">{userProgress.currentStreak}</span>
          </p>
          <p className="text-neutral-700 font-semibold text-center text-lg">
            Longest Streak: <span className="text-orange-500">{userProgress.longestStreak}</span>
          </p>
        </div>

        <div className="w-full p-1 border-t-2 my-8" />

        <div id="quests-section" className="w-full flex flex-col items-center">
          <Image
            src="/quests.svg"
            alt="Quests"
            height={90}
            width={90}
          />
          <h1 className="text-center font-bold text-neutral-800 text-2xl my-6">
            Milestones
          </h1>
          <p className="text-muted-foreground text-center text-lg mb-6">
            Milestones track your current learning status — stay consistent to keep them active.
          </p>
          <ul className="w-full">
            {quests.map((quest, index) => {
              const progressSource =
                quest.type === "xp"
                  ? userProgress.points
                  : userProgress.currentStreak;
              const iconSrc = quest.type === "xp" ? "/points.svg" : "/streak.svg";

              const progress = (progressSource / quest.value) * 100;
              const isFirstItem = index === 0;
              return (
                <div
                  className={`flex items-center w-full p-4 gap-x-4 ${!isFirstItem ? 'border-t-2' : ''}`}
                  key={quest.title}
                >
                  <Image
                    src={iconSrc}
                    alt={quest.type === "xp" ? "Points" : "Streak"}
                    width={60}
                    height={60}
                  />
                  <div className="flex flex-col gap-y-2 w-full">
                    <p className="text-neutral-700 text-xl font-bold">
                      {quest.title}
                    </p>
                    <Progress value={progress} className="h-3" />
                  </div>
                </div>
              )
            })}
          </ul>
        </div>

        <div className="w-full p-1 border-t-2 my-8" />

        <div className="w-full flex flex-col items-center">
          <Image src="/map.svg" alt="Badges" height={120} width={120} />
          <h2 className="text-center font-bold text-neutral-800 text-2xl my-6">
            Badges
          </h2>
          <p className="text-muted-foreground text-center text-lg mb-2">
            Earn badges as you progress and click them to find out more about Georgian culture.
          </p>
          <BadgeGrid badges={userBadges} />
        </div>
        <BadgeModal />
      </FeedWrapper>
    </div>
  );
};

export default QuestsPage;
