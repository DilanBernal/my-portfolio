import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";

export type AVAILABLE_ICONS = "linkedin" | "github" | "email";

type IconOptions = {
  color?: string;
  className?: string;
  width?: number;
};

const iconMap: Record<AVAILABLE_ICONS, (options: IconOptions) => ReactNode> = {
  github: (options) => <BsGithub {...options} />,
  linkedin: (options) => <BsLinkedin {...options} />,
  email: (options) => <Mail {...options} />,
};

type Props = IconOptions & {
  icon: AVAILABLE_ICONS;
};

const DynamicIcon = ({ icon, ...options }: Props) => iconMap[icon](options);

export default DynamicIcon;
