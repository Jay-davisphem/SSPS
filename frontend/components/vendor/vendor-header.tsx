"use client"

import { Bell, Wifi, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useOfflineStatus } from "@/lib/offline"

export function VendorHeader() {
  const isOnline = useOfflineStatus()

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-sans">Good afternoon, Maria!</h1>
          <p className="text-gray-600">Ready to serve your customers</p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant={isOnline ? "default" : "destructive"} className="gap-1">
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {isOnline ? "Online" : "Offline"}
          </Badge>

          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Bell className="w-4 h-4" />
            <Badge variant="destructive" className="ml-1">
              3
            </Badge>
          </Button>

          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">M</span>
          </div>
        </div>
      </div>
    </header>
  )
}
