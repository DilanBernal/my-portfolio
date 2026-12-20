import type { AVAILABLE_ICONS } from "@/components/util/dynamic-icon";

export type SocialName = "linkedin" | "github" | "mail";

export type SocialItem = {
  name: SocialName;
  info: SocialItemInfo;
};

export type SocialItemInfo = {
  icon: AVAILABLE_ICONS;
  link: string;
  color: string;
};
