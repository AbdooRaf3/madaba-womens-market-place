import Image from "next/image"
import { ChevronDown } from "lucide-react"

import { mockProducts } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { MainHeader } from "@/components/main-header"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"

export default function HomePage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background')!;

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1">
        <section className="relative w-full h-[40vh] md:h-[50vh] text-white">
          <Image
            src={heroImage.imageUrl}
            alt="Sayidaty Market background"
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg">
              Welcome to Sayidaty Market
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl">
              Discover unique products from talented women entrepreneurs.
            </p>
            <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
              Shop Now
            </Button>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-bold">Featured Products</h2>
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    Category <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Fashion</DropdownMenuItem>
                  <DropdownMenuItem>Jewelry</DropdownMenuItem>
                  <DropdownMenuItem>Beauty</DropdownMenuItem>
                  <DropdownMenuItem>Home Goods</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    Price <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Under $25</DropdownMenuItem>
                  <DropdownMenuItem>$25 to $75</DropdownMenuItem>
                  <DropdownMenuItem>$75 to $150</DropdownMenuItem>
                  <DropdownMenuItem>Over $150</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockProducts.filter(p => p.status === 'active').map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sayidaty Market. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
