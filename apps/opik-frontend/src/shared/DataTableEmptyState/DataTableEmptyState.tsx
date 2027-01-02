import React from "react";
import { type LucideIcon } from "lucide-react";
import { Button } from "@/ui/button";

type DataTableEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  onQuickstartClick: () => void;
};

const DataTableEmptyState: React.FC<DataTableEmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  onQuickstartClick,
}) => {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Icon className="size-8 text-lime-500" />
        <h2 className="comet-title-m">{title}</h2>
        <p className="comet-body-s max-w-[420px] text-center text-muted-slate">
          {description}
        </p>
        <div className="flex gap-2 pt-2">
          <Button onClick={onQuickstartClick}>Quickstart guide</Button>
        </div>
      </div>
    </div>
  );
};

export default DataTableEmptyState;
