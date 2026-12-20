import { create } from "zustand";

export type Badge = {
  id: number;
  title: string;
  imageSrc: string;
  unlockCondition: string;
  description?: string | null;
  earned: boolean;
};

type BadgeModalState = {
  isOpen: boolean;
  badge: Badge | null;
  open: (badge: Badge) => void;
  close: () => void;
};

export const useBadgeModal = create<BadgeModalState>((set) => ({
  isOpen: false,
  badge: null,
  open: (badge) => set({ isOpen: true, badge }),
  close: () => set({ isOpen: false, badge: null }),
}));
