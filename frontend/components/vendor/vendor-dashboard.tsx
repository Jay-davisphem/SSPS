"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Users, TrendingUp, AlertTriangle, QrCode, Clock, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

const recentTransactions = [
  { id: "1", student: "Emma Johnson", amount: 3400, time: "2 min ago", status: "completed" }, // ₦3,400 (8.5 * 400)
  { id: "2", student: "Alex Chen", amount: 4900, time: "5 min ago", status: "completed" }, // ₦4,900 (12.25 * 400)
  { id: "3", student: "Sarah Wilson", amount: 2700, time: "8 min ago", status: "completed" }, // ₦2,700 (6.75 * 400)
  { id: "4", student: "Mike Davis", amount: 6000, time: "12 min ago", status: "completed" }, // ₦6,000 (15.0 * 400)
]

const lowBalanceAlerts = [
  { student: "Emma Johnson", balance: 1000, cardId: "SC001" }, // ₦1,000 (2.5 * 400)
  { student: "Tom Brown", balance: 500, cardId: "SC045" }, // ₦500 (1.25 * 400)
]

export function VendorDashboard() {
  const router = useRouter()

  const handleScanCard = () => {
    console.log("[v0] Navigating to QR scanner...")
    router.push("/vendor/scanner")
  }

  const handleViewTransactions = () => {
    console.log("[v0] Navigating to transaction history...")
    router.push("/vendor/transactions")
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">₦99,000</div> {/* ₦99,000 (247.50 * 400) */}
            <p className="text-xs text-muted-foreground">+12% from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">8 in last hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Transaction</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦3,092</div> {/* ₦3,092 (7.73 * 400) */}
            <p className="text-xs text-muted-foreground">+₦200 from avg</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Balance Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{lowBalanceAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Students need funding</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full bg-orange-500 hover:bg-orange-600 gap-2" size="lg" onClick={handleScanCard}>
              <QrCode className="w-5 h-5" />
              Scan Student Card
            </Button>
            <Button variant="outline" className="w-full gap-2 bg-transparent" onClick={handleViewTransactions}>
              <Clock className="w-4 h-4" />
              View Transaction History
            </Button>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-sans">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.student}</p>
                      <p className="text-sm text-gray-500">{transaction.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₦{transaction.amount.toLocaleString()}</p>
                    <Badge variant="secondary" className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Balance Alerts */}
      {lowBalanceAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Low Balance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowBalanceAlerts.map((alert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{alert.student}</p>
                    <p className="text-sm text-gray-600">Card ID: {alert.cardId}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-orange-600">₦{alert.balance.toLocaleString()}</p>
                    <p className="text-xs text-orange-500">Low balance</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
