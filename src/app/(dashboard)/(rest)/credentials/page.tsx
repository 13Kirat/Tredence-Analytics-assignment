import { CredentialsContainer, CredentialsError, CredentialsList, CredentialsLoading } from "@/features/credentials/components/credentials";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

const Page = () => {
    return (
        <Suspense fallback={<CredentialsLoading />}>
            <CredentialsContainer>
                <ErrorBoundary fallback={<CredentialsError />}>
                    <Suspense fallback={<CredentialsLoading />}>
                        <CredentialsList />
                    </Suspense>
                </ErrorBoundary>
            </CredentialsContainer>
        </Suspense>
    );
}

export default Page;
