import React from "react";
import { cn } from "@/lib/utils";
import imageLogoUrl from "/images/logo-danwen.png";
import { PRODUCT_NAME } from "@/constants/brand";

type LogoProps = {
  expanded: boolean;
};

// No inverted logo asset yet: light and dark themes use the same logo.
const Logo: React.FunctionComponent<LogoProps> = ({ expanded }) => (
  <img
    className={cn(
      "object-cover object-left",
      expanded ? "h-[18px]" : "h-[18px] w-[18px]",
    )}
    src={imageLogoUrl}
    alt={`${PRODUCT_NAME} logo`}
  />
);

export default Logo;
