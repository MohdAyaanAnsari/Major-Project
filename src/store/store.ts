import { create } from "zustand";
export type view =
  | "home"
  | "profile"
  | "settings"
  | "history"
  | "DailySaving"
  | "WeaklySaving"
  | "MonthlySaving"
  | "InstantSaving"
  | "SpinWheel"
  | "KYCVerify"  // ✅ add this
  | "Reward"  // ✅ add this
  | "transaction"
  | "setting"
  | "userProfile"
  | "notification"
  | "contactUs"
  | "my-points"
  | "RefferalPage"
  | "saving"
  | null;


export type modelType =
  | "Promo Code"
  | "Logout"
  | "Add a Nominee"
  | "ReferEarn"
  | "Spins"
  | "Change App Language"
  | "Notification Settings"
  | null;

type Store = {
  open: view;
  setOpen: (open: view) => void;
};

type Editmenu = {
  menu: boolean;
  showEditMenu: (menu: boolean) => void;
};
type Price = {
  price: number;
  setPrice: (price: number) => void;
};

type SidebarStore = {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
};
type FooterStore = {
  footerOpen: boolean;
  setFooterOpen: (open: boolean) => void;
};

type model = {
  openSetting: modelType;
  setSetting: (open: modelType) => void;
};

// navigation store

export const Navigation = create<Store>()((set) => ({
  open: "home",
  setOpen: (open) => set({ open }),
}));

// Edit menu store

export const showeditMEnu = create<Editmenu>()((set) => ({
  menu: false,
  showEditMenu: (menu) => set({ menu }),
}));

export const Price = create<Price>()((set) => ({
  price: 0,
  setPrice: (price) => set({ price }),
}));

// Sidebar store for desktop navigation
export const Sidebar = create<SidebarStore>()((set, get) => ({
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
}));

export const Footer = create<FooterStore>()((set) => ({
  footerOpen: true,
  setFooterOpen: (open) => set({ footerOpen: open }),
}));

export const PromoModel = create<model>()((set) => ({
  openSetting: null,
  setSetting: (openSetting) => set({ openSetting }),
}));
