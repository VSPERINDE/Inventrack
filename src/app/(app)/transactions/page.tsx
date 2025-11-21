import { transactions, inventoryItems } from '@/lib/data';
import TransactionsTable from '@/components/transactions/transactions-table';

export default function TransactionsPage() {
    const enrichedTransactions = transactions.map(t => ({
        ...t,
        itemName: inventoryItems.find(i => i.id === t.itemId)?.name || 'Unknown Item',
        userName: t.userName || 'Unknown User'
    })).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return (
        <div className="flex flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Transactions</h1>
                <p className="text-muted-foreground">A detailed log of all inventory movements.</p>
            </header>

            <TransactionsTable data={enrichedTransactions} />
        </div>
    );
}
