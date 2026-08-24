import { Mail } from "lucide-react";
import Image from "next/image";
import { BsGithub, BsLinkedin } from "react-icons/bs";
export type AVAILABLE_ICONS = "linkedin" | "github" | "email" | string;

type props = {
  icon: AVAILABLE_ICONS;
  color?: string;
  className?: string;
  width?: number;
};

const DynamicIcon = (props: props) => {
  return (
    <>
      <>
        {props.icon === "github" && (
          <BsGithub
            width={props.width}
            color={props.color}
            className={props.className}
          />
        )}
        {props.icon === "linkedin" && (
          <BsLinkedin
            width={props.width}
            color={props.color}
            className={props.className}
          />
        )}
        {props.icon === "email" && (
          <Mail
            width={props.width}
            color={props.color}
            className={props.className}
          />
        )}
      </>
    </>
  );
};

export default DynamicIcon;
