'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { InventoryItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const transactionItemSchema = z.object({
  itemId: z.string().min(1, 'Please select an item.'),
  quantity: z.coerce.number().min(0.1, 'Quantity must be > 0.'),
  type: z.enum(['Delivery', 'Usage', 'Waste']),
});

const formSchema = z.object({
  userName: z.string().min(2, 'Please enter your name.'),
  transactions: z.array(transactionItemSchema).min(1, 'Please add at least one transaction.'),
});

type BulkTransactionFormProps = {
  items: InventoryItem[];
};

export function BulkTransactionForm({ items }: BulkTransactionFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userName: '',
      transactions: [{ itemId: '', quantity: 1, type: 'Usage' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'transactions',
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log(values);
      toast({
        title: 'Bulk Transactions Recorded',
        description: `Successfully recorded ${values.transactions.length} transactions.`,
      });
      setIsSubmitting(false);
      form.reset({
        userName: values.userName,
        transactions: [{ itemId: '', quantity: 1, type: 'Usage' }],
      })
    }, 1000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Bulk Transaction</CardTitle>
        <CardDescription>Add multiple items and their quantities to record in one go.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-4 items-end p-4 border rounded-lg">
                  <FormField
                    control={form.control}
                    name={`transactions.${index}.itemId`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Item</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select an item" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {items.map((item) => (
                              <SelectItem key={item.id} value={item.id}>
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`transactions.${index}.quantity`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" placeholder="0.0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`transactions.${index}.type`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Delivery">Delivery</SelectItem>
                            <SelectItem value="Usage">Usage</SelectItem>
                            <SelectItem value="Waste">Waste</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                    <span className="sr-only">Remove Item</span>
                  </Button>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={() => append({ itemId: '', quantity: 1, type: 'Usage' })}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Another Item
            </Button>
            
            <div className="border-t pt-6 space-y-6">
                <FormField
                control={form.control}
                name="userName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Recorded by</FormLabel>
                    <FormControl>
                        <Input placeholder="Enter your name" {...field} className="max-w-sm"/>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" className="w-full md:w-auto" disabled={isSubmitting}>
                {isSubmitting ? 'Recording...' : 'Record All Transactions'}
                </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
