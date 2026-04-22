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
    conditionExpression: z.string().min(1, 'Condition expression is required'),
    delay: z.coerce.number().min(0).default(0),
    timeout: z.coerce.number().min(0).default(30000),
});

export type ConditionFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: ConditionFormValues) => void;
    defaultValues?: Partial<ConditionFormValues>;
}

export const ConditionDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<ConditionFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            conditionExpression: defaultValues.conditionExpression || '',
            delay: defaultValues.delay || 0,
            timeout: defaultValues.timeout || 30000,
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                conditionExpression: defaultValues.conditionExpression || '',
                delay: defaultValues.delay || 0,
                timeout: defaultValues.timeout || 30000,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: ConditionFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Condition Configuration</DialogTitle>
                    <DialogDescription>
                        Set the expression that will determine the branching logic.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="conditionExpression"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Condition Expression</FormLabel>
                                    <FormControl>
                                        <Input placeholder="{{variable}} === true" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Use JavaScript-like syntax with {"{{variables}}"} to define the condition.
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
