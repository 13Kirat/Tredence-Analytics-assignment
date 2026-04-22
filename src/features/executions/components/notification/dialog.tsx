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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

const formSchema = z.object({
    channel: z.enum(['Email', 'SMS', 'Push']),
    message: z.string().min(1, 'Message is required'),
    delay: z.coerce.number().min(0).default(0),
    timeout: z.coerce.number().min(0).default(30000),
});

export type NotificationFormValues = z.infer<typeof formSchema>;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: NotificationFormValues) => void;
    defaultValues?: Partial<NotificationFormValues>;
}

export const NotificationDialog = ({
    open,
    onOpenChange,
    onSubmit,
    defaultValues = {},
}: Props) => {
    const form = useForm<NotificationFormValues>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            channel: defaultValues.channel || 'Email',
            message: defaultValues.message || '',
            delay: defaultValues.delay || 0,
            timeout: defaultValues.timeout || 30000,
        },
    });

    useEffect(() => {
        if (open) {
            form.reset({
                channel: defaultValues.channel || 'Email',
                message: defaultValues.message || '',
                delay: defaultValues.delay || 0,
                timeout: defaultValues.timeout || 30000,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = (values: NotificationFormValues) => {
        onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Notification Configuration</DialogTitle>
                    <DialogDescription>
                        Configure the notification channel and message.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="channel"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Channel</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a channel" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Email">Email</SelectItem>
                                            <SelectItem value="SMS">SMS</SelectItem>
                                            <SelectItem value="Push">Push</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormDescription>
                                        The channel to send the notification through.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Message</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                            placeholder="Hello {{user.name}}, your order is ready!" 
                                            {...field} 
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        The message content. Use {"{{variables}}"} for dynamic values.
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
