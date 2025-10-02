import Image from "next/image"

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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockOrders } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function CustomerOrdersPage() {
  const customerId = "cust-1"; // Mock customer
  const customerOrders = mockOrders.filter(o => o.customerId === customerId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Orders</CardTitle>
        <CardDescription>
          View your order history and track your purchases.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden sm:table-cell">Product</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customerOrders.map(order => (
              <TableRow key={order.id}>
                <TableCell className="hidden sm:table-cell">
                  <div className="flex items-center gap-4">
                    <Image
                      src={order.product.images[0].imageUrl}
                      alt={order.product.name}
                      width={64}
                      height={64}
                      className="rounded-md object-cover"
                    />
                    <span className="font-medium">{order.product.name}</span>
                  </div>
                </TableCell>
                <TableCell>{order.createdAt.toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn(
                    order.status === 'delivered' && 'bg-green-100 text-green-800 border-green-200',
                    order.status === 'pending' && 'bg-yellow-100 text-yellow-800 border-yellow-200',
                    order.status === 'shipped' && 'bg-blue-100 text-blue-800 border-blue-200',
                    order.status === 'cancelled' && 'bg-red-100 text-red-800 border-red-200',
                  )}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">${order.totalPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  {order.status === 'delivered' ? (
                    <Button variant="outline" size="sm">Add Review</Button>
                  ) : (
                    <Button variant="ghost" size="sm" disabled>Track Order</Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
