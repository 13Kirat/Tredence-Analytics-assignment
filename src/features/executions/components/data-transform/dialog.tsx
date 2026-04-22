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
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

const formSchema = z.object({
    transformationFunction: z.string().min(1, 'Transformation function is required'),
    delay: z.coerce.number().min(0).default(0),
    timeout: z.coerce.number().min(0).default(30000),
});

export type DataTransformFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: DataTransformFormValues) => void;
    defaultValues?: Partial<DataTransformFormValues>;
}

export const DataTransformDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<DataTransformFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            transformationFunction: defaultValues.transformationFunction || '(data) => {\n  return data;\n}',
            delay: defaultValues.delay || 0,
            timeout: defaultValues.timeout || 30000,
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                transformationFunction: defaultValues.transformationFunction || '(data) => {\n  return data;\n}',
                delay: defaultValues.delay || 0,
                timeout: defaultValues.timeout || 30000,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: DataTransformFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Data Transform Configuration</DialogTitle>
                    <DialogDescription>
                        Write a JavaScript function to transform the data flowing through this node.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="transformationFunction"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Transformation Function</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                            placeholder="(data) => { ... }" 
                                            className="min-h-[200px] font-mono"
                                            {...field} 
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        The function receives the current workflow data and should return the transformed data.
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
