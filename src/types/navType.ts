import type { ComponentType } from "react";

export type NavItem = {
  title: string;
  href: string;
  icon?: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  image?: string;
};
