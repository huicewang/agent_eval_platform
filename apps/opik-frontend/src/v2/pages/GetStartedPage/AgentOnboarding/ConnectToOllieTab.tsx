import React from "react";
import { useAgentOnboarding } from "./AgentOnboardingContext";
import { useActiveWorkspaceName } from "@/store/AppStore";
import useUserApiKey from "@/api/auth/useUserApiKey";
import { buildDocsUrl } from "@/v2/lib/utils";
import { BASE_API_URL } from "@/api/api";
import TimelineStep from "@/shared/TimelineStep/TimelineStep";
import CodeSnippet from "@/shared/CodeSnippet/CodeSnippet";

const INSTALL_COMMAND = "pip install opik";

interface ConnectToOllieTabProps {
  connected: boolean;
}

const ConnectToOllieTab: React.FC<ConnectToOllieTabProps> = ({ connected }) => {
  const { agentName } = useAgentOnboarding();
  const apiKey = useUserApiKey();
  const workspaceName = useActiveWorkspaceName();

  const buildConnectCommand = () => {
    if (apiKey) {
      return `opik connect --project "${agentName}" --workspace "${workspaceName}" --api-key "${apiKey}"`;
    }
    const url = new URL(BASE_API_URL, window.location.origin).toString();
    return `OPIK_URL_OVERRIDE="${url}" opik connect --project "${agentName}"`;
  };

  const connectCommandText = buildConnectCommand();

  return (
    <div className="flex flex-col gap-4 px-1">
      <p className="comet-body-s text-muted-slate">
        但问智测&apos;s AI coding assistant works inside your repo. When you
        connect your repo, the assistant can inspect your code, help add
        但问智测 tracing, and guide you through setup.
      </p>
      <div className="flex flex-col">
        <TimelineStep number={1}>
          <div className="flex flex-col gap-2.5">
            <h4 className="comet-body-s-accented">Install 但问智测</h4>
            <CodeSnippet title="Terminal" code={INSTALL_COMMAND} />
          </div>
        </TimelineStep>

        <TimelineStep number={2}>
          <div className="flex flex-col gap-2.5">
            <h4 className="comet-body-s-accented">
              Connect your repo to 但问智测
            </h4>
            <CodeSnippet title="Terminal" code={connectCommandText} />
          </div>
        </TimelineStep>

        <TimelineStep isLast completed={connected}>
          <div className="flex flex-col gap-1">
            <h4 className="comet-body-s-accented text-primary">
              {connected
                ? "Repo connected"
                : "Waiting for your repo to connect\u2026"}
            </h4>
            <p className="comet-body-xs text-muted-slate">
              {connected ? (
                "The assistant can now inspect your code and help you set up tracing in 但问智测."
              ) : (
                <>
                  Run the command above in your repo. Once connected, the
                  assistant can inspect your code and help finish setup.{" "}
                  <a
                    href={buildDocsUrl(
                      "/agents/local-runner",
                      "#troubleshooting",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-foreground"
                  >
                    Connect troubleshooting
                  </a>
                </>
              )}
            </p>
          </div>
        </TimelineStep>
      </div>
    </div>
  );
};

export default ConnectToOllieTab;
