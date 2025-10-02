import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { mockOrders, mockProducts } from "@/lib/data";

export default function SellerDashboardPage() {
    const sellerId = "seller-1"; // Mock seller
    const sellerOrders = mockOrders.filter(o => o.sellerId === sellerId);
    const sellerProducts = mockProducts.filter(p => p.sellerId === sellerId);

    const totalRevenue = sellerOrders.reduce((sum, order) => sum + order.totalPrice, 0);
    const totalOrders = sellerOrders.length;
    const totalProducts = sellerProducts.length;

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatCard 
                title="Total Revenue" 
                value={`$${totalRevenue.toLocaleString()}`} 
                icon={DollarSign} 
                description="Your total earnings"
            />
            <StatCard 
                title="Total Orders" 
                value={`+${totalOrders}`} 
                icon={ShoppingCart}
                description="Orders for your products"
            />
            <StatCard 
                title="Your Products" 
                value={`${totalProducts}`} 
                icon={Package}
                description="Total products you are selling"
            />
        </div>
    );
}
