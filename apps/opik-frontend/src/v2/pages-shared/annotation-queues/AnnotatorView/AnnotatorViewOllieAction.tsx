import React from "react";
import { ArrowRight, ArrowUpRight, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/ui/button";
import OutOfCreditsButton from "@/v2/pages-shared/ollie/OutOfCreditsButton";
import { useOpenQuickStartDialog } from "@/v2/pages-shared/onboarding/QuickstartDialog/QuickstartDialog";

export const OllieDraftingButton: React.FC = () => (
  <Button type="button" variant="outline" size="2xs" disabled>
    <Loader2 className="mr-1 size-3 animate-spin" />
    Ollie is drafting…
  </Button>
);

export const OllieOutOfCreditsButton: React.FC = () => (
  <OutOfCreditsButton
    label="Out of AI credits"
    description="You need more credits to customize this view with the AI assistant. AI credits are shared across AI features in 但问智测. A workspace admin can add more."
  />
);

export const LogTracesButton: React.FC = () => {
  const { open } = useOpenQuickStartDialog();
  return (
    <Button type="button" variant="outline" size="2xs" onClick={open}>
      Log traces
      <ArrowUpRight className="ml-1 size-3" />
    </Button>
  );
};

type OllieStartButtonProps = {
  label: string;
  onClick: () => void;
};

export const OllieStartButton: React.FC<OllieStartButtonProps> = ({
  label,
  onClick,
}) => (
  <Button type="button" variant="outline" size="2xs" onClick={onClick}>
    <Sparkles className="mr-1 size-3 text-[var(--color-ollie)]" />
    {label}
    <ArrowRight className="ml-1 size-3" />
  </Button>
);
