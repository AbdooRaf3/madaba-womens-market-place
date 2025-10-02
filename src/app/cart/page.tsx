import Image from "next/image"
import Link from "next/link"
import { Trash2 } from "lucide-react"

import { mockProducts } from "@/lib/data"
import type { CartItem } from "@/lib/types"
import { MainHeader } from "@/components/main-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"

const mockCart: CartItem[] = [
  { product: mockProducts[0], quantity: 1 },
  { product: mockProducts[2], quantity: 2 },
]

export default function CartPage() {
  const subtotal = mockCart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const shipping = 5.00
  const total = subtotal + shipping

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-headline font-bold mb-8">Shopping Cart</h1>
          <div className="grid md:grid-cols-[1fr_400px] gap-8">
            <div className="flex flex-col gap-6">
              {mockCart.map(item => (
                <Card key={item.product.id} className="flex items-center p-4">
                  <Image
                    src={item.product.images[0].imageUrl}
                    alt={item.product.name}
                    width={100}
                    height={100}
                    className="rounded-md object-cover"
                  />
                  <div className="ml-4 flex-1">
                    <h3 className="font-semibold">{item.product.name}</h3>
                    <p className="text-sm text-muted-foreground">By {item.product.sellerName}</p>
                    <p className="font-bold text-primary mt-1">${item.product.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Input type="number" value={item.quantity} className="w-16 text-center" />
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-5 w-5 text-muted-foreground" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            <Card className="self-start">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2">
                <Button className="w-full" size="lg">Proceed to Checkout</Button>
                <Button variant="link" asChild>
                    <Link href="/home">Continue Shopping</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
