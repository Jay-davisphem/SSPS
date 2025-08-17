"use client"

import { useOffline } from "@/lib/offline"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { WifiOff, Wifi } from "lucide-react"

export function OfflineIndicator() {
  const { isOnline } = useOffline()

  if (isOnline) return null

  return (
    <Alert className="border-destructive bg-destructive/10">
      <WifiOff className="h-4 w-4" />
      <AlertDescription>You're currently offline. Some features may be limited.</AlertDescription>
    </Alert>
  )
}

export function OnlineStatus() {
  const { isOnline } = useOffline()

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      {isOnline ? (
        <>
          <Wifi className="h-4 w-4 text-primary" />
          <span>Online</span>
        </>
      ) : (
        <>
          <WifiOff className="h-4 w-4 text-destructive" />
          <span>Offline</span>
        </>
      )}
    </div>
  )
}
