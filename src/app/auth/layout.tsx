import Link from "next/link";
import { Package2 } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
            <Link href="/home" className="mr-6 flex items-center space-x-2">
                <Package2 className="h-6 w-6 text-primary" />
                <span className="font-bold sm:inline-block font-headline text-lg">
                Sayidaty Market
                </span>
            </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-6">
        {children}
      </main>
    </div>
  )
}
