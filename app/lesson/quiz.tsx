"use client";

import { toast } from "sonner";
import Image from "next/image";
import Confetti from "react-confetti";
import { useRouter } from "next/navigation";
import { useState, useTransition, useEffect, useRef } from "react";
import { useAudio, useWindowSize, useMount } from "react-use";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

import { reduceHearts } from "@/actions/user-progress";
import { useHeartsModal } from "@/store/use-hearts-modal";
import { challengeOptions, challenges, userSubscription } from "@/db/schema";
import { usePracticeModal } from "@/store/use-practice-modal";
import { upsertChallengeProgress } from "@/actions/challenge-progress";

import { Header } from "./header";
import { Footer } from "./footer";
import { Challenge } from "./challenge";
import { ResultCard } from "./result-card";
import { QuestionBubble } from "./question-bubble";

import GeorgianTrace, { GeorgianTraceRef } from "@/components/georgian-trace";
import { MAX_HEARTS } from "@/constants";

type Props = {
  initialPercentage: number;
  initialHearts: number;
  initialLessonId: number;
  initialLessonChallenges: (typeof challenges.$inferSelect & {
    completed: boolean;
    challengeOptions: typeof challengeOptions.$inferSelect[];
  })[];
  userSubscription: typeof userSubscription.$inferSelect & {
    isActive: boolean;
  } | null;
};

export const Quiz = ({
  initialPercentage,
  initialHearts,
  initialLessonId,
  initialLessonChallenges,
  userSubscription,
}: Props) => {
  const { open: openHeartsModal, isOpen: isHeartsModalOpen } = useHeartsModal();
  const { open: openPracticeModal, isOpen: isPracticeModalOpen } = usePracticeModal();

  useMount(() => {
    if (initialPercentage === 100) {
      openPracticeModal();
    }
  });

  const { width, height } = useWindowSize();

  const router = useRouter();

  const [finishAudio] = useAudio({ src: "/finish.mp3", autoPlay: true });
  const [
    correctAudio,
    _c,
    correctControls,
  ] = useAudio({ src: "/correct.wav" });
  const [
    incorrectAudio,
    _i,
    incorrectControls,
  ] = useAudio({ src: "/incorrect.wav" });
  const [pending, startTransition] = useTransition();

  const [lessonId] = useState(initialLessonId);
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(() => {
    return initialPercentage === 100 ? 0 : initialPercentage;
  });
  const [challenges] = useState(initialLessonChallenges);
  const [activeIndex, setActiveIndex] = useState(() => {
    const uncompletedIndex = challenges.findIndex((challenge) => !challenge.completed);
    return uncompletedIndex === -1 ? 0 : uncompletedIndex;
  });

  const [selectedOption, setSelectedOption] = useState<number>();
  const [status, setStatus] = useState<"correct" | "wrong" | "none">("none");

  const challenge = challenges[activeIndex];
  const options = challenge?.challengeOptions ?? [];

  // The useAudio hook from `react-use` manages its internal state and ensures
  // challengeAudioControls is referentially stable across renders unless src changes
  const [challengeAudio, _ca, challengeAudioControls] = useAudio({
    src: (challenge?.audioSrc || null) as string,
  });

  const georgianTraceRef = useRef<GeorgianTraceRef>(null);

  useEffect(() => {
    if (!challenge?.audioSrc || isPracticeModalOpen || isHeartsModalOpen) return;

    const delay = setTimeout(() => {
      challengeAudioControls.seek(0);
      challengeAudioControls.play();
    }, 800); // in milliseconds

    return () => {
      clearTimeout(delay);
      challengeAudioControls.pause();
      challengeAudioControls.seek(0);
    };
    // Explicitly disabling lint for `challengeAudioControls` here to avoid warning.
    // `challengeAudioControls` is stable as long as `challenge?.audioSrc` doesn't change.
    // Since `challenge?.id` (which implies `challenge?.audioSrc` change) is a dependency,
    // the effect correctly re-runs when the audio source changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge?.id, isPracticeModalOpen, isHeartsModalOpen]);

  const handleAudioReplay = () => {
    challengeAudioControls.pause();
    challengeAudioControls.seek(0);
    challengeAudioControls.play();
  };

  const onNext = () => {
    if (challenge.type === "DRAW" || challenge.type === "TRACE")
      georgianTraceRef.current?.clearCanvas();
    setActiveIndex((current) => current + 1);
  };

  const onSelect = (id: number) => {
    if (challenge.type === "DRAW" || challenge.type === "TRACE") return;
    if (status !== "none") return;
    setSelectedOption(id);
  };

  useEffect(() => {
    if (isPracticeModalOpen || isHeartsModalOpen) {
      challengeAudioControls.pause();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPracticeModalOpen, isHeartsModalOpen]);

  const handleCorrectAnswer = () => {
    startTransition(() => {
      upsertChallengeProgress(challenge.id)
        .then((response) => {
          if (response?.error === "hearts") {
            openHeartsModal();
            return;
          }

          if (response?.earnedNewBadge) {
            toast.success("You earned a new badge!", {
              position: 'bottom-center',
            });
          }

          if (response?.streakUpdateStatus === "extended") {
            toast.success("Streak Extended!", {
              position: 'bottom-center'
            });
          } else if (response?.streakUpdateStatus === "started") {
            toast("New Streak Started!", {
              position: 'bottom-center'
            });
          }


          correctControls.play();
          setStatus("correct");
          setPercentage((prev) => prev + 100 / challenges.length);

          // This is a practice
          if (initialPercentage === 100) {
            setHearts((prev) => Math.min(prev + 1, MAX_HEARTS));
          }
        })
        .catch(() => toast.error("Something went wrong. Please try again."))
    });
  };

  const handleIncorrectAnswer = () => {
    startTransition(() => {
      reduceHearts(challenge.id)
        .then((response) => {
          if (response?.error === "hearts") {
            openHeartsModal();
            return;
          }

          incorrectControls.play();
          setStatus("wrong");

          if (!response?.error) {
            setHearts((prev) => Math.max(prev - 1, 0));
          }
        })
        .catch(() => toast.error("Something went wrong. Please try again."));
    });
  };

  const handleDrawTraceResult = (correct: boolean) => {
    if (correct) {
      handleCorrectAnswer();
    } else {
      handleIncorrectAnswer();
    }
  };

  const onContinue = () => {

    if (challenge.type === "ASSIST" || challenge.type === "SELECT") {

      if (!selectedOption) return;

      if (status === "wrong") {
        setStatus("none");
        setSelectedOption(undefined);
        return;
      }

      if (status === "correct") {
        onNext();
        setStatus("none");
        setSelectedOption(undefined);
        return;
      }

      const correctOption = options.find((option) => option.correct);

      if (!correctOption) {
        return;
      }

      if (correctOption.id === selectedOption) {
        handleCorrectAnswer();
      } else {
        handleIncorrectAnswer();
      }
      return;
    }
    // Logic for DRAW and TRACE challenges
    if (status !== "none") {
      if (status === "wrong") {
        georgianTraceRef.current?.clearCanvas();
        setStatus("none"); // Reset status to allow re-checking after user clears internally
        return;
      }
      if (status === "correct") {
        onNext(); // Move to next challenge
        setStatus("none");
        return;
      }
    }
    const isChecking = georgianTraceRef.current?.isChecking;
    if (!isChecking) {
      georgianTraceRef.current?.triggerCheck();
    }

  };

  if (!challenge) {
    return (
      <>
        {finishAudio}
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          tweenDuration={10000}
        />
        <div className="flex flex-col gap-y-4 lg:gap-y-8 max-w-lg mx-auto text-center items-center justify-center h-full">
          <Image
            src="/finish.svg"
            alt="Finish"
            className="hidden lg:block"
            height={120}
            width={120}
          />
          <Image
            src="/finish.svg"
            alt="Finish"
            className="block lg:hidden"
            height={50}
            width={50}
          />
          <h1 className="text-xl lg:text-3xl font-bold text-neutral-700">
            Great job! <br /> You&apos;ve completed the lesson.
          </h1>
          <div className="flex items-center gap-x-3 w-full">
            <ResultCard
              variant="points"
              value={challenges.length * 10}
            />
            <ResultCard
              variant="hearts"
              value={hearts}
            />
          </div>
        </div>
        <Footer
          lessonId={lessonId}
          status="completed"
          onCheck={() => router.push("/learn")}
        />
      </>
    );
  }

  const title = challenge.type === "ASSIST"
    ? "Select the corresponding answer"
    : challenge.question;

  return (
    <>
      {incorrectAudio}
      {correctAudio}
      {challengeAudio}
      <Header
        hearts={hearts}
        percentage={percentage}
        hasActiveSubscription={!!userSubscription?.isActive}
      />
      <div className="flex-1">
        <div className="h-full flex items-center justify-center">
          <div className="lg:min-h-[350px] lg:w-[600px] w-full px-6 lg:px-0 flex flex-col gap-y-8">
            <h1 className="text-lg lg:text-2xl font-bold text-neutral-700 text-justify lg:text-start mt-2">

              <span className="flex flex-wrap items-center justify-center lg:justify-start">
                <span className="whitespace-pre-line">{title}</span>
                {challenge.audioSrc && (
                  <Button
                    onClick={handleAudioReplay}
                    variant="ghost"
                    className="ml-2 p-1 text-blue-400 hover:bg-blue-200 hover:text-blue-500 transition duration-300"
                    aria-label="Replay audio"
                  >
                    <Volume2 className="h-6 w-6 lg:h-8 lg:w-8" />
                  </Button>
                )}
              </span>
            </h1>

            <div className="mb-2">
              {challenge.type === "ASSIST" && (
                <QuestionBubble question={challenge.question} />
              )}
              {(challenge.type === "SELECT" || challenge.type === "ASSIST") && (
                <Challenge
                  options={options}
                  onSelect={onSelect}
                  status={status}
                  selectedOption={selectedOption}
                  disabled={pending}
                  type={challenge.type}
                />
              )}
              {(challenge.type === "DRAW" || challenge.type === "TRACE") && (() => {
                const correctOption = options.find((option) => option.text);
                if (!correctOption) return;
                return (
                  <GeorgianTrace
                    ref={georgianTraceRef}
                    letter={correctOption.text}
                    showBackground={challenge.type === "TRACE"}
                    onResult={handleDrawTraceResult}
                  />
                );
              })()}

            </div>
          </div>
        </div>
      </div>
      <Footer
        disabled={
          pending ||
          ((challenge.type === "SELECT" || challenge.type === "ASSIST") && !selectedOption)
        }
        status={status}
        onCheck={onContinue}
      />
    </>
  );
};
