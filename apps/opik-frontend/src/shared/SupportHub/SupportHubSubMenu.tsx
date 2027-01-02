import { GraduationCap, LifeBuoy, MessageCircleQuestion } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import TooltipWrapper from "@/shared/TooltipWrapper/TooltipWrapper";
import { useLayoutDialog } from "@/hooks/useLayoutDialog";

interface SupportHubSubMenuProps {
  variant?: "submenu" | "dropdown";
  expanded?: boolean;
}

const SupportHubSubMenu: React.FC<SupportHubSubMenuProps> = ({
  variant = "submenu",
  expanded = true,
}) => {
  const { open: openQuickstart } = useLayoutDialog("quickstart");
  const { open: openFeedback } = useLayoutDialog("feedback");

  const menuItems = (
    <>
      <DropdownMenuItem onClick={openQuickstart} className="cursor-pointer">
        <GraduationCap className="mr-2 size-4" />
        <span>Quickstart guide</span>
      </DropdownMenuItem>
      <DropdownMenuItem onClick={openFeedback} className="cursor-pointer">
        <MessageCircleQuestion className="mr-2 size-4" />
        <span>Provide feedback</span>
      </DropdownMenuItem>
    </>
  );

  if (variant === "submenu") {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger className="cursor-pointer">
          <LifeBuoy className="mr-2 size-4" />
          <span>Support hub</span>
        </DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent className="w-56">
            {menuItems}
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>
    );
  }

  const trigger = expanded ? (
    <button className="comet-body-s flex h-8 w-full items-center gap-2 rounded-md px-2.5 text-muted-slate hover:bg-primary-foreground">
      <LifeBuoy className="size-4 shrink-0" />
      <span className="grow truncate text-left">Support hub</span>
    </button>
  ) : (
    <button className="comet-body-s flex size-8 items-center justify-center rounded-md text-muted-slate hover:bg-primary-foreground">
      <LifeBuoy className="size-4 shrink-0" />
    </button>
  );

  return (
    <li className="flex">
      <DropdownMenu>
        {expanded ? (
          <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
        ) : (
          <TooltipWrapper content="Support hub" side="right">
            <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
          </TooltipWrapper>
        )}
        <DropdownMenuContent side="right" align="end" className="w-56">
          {menuItems}
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  );
};

export default SupportHubSubMenu;
