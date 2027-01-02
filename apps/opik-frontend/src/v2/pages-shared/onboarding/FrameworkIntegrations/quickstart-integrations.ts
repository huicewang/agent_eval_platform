import pythonLogoUrl from "/images/integrations/python.png";
import langChainLogoUrl from "/images/integrations/langchain.png";
import liteLLMLogoUrl from "/images/integrations/litellm.png";
import openAILogoUrl from "/images/integrations/openai.png";
import openAIWhiteLogoUrl from "/images/integrations/openai-white.png";
import anthropicLogoUrl from "/images/integrations/anthropic.png";
import bedrockLogoUrl from "/images/integrations/bedrock.png";
import bedrockWhiteLogoUrl from "/images/integrations/bedrock-white.png";
import ragasLogoUrl from "/images/integrations/ragas.png";
import langGraphLogoUrl from "/images/integrations/langgraph.png";
import llamaIndexLogoUrl from "/images/integrations/llamaindex.png";
import haystackLogoUrl from "/images/integrations/haystack.png";
import dspyLogoUrl from "/images/integrations/dspy.png";
import geminiLogoUrl from "/images/integrations/gemini.png";
import groqLogoUrl from "/images/integrations/groq.png";

import functionDecoratorsCode from "@/integrations/integration-scripts/FunctionDecorators.py?raw";
import openAiCode from "@/integrations/integration-scripts/OpenAI.py?raw";
import anthropicCode from "@/integrations/integration-scripts/Anthropic.py?raw";
import bedrockCode from "@/integrations/integration-scripts/Bedrock.py?raw";
import geminiCode from "@/integrations/integration-scripts/Gemini.py?raw";
import langChainCode from "@/integrations/integration-scripts/LangChain.py?raw";
import langGraphCode from "@/integrations/integration-scripts/LangGraph.py?raw";
import llamaIndexCode from "@/integrations/integration-scripts/LlamaIndex.py?raw";
import haystackCode from "@/integrations/integration-scripts/Haystack.py?raw";
import liteLLMCode from "@/integrations/integration-scripts/LiteLLM.py?raw";
import ragasCode from "@/integrations/integration-scripts/Ragas.py?raw";
import groqCode from "@/integrations/integration-scripts/Groq.py?raw";
import dspyCode from "@/integrations/integration-scripts/DSPy.py?raw";

export type FrameworkIntegration = {
  label: string;
  logo: string;
  logoWhite?: string;
  code: string;
};

export const QUICKSTART_INTEGRATIONS: FrameworkIntegration[] = [
  {
    label: "Function decorators",
    logo: pythonLogoUrl,
    code: functionDecoratorsCode,
  },
  {
    label: "OpenAI",
    logo: openAILogoUrl,
    logoWhite: openAIWhiteLogoUrl,
    code: openAiCode,
  },
  {
    label: "Anthropic",
    logo: anthropicLogoUrl,
    code: anthropicCode,
  },
  {
    label: "Bedrock",
    logo: bedrockLogoUrl,
    logoWhite: bedrockWhiteLogoUrl,
    code: bedrockCode,
  },
  {
    label: "Gemini",
    logo: geminiLogoUrl,
    code: geminiCode,
  },
  {
    label: "LangChain",
    logo: langChainLogoUrl,
    code: langChainCode,
  },
  {
    label: "LangGraph",
    logo: langGraphLogoUrl,
    code: langGraphCode,
  },
  {
    label: "LlamaIndex",
    logo: llamaIndexLogoUrl,
    code: llamaIndexCode,
  },
  {
    label: "Haystack",
    logo: haystackLogoUrl,
    code: haystackCode,
  },
  {
    label: "LiteLLM",
    logo: liteLLMLogoUrl,
    code: liteLLMCode,
  },
  {
    label: "Ragas",
    logo: ragasLogoUrl,
    code: ragasCode,
  },
  {
    label: "Groq",
    logo: groqLogoUrl,
    code: groqCode,
  },
  {
    label: "DSPy",
    logo: dspyLogoUrl,
    code: dspyCode,
  },
];
