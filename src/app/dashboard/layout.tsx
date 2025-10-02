import Link from "next/link"
import { Package2 } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { getMockUser } from "@/lib/data"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // In a real app, this would come from a session provider
  const user = getMockUser("seller")!; // Change 'seller' to 'admin' or 'customer' to test roles

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/home" className="flex items-center gap-2 font-semibold">
            <Package2 className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg">Sayidaty Market</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-4">
          <DashboardNav role={user.role} />
        </div>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-60">
        <DashboardHeader user={user} />
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </div>
    </div>
  )
}
