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
import { Textarea } from '@/components/ui/textarea';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

const formSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    metadata: z.string().optional(),
});

export type StartFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: StartFormValues) => void;
    defaultValues?: Partial<StartFormValues>;
}

export const StartDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<StartFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            title: defaultValues.title || 'Start',
            metadata: defaultValues.metadata || '',
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                title: defaultValues.title || 'Start',
                metadata: defaultValues.metadata || '',
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: StartFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Start Trigger Configuration</DialogTitle>
                    <DialogDescription>
                        Configure the start trigger for your workflow.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 mt-4">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter title" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="metadata"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Metadata (JSON)</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                            placeholder='{"key": "value"}' 
                                            className="min-h-[100px] font-mono text-sm"
                                            {...field} 
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Optional metadata in JSON format.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter className="mt-4">
                            <Button type="submit">Save</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};