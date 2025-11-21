import { inventoryItems } from '@/lib/data';
import { PasswordProtect } from '@/components/inventory/password-protect';
import { ItemsTable } from '@/components/inventory/items-table';


export default function InventoryManagementPage() {
    return (
        <div className="flex flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Manage Inventory Items</h1>
                <p className="text-muted-foreground">Add, edit, or remove items from your inventory list.</p>
            </header>

            <PasswordProtect>
                <ItemsTable data={inventoryItems} />
            </PasswordProtect>
        </div>
    );
}
