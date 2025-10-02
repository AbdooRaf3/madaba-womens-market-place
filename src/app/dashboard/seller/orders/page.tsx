import { MoreHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockOrders } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function SellerOrdersPage() {
  const sellerId = "seller-1"; // Mock seller
  const sellerOrders = mockOrders.filter(o => o.sellerId === sellerId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Orders</CardTitle>
        <CardDescription>
          A list of orders for your products.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead className="hidden sm:table-cell">Product</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
               <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sellerOrders.map(order => (
              <TableRow key={order.id}>
                <TableCell>
                  <div className="font-medium">Customer {order.customerId}</div>
                  {/* <div className="hidden text-sm text-muted-foreground md:inline">
                    liam@example.com
                  </div> */}
                </TableCell>
                <TableCell className="hidden sm:table-cell">{order.product.name}</TableCell>
                <TableCell>
                  <Badge className="text-xs" variant="outline" className={cn(
                    order.status === 'delivered' && 'bg-green-100 text-green-800 border-green-200',
                    order.status === 'pending' && 'bg-yellow-100 text-yellow-800 border-yellow-200',
                    order.status === 'shipped' && 'bg-blue-100 text-blue-800 border-blue-200',
                    order.status === 'cancelled' && 'bg-red-100 text-red-800 border-red-200',
                  )}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {order.createdAt.toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">${order.totalPrice.toFixed(2)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>Mark as Shipped</DropdownMenuItem>
                      <DropdownMenuItem>Mark as Delivered</DropdownMenuItem>
                      <DropdownMenuItem>View Order</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
