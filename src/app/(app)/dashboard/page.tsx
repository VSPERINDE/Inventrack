import { inventoryItems, transactions } from '@/lib/data';
import { StatsCard } from '@/components/dashboard/stats-card';
import { Package, ArrowRightLeft, AlertTriangle } from 'lucide-react';
import InventoryTable from '@/components/inventory/inventory-table';

export default function DashboardPage() {
    const totalItems = inventoryItems.length;
    const totalQuantity = inventoryItems.reduce((sum, item) => sum + item.quantity, 0);
    const lowStockItems = inventoryItems.filter(item => item.quantity < 10).length;

    return (
        <div className="flex flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
                <p className="text-muted-foreground">Welcome! Here&apos;s your inventory at a glance.</p>
            </header>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatsCard title="Total Items" value={totalItems} icon={Package} />
                <StatsCard title="Total Quantity" value={totalQuantity.toLocaleString()} icon={ArrowRightLeft} description="Sum of all items"/>
                <StatsCard title="Low Stock Alerts" value={lowStockItems} icon={AlertTriangle} variant={lowStockItems > 0 ? 'destructive' : 'default'} description="Items with quantity < 10" />
            </div>

            <InventoryTable data={inventoryItems} />
        </div>
    );
}
