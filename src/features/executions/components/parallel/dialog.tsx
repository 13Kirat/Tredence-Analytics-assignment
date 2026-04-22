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
    branches: z.coerce.number().min(2, 'At least 2 branches are required').max(10, 'Maximum 10 branches allowed'),
    delay: z.coerce.number().min(0).default(0),
    timeout: z.coerce.number().min(0).default(30000),
});

export type ParallelFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: ParallelFormValues) => void;
    defaultValues?: Partial<ParallelFormValues>;
}

export const ParallelDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<ParallelFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            branches: defaultValues.branches || 2,
            delay: defaultValues.delay || 0,
            timeout: defaultValues.timeout || 30000,
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                branches: defaultValues.branches || 2,
                delay: defaultValues.delay || 0,
                timeout: defaultValues.timeout || 30000,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: ParallelFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Parallel Configuration</DialogTitle>
                    <DialogDescription>
                        Configure the number of parallel branches to execute.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="branches"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Number of Branches</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        The number of parallel paths to create.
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
