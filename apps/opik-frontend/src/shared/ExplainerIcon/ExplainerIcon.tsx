import React from "react";
import { CircleHelp, Info } from "lucide-react";

import { cn } from "@/lib/utils";
import { Explainer } from "@/types/shared";
import TooltipWrapper from "@/shared/TooltipWrapper/TooltipWrapper";

type ExplainerIconProps = {
  className?: string;
} & Omit<Explainer, "id">;

const ExplainerIcon: React.FC<ExplainerIconProps> = ({
  type = "info",
  description,
  className,
}) => {
  const Icon = type === "info" ? Info : CircleHelp;
  return (
    <TooltipWrapper stopClickPropagation content={description}>
      <Icon
        className={cn("size-3.5 shrink-0 text-light-slate", className)}
        onClick={(e) => e.stopPropagation()}
      />
    </TooltipWrapper>
  );
};

export default ExplainerIcon;
