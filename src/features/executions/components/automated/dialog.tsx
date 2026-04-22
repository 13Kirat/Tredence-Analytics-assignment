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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

const formSchema = z.object({
    actionType: z.enum(['API Call', 'Script', 'Database']),
    dynamicParams: z.string().optional(),
});

export type AutomatedFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: AutomatedFormValues) => void;
    defaultValues?: Partial<AutomatedFormValues>;
}

export const AutomatedDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<AutomatedFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            actionType: defaultValues.actionType || 'API Call',
            dynamicParams: defaultValues.dynamicParams || '',
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                actionType: defaultValues.actionType || 'API Call',
                dynamicParams: defaultValues.dynamicParams || '',
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: AutomatedFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Automated Action Configuration</DialogTitle>
                    <DialogDescription>
                        Configure the automated action to be performed.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 mt-4">
                        <FormField
                            control={form.control}
                            name="actionType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Action Type</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select action type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="API Call">API Call</SelectItem>
                                            <SelectItem value="Script">Script</SelectItem>
                                            <SelectItem value="Database">Database</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="dynamicParams"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Dynamic Parameters</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                            placeholder="Enter dynamic parameters" 
                                            className="min-h-[120px] font-mono text-sm"
                                            {...field} 
                                        />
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