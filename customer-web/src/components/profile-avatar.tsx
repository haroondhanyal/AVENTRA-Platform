import { Compass, Flower2, Gem, Heart, Leaf, Moon, Mountain, ShieldCheck, Sparkles, Star, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const avatarChoices: { id: string; label: string; icon?: LucideIcon }[] = [
  { id: "initials", label: "Initials" },
  { id: "sparkles", label: "Sparkles", icon: Sparkles },
  { id: "sun", label: "Sun", icon: Sun },
  { id: "leaf", label: "Leaf", icon: Leaf },
  { id: "star", label: "Star", icon: Star },
  { id: "moon", label: "Moon", icon: Moon },
  { id: "shield", label: "Shield", icon: ShieldCheck },
  { id: "heart", label: "Heart", icon: Heart },
  { id: "compass", label: "Compass", icon: Compass },
  { id: "gem", label: "Gem", icon: Gem },
  { id: "flower", label: "Flower", icon: Flower2 },
  { id: "mountain", label: "Mountain", icon: Mountain },
];

export function ProfileAvatar({ style = "initials", initials = "A", size = "normal" }: { style?: string; initials?: string; size?: "normal" | "small" | "large" }) {
  const choice = avatarChoices.find((item) => item.id === style) ?? avatarChoices[0];
  const Icon = choice.icon;
  return <span className={`profile-avatar profile-avatar-${size}`} aria-label={`${choice.label} profile icon`} role="img">{Icon ? <Icon size={size === "large" ? 28 : size === "small" ? 15 : 19} strokeWidth={1.8} /> : initials}</span>;
}
