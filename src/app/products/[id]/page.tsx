import Image from "next/image"
import { notFound } from "next/navigation"
import { Star, ShoppingCart } from "lucide-react"

import { mockProducts, mockReviews } from "@/lib/data"
import { MainHeader } from "@/components/main-header"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = mockProducts.find(p => p.id === params.id)

  if (!product) {
    notFound()
  }
  
  const reviews = mockReviews.filter(r => r.productId === product.id);

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <div className="aspect-square relative rounded-lg overflow-hidden border">
                <Image
                  src={product.images[0].imageUrl}
                  alt={product.name}
                  data-ai-hint={product.images[0].imageHint}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Add thumbnails for more images if they exist */}
            </div>
            <div className="flex flex-col">
              <p className="text-sm uppercase font-medium text-muted-foreground">{product.category}</p>
              <h1 className="font-headline text-4xl font-bold mt-2">{product.name}</h1>
              <p className="text-lg text-muted-foreground mt-2">By {product.sellerName}</p>
              
              {product.rating > 0 && (
                <div className="flex items-center gap-2 mt-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-muted-foreground text-sm">({reviews.length} reviews)</span>
                </div>
              )}

              <p className="text-4xl font-bold text-primary mt-6">${product.price.toFixed(2)}</p>

              <p className="mt-6 text-foreground/80 leading-relaxed">{product.description}</p>
              
              <div className="mt-8">
                <Button size="lg" className="w-full">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>

          <Separator className="my-12" />

          <div className="mt-12">
            <h2 className="font-headline text-3xl font-bold">Customer Reviews</h2>
            {reviews.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map(review => (
                  <Card key={review.id}>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={review.customerAvatar} alt={review.customerName} />
                          <AvatarFallback>{review.customerName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                           <CardTitle className="text-base">{review.customerName}</CardTitle>
                           <div className="flex items-center mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{review.comment}</p>
                       <p className="text-xs text-muted-foreground mt-4">{new Date(review.createdAt).toLocaleDateString()}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-muted-foreground">No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
