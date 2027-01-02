import React from "react";
import { cn } from "@/lib/utils";
import imageLogoUrl from "/images/logo-danwen.png";

type LogoProps = {
  expanded: boolean;
};

const Logo: React.FunctionComponent<LogoProps> = ({ expanded }) => {
  return (
    <span className="flex items-center gap-1.5">
      <img
        className="size-[18px] rounded-[4px] object-cover"
        src={imageLogoUrl}
        alt="但问智测 logo"
      />
      {expanded && (
        <span className={cn("comet-body-s-accented truncate")}>但问智测</span>
      )}
    </span>
  );
};

export default Logo;
