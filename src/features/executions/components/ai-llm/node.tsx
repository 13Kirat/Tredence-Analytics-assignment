'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { SparklesIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '../../hooks/use-node-status';
import { AiLlmDialog, AiLlmFormValues } from './dialog';

type AiLlmNodeData = {
    model?: 'GPT-4' | 'GPT-3.5' | 'Claude-3-Opus';
    prompt?: string;
    delay?: number;
    timeout?: number;
};

type AiLlmNodeType = Node<AiLlmNodeData>;

export const AiLlmNode = memo((props: NodeProps<AiLlmNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();
    
    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
        delay: nodeData?.delay,
        timeout: nodeData?.timeout,
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: AiLlmFormValues) => {
        setNodes((nodes) => nodes.map((node) => {
            if (node.id === props.id) {
                return {
                    ...node,
                    data: {
                        ...node.data,
                        ...values,
                    }
                }
            }
            return node;
        }))
    };
    
    const description = nodeData?.prompt ? `${nodeData.model}: ${nodeData.prompt.slice(0, 50)}...` : 'Not configured';

    return (
        <>
        <AiLlmDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseExecutionNode
            {...props}
            id={props.id}
            icon={SparklesIcon}
            name='AI / LLM'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

AiLlmNode.displayName = 'AiLlmNode';