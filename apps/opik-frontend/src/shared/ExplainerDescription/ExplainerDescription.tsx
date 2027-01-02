import React from "react";

import { cn } from "@/lib/utils";
import { Explainer } from "@/types/shared";

type ExplainerDescriptionProps = {
  size?: "sm" | "md";
  className?: string;
  isMinimalLink?: boolean;
  iconSize?: string;
} & Omit<Explainer, "id">;

const ExplainerDescription: React.FC<ExplainerDescriptionProps> = ({
  title,
  description,
  isMinimalLink = false,
  className,
}) => {
  return (
    <div className={cn(className)}>
      {title && (
        <h5 className="comet-body-s-accented mb-2 truncate text-foreground">
          {title}
        </h5>
      )}
      <span
        className={cn(
          "comet-body-s whitespace-pre-wrap break-words text-muted-slate",
          isMinimalLink && "text-light-slate",
        )}
      >
        {description}
      </span>
    </div>
  );
};

export default ExplainerDescription;
