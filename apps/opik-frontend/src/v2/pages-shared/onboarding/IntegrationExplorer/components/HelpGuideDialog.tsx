import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogAutoScrollBody,
} from "@/ui/dialog";
import { Separator } from "@/ui/separator";
import usePluginsStore from "@/store/PluginsStore";
import HelpLinks from "./HelpLinks";

type HelpGuideDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const HelpGuideDialog: React.FunctionComponent<HelpGuideDialogProps> = ({
  open,
  setOpen,
}) => {
  const InviteUsersForm = usePluginsStore((state) => state.InviteUsersForm);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[790px] gap-2">
        <DialogHeader>
          <DialogTitle>Help guide</DialogTitle>
        </DialogHeader>

        <DialogAutoScrollBody>
          <div className="comet-body-s mb-3 pb-2 text-muted-slate">
            Need help getting started? Find useful resources here.
          </div>

          {InviteUsersForm ? <InviteUsersForm /> : null}

          <Separator className="my-6" />

          <HelpLinks
            onCloseParentDialog={() => setOpen(false)}
            title="Not ready to integrate yet?"
            description="Explore 但问智测 by testing things out in the playground or browsing our Demo project. No setup required."
          >
            <HelpLinks.Playground />
            <HelpLinks.DemoProject />
          </HelpLinks>
        </DialogAutoScrollBody>
      </DialogContent>
    </Dialog>
  );
};

export default HelpGuideDialog;
