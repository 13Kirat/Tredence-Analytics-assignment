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
    title: z.string().min(1, 'Title is required'),
    approverRole: z.string().min(1, 'Approver role is required'),
    threshold: z.coerce.number().min(1, 'Threshold must be at least 1'),
});

export type ApprovalFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: ApprovalFormValues) => void;
    defaultValues?: Partial<ApprovalFormValues>;
}

export const ApprovalDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<ApprovalFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            title: defaultValues.title || '',
            approverRole: defaultValues.approverRole || '',
            threshold: defaultValues.threshold || 1,
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                title: defaultValues.title || '',
                approverRole: defaultValues.approverRole || '',
                threshold: defaultValues.threshold || 1,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: ApprovalFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Approval Configuration</DialogTitle>
                    <DialogDescription>
                        Configure the approval process for this node.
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
                                        <Input placeholder="Approval title" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="approverRole"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Approver Role</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. Manager, Admin" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="threshold"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Approval Threshold</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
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