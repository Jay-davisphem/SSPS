"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, QrCode, History, User, Store } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/vendor", icon: LayoutDashboard },
  { name: "QR Scanner", href: "/vendor/scanner", icon: QrCode },
  { name: "Transactions", href: "/vendor/transactions", icon: History },
  { name: "Profile", href: "/vendor/profile", icon: User },
]

export function VendorSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <Store className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 font-sans">Vendor Portal</h2>
            <p className="text-sm text-gray-500">Quick & Easy Payments</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-orange-50 text-orange-700 border border-orange-200"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-orange-50 p-3 rounded-lg">
          <p className="text-sm font-medium text-orange-800">Daily Sales</p>
          <p className="text-2xl font-bold text-orange-900">$247.50</p>
          <p className="text-xs text-orange-600">32 transactions</p>
        </div>
      </div>
    </div>
  )
}
