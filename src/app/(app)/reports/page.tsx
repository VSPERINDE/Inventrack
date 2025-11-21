import { inventoryItems, transactions } from '@/lib/data';
import InventoryLevelsChart from '@/components/reports/inventory-levels-chart';
import TransactionTrendsChart from '@/components/reports/transaction-trends-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ReportsPage() {
    return (
        <div className="flex flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Reports & Analytics</h1>
                <p className="text-muted-foreground">Visualize your inventory data for better insights.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Current Inventory Levels</CardTitle>
                        <CardDescription>Quantity of each item currently in stock.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <InventoryLevelsChart data={inventoryItems} />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Transaction Trends</CardTitle>
                        <CardDescription>Volume of transactions over the last week.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <TransactionTrendsChart data={transactions} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
