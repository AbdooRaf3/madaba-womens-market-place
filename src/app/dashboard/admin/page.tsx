import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { mockProducts, mockOrders, mockSellers } from "@/lib/data";

export default function AdminDashboardPage() {
    const totalProducts = mockProducts.length;
    const totalOrders = mockOrders.length;
    const activeSellers = mockSellers.filter(s => s.status === 'active').length;
    const totalRevenue = mockOrders.reduce((sum, order) => sum + order.totalPrice, 0);

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard 
                title="Total Revenue" 
                value={`$${totalRevenue.toLocaleString()}`} 
                icon={DollarSign} 
                description="Total revenue from all sales"
            />
            <StatCard 
                title="Total Orders" 
                value={`+${totalOrders}`} 
                icon={ShoppingCart}
                description="Total orders placed"
            />
            <StatCard 
                title="Total Products" 
                value={`+${totalProducts}`} 
                icon={Package}
                description="Total products in marketplace"
            />
            <StatCard 
                title="Active Sellers" 
                value={`+${activeSellers}`} 
                icon={Users}
                description="Sellers with active accounts"
            />
        </div>
    );
}
