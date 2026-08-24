import { AVAILABLE_ICONS } from "@/components/util/dynamic-icon";

export type SocialItem = {
  name: string;
  info: SocialItemInfo;
};

export type SocialItemInfo = {
  icon: AVAILABLE_ICONS;
  link: string;
  color: string;
};
