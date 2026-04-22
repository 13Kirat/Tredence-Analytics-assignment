import {
	useMutation,
	useQuery,
	useQueryClient,
	useSuspenseQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useCredentialsParams } from "./use-credentials-params";
import { CredentialType } from "@/lib/types";
import {
	createCredential,
	getCredential,
	listCredentials,
	listCredentialsByType,
	removeCredential,
	updateCredential,
} from "@/lib/local-storage";

// Fetch all credentials using suspense
export const useSuspenseCredentials = () => {
	const [params] = useCredentialsParams();

	return useSuspenseQuery({
		queryKey: ["credentials", params],
		queryFn: () => listCredentials(params),
	});
};

//Hook to create a new credential
export const useCreateCredential = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (input: {
			name: string;
			type: CredentialType;
			value: string;
		}) => Promise.resolve(createCredential(input)),
		onSuccess: (data) => {
			toast.success(`Credential "${data.name}" created`);
			queryClient.invalidateQueries({ queryKey: ["credentials"] });
		},
		onError: (error) => {
			toast.error(`Failed to create credential: ${error.message}`);
		},
	});
};

// Hook to remove a credential
export const useRemoveCredential = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id }: { id: string }) =>
			Promise.resolve(removeCredential(id)),
		onSuccess: (data) => {
			toast.success(`Credential "${data.name}" removed`);
			queryClient.invalidateQueries({ queryKey: ["credentials"] });
			queryClient.invalidateQueries({
				queryKey: ["credential", data.id],
			});
		},
		onError: (error) => {
			toast.error(`Failed to remove credential: ${error.message}`);
		},
	});
};

// Fetch a single credential using suspense
export const useSuspenseCredential = (id: string) => {
	return useSuspenseQuery({
		queryKey: ["credential", id],
		queryFn: () => getCredential(id),
	});
};

//Hook to update credentials
export const useUpdateCredential = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (input: {
			id: string;
			name: string;
			type: CredentialType;
			value: string;
		}) => Promise.resolve(updateCredential(input)),
		onSuccess: (data) => {
			toast.success(`Credential "${data.name}" saved`);
			queryClient.invalidateQueries({ queryKey: ["credentials"] });
			queryClient.invalidateQueries({
				queryKey: ["credential", data.id],
			});
		},
		onError: (error) => {
			toast.error(`Failed to save credential: ${error.message}`);
		},
	});
};

// Hook to fetch credentials by type
export const useCredentialsByType = (type: CredentialType) => {
	return useQuery({
		queryKey: ["credentials", "type", type],
		queryFn: () => Promise.resolve(listCredentialsByType(type)),
	});
};
