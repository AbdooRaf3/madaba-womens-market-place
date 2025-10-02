import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"

import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"

interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  product: Product
}

export function ProductCard({ product, className, ...props }: ProductCardProps) {
  return (
    <Card className={cn("overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300", className)} {...props}>
      <CardHeader className="p-0">
        <AspectRatio ratio={1 / 1}>
          <Link href={`/products/${product.id}`}>
            <Image
              src={product.images[0].imageUrl}
              alt={product.name}
              data-ai-hint={product.images[0].imageHint}
              fill
              className="object-cover"
            />
          </Link>
        </AspectRatio>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground">{product.category}</p>
        <CardTitle className="mt-1 text-lg font-bold tracking-tight">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </CardTitle>
        <p className="mt-2 text-sm text-muted-foreground">By {product.sellerName}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <div className="text-lg font-bold text-primary">${product.price.toFixed(2)}</div>
        {product.rating > 0 && (
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
