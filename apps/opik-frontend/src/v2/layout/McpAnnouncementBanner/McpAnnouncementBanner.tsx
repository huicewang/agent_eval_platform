import React, { useCallback, useLayoutEffect } from "react";
import { Plug } from "lucide-react";

import useAppStore from "@/store/AppStore";
import { useIsPhone } from "@/hooks/useIsPhone";
import { OpikEvent, trackEvent } from "@/lib/analytics/tracking";
import Banner from "@/v2/layout/Banner/Banner";
import {
  MCP_BANNER_CAMPAIGN_ID,
  MCP_BANNER_COPY,
  MCP_BANNER_COPY_SHORT,
  MCP_BANNER_COPY_VARIANT,
  MCP_BANNER_HEIGHT,
  MCP_BANNER_SHOWN_SESSION_KEY,
  McpBannerCopyVariant,
} from "./constants";
import { useMcpAnnouncementBanner } from "./useMcpAnnouncementBanner";

interface McpAnnouncementBannerProps {
  onChangeHeight: (height: number) => void;
  retentionBannerVisible: boolean;
  hidden?: boolean;
}

// One impression per browser session; a reload must not add another.
const claimSessionImpression = (): boolean => {
  try {
    if (window.sessionStorage.getItem(MCP_BANNER_SHOWN_SESSION_KEY)) {
      return false;
    }
    window.sessionStorage.setItem(MCP_BANNER_SHOWN_SESSION_KEY, "1");
    return true;
  } catch {
    return true;
  }
};

// Read at call time: the workspace name is reported, never rendered.
const bannerEventProperties = (copyVariant: McpBannerCopyVariant) => ({
  workspace_name: useAppStore.getState().activeWorkspaceName,
  campaign_id: MCP_BANNER_CAMPAIGN_ID,
  copy_variant: copyVariant,
});

const McpAnnouncementBanner: React.FC<McpAnnouncementBannerProps> = ({
  onChangeHeight,
  retentionBannerVisible,
  hidden,
}) => {
  const {
    visible: eligible,
    countable: eligibleCountable,
    dismiss,
  } = useMcpAnnouncementBanner({ retentionBannerVisible });
  const visible = eligible && !hidden;
  const countable = eligibleCountable && !hidden;
  const { isPhone } = useIsPhone();

  const copy = isPhone ? MCP_BANNER_COPY_SHORT : MCP_BANNER_COPY;
  const copyVariant = isPhone
    ? MCP_BANNER_COPY_VARIANT.SHORT
    : MCP_BANNER_COPY_VARIANT.FULL;

  useLayoutEffect(() => {
    if (!countable || !claimSessionImpression()) return;

    trackEvent(OpikEvent.MCP_BANNER_SHOWN, bannerEventProperties(copyVariant));
  }, [countable, copyVariant]);

  const handleDismiss = useCallback(() => {
    trackEvent(
      OpikEvent.MCP_BANNER_DISMISSED,
      bannerEventProperties(copyVariant),
    );
    dismiss();
  }, [dismiss, copyVariant]);

  return (
    <Banner
      visible={visible}
      onChangeHeight={onChangeHeight}
      initialHeight={MCP_BANNER_HEIGHT}
      ariaLabel="但问智测 MCP announcement"
      icon={<Plug className="size-3.5 shrink-0" />}
      onDismiss={handleDismiss}
      dismissLabel="Dismiss announcement"
      className="h-8 bg-[linear-gradient(-1.2deg,var(--mcp-banner-gradient-start)_0%,var(--mcp-banner-gradient-end)_68.5%)] py-0"
    >
      <span className="min-w-0 truncate">{copy}</span>
    </Banner>
  );
};

export default McpAnnouncementBanner;
