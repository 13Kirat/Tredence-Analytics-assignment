import { Button } from '@/components/ui/button';
import { useExecuteWorkflow } from '@/features/workflows/hooks/use-workflows';
import { FlaskConicalIcon } from 'lucide-react';
import { useAtom, useAtomValue } from 'jotai';
import { editorAtom, nodeStatusesAtom } from '../store/atoms';
import { NodeType } from '@/lib/types';
import { useState } from 'react';

export const ExecuteWorkflowButton = ({
    workflowId,
}: {
    workflowId: string;
}) => {
    const executeWorkflow = useExecuteWorkflow();
    const editor = useAtomValue(editorAtom);
    const [, setNodeStatuses] = useAtom(nodeStatusesAtom);
    const [isExecuting, setIsExecuting] = useState(false);

    const handleExecute = async () => {
        if (!editor || isExecuting) return;

        setIsExecuting(true);
        // Reset all node statuses
        setNodeStatuses({});

        // Start mock execution mutation for record keeping
        executeWorkflow.mutate({ id: workflowId });

        const nodes = editor.getNodes();
        const edges = editor.getEdges();

        // Starting points are trigger nodes (e.g., MANUAL_TRIGGER, START)
        const startingNodes = nodes.filter(n => 
            n.type === NodeType.MANUAL_TRIGGER || 
            n.type === NodeType.INITIAL ||
            n.type === NodeType.GOOGLE_FORM_TRIGGER ||
            n.type === NodeType.STRIPE_TRIGGER ||
            n.type === NodeType.START ||
            n.type === NodeType.WEBHOOK
        );

        const visited = new Set<string>();
        const queue = [...startingNodes];

        while (queue.length > 0) {
            const node = queue.shift()!;
            if (visited.has(node.id)) continue;
            visited.add(node.id);

            // Set waiting status
            setNodeStatuses(prev => ({ ...prev, [node.id]: "waiting" }));

            // Use the delay from node configuration or default to 1200ms
            const delay = (node.data?.delay as number) || 1200;
            await new Promise(resolve => setTimeout(resolve, delay));

            // Set success status
            setNodeStatuses(prev => ({ ...prev, [node.id]: "success" }));

            // Find next nodes connected to the current node
            let outgoingEdges = edges.filter(e => e.source === node.id);
            
            // Special handling for CONDITION node branching
            if (node.type === NodeType.CONDITION) {
                // Mock logic: randomly choose true or false branch
                const result = Math.random() > 0.5 ? 'true' : 'false';
                outgoingEdges = outgoingEdges.filter(e => e.sourceHandle === result);
            }

            const targetIds = outgoingEdges.map(e => e.target);
            const nextNodes = nodes.filter(n => targetIds.includes(n.id));

            queue.push(...nextNodes);
        }

        setIsExecuting(false);
    };

    return (
        <Button 
            size={'lg'} 
            onClick={handleExecute} 
            disabled={executeWorkflow.isPending || isExecuting}
        >
            <FlaskConicalIcon className='size-4' />
            {isExecuting ? 'Executing...' : 'Execute workflow'}
        </Button>
    );
};
