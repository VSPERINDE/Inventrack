import { BulkTransactionForm } from '@/components/transactions/bulk-transaction-form';
import { inventoryItems } from '@/lib/data';

export default function BulkTransactionPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Bulk Inventory Update
        </h1>
        <p className="text-muted-foreground">
          Record multiple inventory transactions at once.
        </p>
      </header>

      <BulkTransactionForm items={inventoryItems} />
    </div>
  );
}
