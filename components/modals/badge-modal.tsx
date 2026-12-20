"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { useBadgeModal } from "@/store/use-badge-modal";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const BadgeModal = () => {
    const [isClient, setIsClient] = useState(false);
    const { isOpen, close, badge } = useBadgeModal();

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient || !badge) return null;

    return (
        <Dialog open={isOpen} onOpenChange={close}>
            <DialogContent className="max-w-md w-[95vw] max-h-[90vh] overflow-y-auto"> 
                <DialogHeader>
                    <div className="flex justify-center">
                        <Image
                            src={badge.imageSrc}
                            alt={badge.title}
                            width={100}
                            height={100}
                            className={badge.earned ? "" : "opacity-20 brightness-0"}
                        />
                    </div>
                    {badge.earned && (
                        <DialogTitle className="text-center text-2xl font-bold">
                            {badge.title}
                        </DialogTitle>
                    )}
                    <DialogDescription asChild>
                        <div className="text-center text-base mt-2 space-y-2">
                            {badge.earned ? (
                                <>
                                    <div>
                                        <p className="font-semibold">Unlocked by fulfilling:</p>
                                        <p>{badge.unlockCondition}</p>
                                    </div>
                                    {badge.description && (
                                        <div>
                                            <p className="font-semibold">Description:</p>
                                            <p className="text-justify">{badge.description}</p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div>
                                    <p className="font-semibold">Unlock condition:</p>
                                    <p>{badge.unlockCondition}</p>
                                </div>
                            )}
                        </div>
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-4">
                    <Button className="w-full" onClick={close}>
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
