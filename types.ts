import { LucideIcon } from "lucide-react";

export interface SlideProps {
  isActive: boolean;
}

export interface NavItem {
  icon: LucideIcon;
  label?: string;
  action?: () => void;
}
