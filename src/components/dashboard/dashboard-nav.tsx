"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Package, ShoppingCart, Users, LineChart, Star, User as UserIcon, Settings, PackagePlus } from "lucide-react"

import { cn } from "@/lib/utils"
import type { User } from "@/lib/types"
import { Badge } from "../ui/badge"

interface DashboardNavProps extends React.HTMLAttributes<HTMLElement> {
  role: User["role"]
  isMobile?: boolean
}

const adminNav = [
  { name: 'Overview', href: '/dashboard/admin', icon: Home },
  { name: 'Products', href: '/dashboard/admin/products', icon: Package },
  { name: 'Sellers', href: '/dashboard/admin/sellers', icon: Users, badge: '1' },
]

const sellerNav = [
  { name: 'Overview', href: '/dashboard/seller', icon: Home },
  { name: 'Products', href: '/dashboard/seller/products', icon: Package },
  { name: 'Add Product', href: '/dashboard/seller/products/new', icon: PackagePlus },
  { name: 'Orders', href: '/dashboard/seller/orders', icon: ShoppingCart, badge: '2' },
  { name: 'Analytics', href: '#', icon: LineChart },
]

const customerNav = [
  { name: 'My Orders', href: '/dashboard/customer/orders', icon: ShoppingCart },
  { name: 'My Reviews', href: '#', icon: Star },
  { name: 'Profile', href: '/dashboard/customer/profile', icon: UserIcon },
  { name: 'Settings', href: '#', icon: Settings },
]

export function DashboardNav({ role, isMobile = false, className, ...props }: DashboardNavProps) {
  const pathname = usePathname()
  const navItems = role === 'admin' ? adminNav : role === 'seller' ? sellerNav : customerNav

  if (!navItems) return null

  return (
    <nav className={cn("flex flex-col gap-2", className)} {...props}>
      {navItems.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
              isActive && "bg-muted text-primary",
              isMobile && "text-lg"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
            {item.badge && (
                <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {item.badge}
                </Badge>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
