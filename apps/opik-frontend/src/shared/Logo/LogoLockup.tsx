import React from "react";
import { cn } from "@/lib/utils";
import imageLogoUrl from "/images/logo-danwen.png";

type LogoLockupProps = {
  className?: string;
  logoClassName?: string;
  textClassName?: string;
};

const LogoLockup: React.FunctionComponent<LogoLockupProps> = ({
  className,
  logoClassName,
  textClassName,
}) => {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <img
        className={cn("size-6 rounded-md object-cover", logoClassName)}
        src={imageLogoUrl}
        alt="但问智测 logo"
      />
      <span className={cn("comet-title-xs", textClassName)}>但问智测</span>
    </span>
  );
};

export default LogoLockup;
