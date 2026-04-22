'use client';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

const formSchema = z.object({
    retryCount: z.coerce.number().min(0, 'Retry count must be at least 0').max(5, 'Maximum 5 retries allowed'),
    fallbackNode: z.string().optional(),
    delay: z.coerce.number().min(0).default(0),
    timeout: z.coerce.number().min(0).default(30000),
});

export type ErrorHandlingFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: ErrorHandlingFormValues) => void;
    defaultValues?: Partial<ErrorHandlingFormValues>;
}

export const ErrorHandlingDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<ErrorHandlingFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            retryCount: defaultValues.retryCount || 0,
            fallbackNode: defaultValues.fallbackNode || '',
            delay: defaultValues.delay || 0,
            timeout: defaultValues.timeout || 30000,
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                retryCount: defaultValues.retryCount || 0,
                fallbackNode: defaultValues.fallbackNode || '',
                delay: defaultValues.delay || 0,
                timeout: defaultValues.timeout || 30000,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: ErrorHandlingFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Error Handling Configuration</DialogTitle>
                    <DialogDescription>
                        Configure retry logic and fallback behavior for errors.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="retryCount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Retry Count</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        The number of times to retry the operation on failure.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="fallbackNode"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Fallback Node ID (Optional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="node-id-..." {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        The ID of the node to execute if all retries fail.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name='delay'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Execution Delay (ms)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='timeout'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Timeout (ms)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                        <DialogFooter>
                            <Button type="submit">Save</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
