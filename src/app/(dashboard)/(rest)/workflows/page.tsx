import { WorkflowsContainer, WorkflowsError, WorkflowsList, WorkflowsLoading } from "@/features/workflows/components/workflows";
import { Suspense } from "react";
import { ErrorBoundary } from 'react-error-boundary';

const Page = () => {    
    return (
        <Suspense fallback={<WorkflowsLoading />}>
            <WorkflowsContainer>
                <ErrorBoundary fallback={<WorkflowsError />}>
                    <Suspense fallback={<WorkflowsLoading />}>
                        <WorkflowsList />
                    </Suspense>
                </ErrorBoundary>
            </WorkflowsContainer>
        </Suspense>
    );
}

export default Page;