import { InitialNode } from "@/components/initial-node";
import { AnthropicNode } from "@/features/executions/components/anthropic/node";
import { DiscordNode } from "@/features/executions/components/discord/node";
import { GeminiNode } from "@/features/executions/components/gemini/node";
import { HttpRequestNode } from "@/features/executions/components/http-request/node";
import { OpenAiNode } from "@/features/executions/components/openai/node";
import { SlackNode } from "@/features/executions/components/slack/node";
import { GoogleFormTrigger } from "@/features/triggers/components/google-form-trigger/node";
import { ManualTriggerNode } from "@/features/triggers/components/manual-trigger/node";
import { StripeTriggerNode } from "@/features/triggers/components/stripe-trigger/node";
import { StartNode } from "@/features/triggers/components/start/node";
import { WebhookNode } from "@/features/triggers/components/webhook/node";
import { TaskNode } from "@/features/executions/components/task/node";
import { ApprovalNode } from "@/features/executions/components/approval/node";
import { AutomatedNode } from "@/features/executions/components/automated/node";
import { EndNode } from "@/features/executions/components/end/node";
import { ConditionNode } from "@/features/executions/components/condition/node";
import { DelayNode } from "@/features/executions/components/delay/node";
import { DataTransformNode } from "@/features/executions/components/data-transform/node";
import { NotificationNode } from "@/features/executions/components/notification/node";
import { LoopNode } from "@/features/executions/components/loop/node";
import { ParallelNode } from "@/features/executions/components/parallel/node";
import { ErrorHandlingNode } from "@/features/executions/components/error-handling/node";
import { AiLlmNode } from "@/features/executions/components/ai-llm/node";
import { IntegrationNode } from "@/features/executions/components/integration/node";
import { NodeType } from "@/lib/types";
import { NodeTypes } from "@xyflow/react";

export const nodeComponents = {
	[NodeType.INITIAL]: InitialNode,
	[NodeType.HTTP_REQUEST]: HttpRequestNode,
	[NodeType.MANUAL_TRIGGER]: ManualTriggerNode,
	[NodeType.GOOGLE_FORM_TRIGGER]: GoogleFormTrigger,
	[NodeType.STRIPE_TRIGGER]: StripeTriggerNode,
	[NodeType.GEMINI]: GeminiNode,
	[NodeType.ANTHROPIC]: AnthropicNode,
	[NodeType.OPENAI]: OpenAiNode,
	[NodeType.DISCORD]: DiscordNode,
	[NodeType.SLACK]: SlackNode,
    [NodeType.START]: StartNode,
    [NodeType.WEBHOOK]: WebhookNode,
    [NodeType.TASK]: TaskNode,
    [NodeType.APPROVAL]: ApprovalNode,
    [NodeType.AUTOMATED]: AutomatedNode,
    [NodeType.END]: EndNode,
    [NodeType.CONDITION]: ConditionNode,
    [NodeType.DELAY]: DelayNode,
    [NodeType.DATA_TRANSFORM]: DataTransformNode,
    [NodeType.NOTIFICATION]: NotificationNode,
    [NodeType.LOOP]: LoopNode,
    [NodeType.PARALLEL]: ParallelNode,
    [NodeType.ERROR_HANDLING]: ErrorHandlingNode,
    [NodeType.AI_LLM]: AiLlmNode,
    [NodeType.INTEGRATION]: IntegrationNode,
} as const satisfies NodeTypes;

export type RegisteredNodeType = keyof typeof nodeComponents;
