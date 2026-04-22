'use client';

import { createId } from '@paralleldrive/cuid2';
import { useReactFlow } from '@xyflow/react';
import { useCallback } from 'react';
import { toast } from 'sonner';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import {
    GlobeIcon,
    MousePointerIcon,
    PlayIcon,
    WebhookIcon,
    CheckSquareIcon,
    ShieldCheckIcon,
    BotIcon,
    StopCircleIcon,
    SplitIcon,
    ClockIcon,
    ReplaceIcon,
    BellIcon,
    RepeatIcon,
    GitBranchIcon,
    AlertTriangleIcon,
    SparklesIcon,
    LayersIcon
} from 'lucide-react';
import { NodeType } from '@/lib/types';
import { Separator } from './ui/separator';
import Image from 'next/image';

export type NodeTypeOption = {
    type: NodeType;
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string }> | string;
};


const triggerNodes: NodeTypeOption[] = [
    {
        type: NodeType.MANUAL_TRIGGER,
        label: 'Trigger manually',
        description: 'Runs the flow on clicking a button. Good for getting started quickly',
        icon: MousePointerIcon,
    },
    {
        type: NodeType.START,
        label: 'Start Node',
        description: 'Simple entry node with metadata',
        icon: PlayIcon,
    },
    {
        type: NodeType.WEBHOOK,
        label: 'Webhook Trigger',
        description: 'Triggers on external HTTP request',
        icon: WebhookIcon,
    },
    {
        type: NodeType.GOOGLE_FORM_TRIGGER,
        label: 'Google Form',
        description: 'Runs the flow when a GoogleForm is submitted',
        icon: '/logos/googleform.svg',
    },
];

const executionNodes: NodeTypeOption[] = [
    {
        type: NodeType.TASK,
        label: 'Task Node',
        description: 'Assign a task to someone',
        icon: CheckSquareIcon,
    },
    {
        type: NodeType.APPROVAL,
        label: 'Approval Node',
        description: 'Decision node for approvals',
        icon: ShieldCheckIcon,
    },
    {
        type: NodeType.AUTOMATED,
        label: 'Automated Node',
        description: 'Simulate automated API/Script/DB call',
        icon: BotIcon,
    },
    {
        type: NodeType.END,
        label: 'End Node',
        description: 'Terminal node to finalize workflow',
        icon: StopCircleIcon,
    },
    {
        type: NodeType.CONDITION,
        label: 'Condition Node',
        description: 'Branching node with True/False outputs',
        icon: SplitIcon,
    },
    {
        type: NodeType.DELAY,
        label: 'Delay Node',
        description: 'Wait for a specified time',
        icon: ClockIcon,
    },
    {
        type: NodeType.DATA_TRANSFORM,
        label: 'Data Transform',
        description: 'Transform data using a function',
        icon: ReplaceIcon,
    },
    {
        type: NodeType.NOTIFICATION,
        label: 'Notification Node',
        description: 'Send Email/SMS/Push notifications',
        icon: BellIcon,
    },
    {
        type: NodeType.LOOP,
        label: 'Loop Node',
        description: 'Iterate over a list of items',
        icon: RepeatIcon,
    },
    {
        type: NodeType.PARALLEL,
        label: 'Parallel Node',
        description: 'Run multiple branches in parallel',
        icon: GitBranchIcon,
    },
    {
        type: NodeType.ERROR_HANDLING,
        label: 'Error Handling',
        description: 'Retry or fallback on failure',
        icon: AlertTriangleIcon,
    },
    {
        type: NodeType.AI_LLM,
        label: 'AI / LLM Node',
        description: 'Generate text using AI models',
        icon: SparklesIcon,
    },
    {
        type: NodeType.INTEGRATION,
        label: 'Integration Node',
        description: 'Connect to external services like Slack',
        icon: LayersIcon,
    },
    {
        type: NodeType.HTTP_REQUEST,
        label: 'HTTP Request',
        description: 'Makes an HTTP request',
        icon: GlobeIcon,
    },
    {
        type: NodeType.GEMINI,
        label: 'Gemini',
        description: 'Uses Google Gemini to generate text',
        icon: '/logos/gemini.svg',
    },
    {
        type: NodeType.OPENAI,
        label: 'OpenAI',
        description: 'Uses Open AI to generate text',
        icon: '/logos/openai.svg',
    },
    {
        type: NodeType.ANTHROPIC,
        label: 'Anthropic',
        description: 'Uses Anthropic AI to generate text',
        icon: '/logos/anthropic.svg',
    },
    {
        type: NodeType.DISCORD,
        label: 'Discord',
        description: 'Send a message to Discord',
        icon: '/logos/discord.svg',
    },
    {
        type: NodeType.SLACK,
        label: 'Slack',
        description: 'Send a message to Slack',
        icon: '/logos/slack.svg',
    },
];

interface NodeSelectorProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: React.ReactNode;
    workflowId: string;
}

export function NodeSelector({
    open,
    onOpenChange,
    children,
    workflowId,
}: NodeSelectorProps) {
    const { setNodes, getNodes, screenToFlowPosition } = useReactFlow();

    const handleNodeSelect = useCallback((selection: NodeTypeOption) => {
        // check if trying to add a manual trigger when one already exists
        if (selection.type === NodeType.MANUAL_TRIGGER) {
            const nodes = getNodes();
            const hasManualTrigger = nodes.some((node) => node.type === NodeType.MANUAL_TRIGGER,
            );

            if (hasManualTrigger) {
                toast.error('Only one manual trigger is allowed per workflow');
                return;
            };
        };

        setNodes((nodes) => {
            const hasInitialTrigger = nodes.some((node) => node.type === NodeType.INITIAL);

            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            const flowPosition = screenToFlowPosition({
                x: centerX + (Math.random() - 0.5) * 200,
                y: centerY + (Math.random() - 0.5) * 200,
            });

            const newNode = {
                id: createId(),
                data: { workflowId },
                position: flowPosition,
                type: selection.type,
            };

            if (hasInitialTrigger) return [newNode];

            return [...nodes, newNode];
        });

        onOpenChange(false);

    }, [
        setNodes,
        getNodes,
        screenToFlowPosition,
        onOpenChange,
        workflowId,
    ]);

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>{children}</SheetTrigger>
            <SheetContent side='right' className='w-full sm:max-w-md overflow-y-auto'>
                <SheetHeader>
                    <SheetTitle>What triggers this workflow?</SheetTitle>
                    <SheetDescription>A trigger is a step that starts your workflow</SheetDescription>
                </SheetHeader>
                <div>
                    {triggerNodes.map((nodeType) => {
                        const Icon = nodeType.icon;

                        return (
                            <div
                                key={nodeType.type}
                                className='w-full justify-start h-auto
                                  py-5 px-4 rounded-none cursor-pointer border-l-2
                                  border-transparent hover:border-l-primary'
                                onClick={() => handleNodeSelect(nodeType)}
                            >
                                <div className='flex items-center gap-6 w-full overflow-hidden'>
                                    {typeof Icon === 'string' ? (
                                        <img
                                            src={Icon}
                                            alt={nodeType.label}
                                            className='size-5 object-contain rounded-sm'
                                        />
                                    ) : (
                                        <Icon className='size-5' />
                                    )}
                                    <div className='flex flex-col items-start text-left'>
                                        <span className='font-medium text-sm'>{nodeType.label}</span>
                                        <span className='text-xs text-muted-foreground'>{nodeType.description}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <Separator />
                <div>
                    {executionNodes.map((nodeType) => {
                        const Icon = nodeType.icon;

                        return (
                            <div
                                key={nodeType.type}
                                className='w-full justify-start h-auto
                                  py-5 px-4 rounded-none cursor-pointer border-l-2
                                  border-transparent hover:border-l-primary'
                                onClick={() => handleNodeSelect(nodeType)}
                            >
                                <div className='flex items-center gap-6 w-full overflow-hidden'>
                                    {typeof Icon === 'string' ? (
                                        <img
                                            src={Icon}
                                            alt={nodeType.label}
                                            className='size-5 object-contain rounded-sm'
                                        />
                                    ) : (
                                        <Icon className='size-5' />
                                    )}
                                    <div className='flex flex-col items-start text-left'>
                                        <span className='font-medium text-sm'>{nodeType.label}</span>
                                        <span className='text-xs text-muted-foreground'>{nodeType.description}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </SheetContent>

        </Sheet>
    );
}
