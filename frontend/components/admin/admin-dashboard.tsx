"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Users, Store, DollarSign, AlertTriangle, TrendingUp, TrendingDown, Eye, Download } from "lucide-react"

// Mock data
const summaryData = {
  totalStudents: 1247,
  activeVendors: 23,
  dailyTransactions: 156,
  outstandingDebts: 12,
  totalRevenue: 6168000, // ₦6,168,000 (15420 * 400)
  avgSpending: 4940, // ₦4,940 (12.35 * 400)
}

const spendingTrend = [
  { month: "Jan", amount: 5000000 }, // ₦5,000,000
  { month: "Feb", amount: 5280000 }, // ₦5,280,000
  { month: "Mar", amount: 4720000 }, // ₦4,720,000
  { month: "Apr", amount: 5640000 }, // ₦5,640,000
  { month: "May", amount: 6168000 }, // ₦6,168,000
  { month: "Jun", amount: 5560000 }, // ₦5,560,000
]

const vendorSales = [
  { name: "Cafeteria", sales: 3400000, transactions: 245 }, // ₦3,400,000
  { name: "Bookstore", sales: 1280000, transactions: 89 }, // ₦1,280,000
  { name: "Snack Bar", sales: 840000, transactions: 156 }, // ₦840,000
  { name: "Sports Shop", sales: 648000, transactions: 67 }, // ₦648,000
]

const categoryData = [
  { name: "Food", value: 45, color: "#059669" },
  { name: "Books", value: 25, color: "#10b981" },
  { name: "Supplies", value: 20, color: "#34d399" },
  { name: "Other", value: 10, color: "#6ee7b7" },
]

const recentNotifications = [
  { id: 1, type: "debt", message: "Student John Doe has exceeded debt limit", time: "2 hours ago" },
  { id: 2, type: "low_balance", message: "5 students have balance below $5", time: "4 hours ago" },
  { id: 3, type: "vendor", message: "New vendor registration pending approval", time: "1 day ago" },
]

export function AdminDashboard() {
  const handleExportReports = () => {
    console.log("[v0] Exporting reports...")
    const csvData = [
      ["Metric", "Value"],
      ["Total Students", summaryData.totalStudents],
      ["Active Vendors", summaryData.activeVendors],
      ["Daily Transactions", summaryData.dailyTransactions],
      ["Outstanding Debts", summaryData.outstandingDebts],
      ["Total Revenue", `₦${summaryData.totalRevenue.toLocaleString()}`],
      ["Average Spending", `₦${summaryData.avgSpending.toLocaleString()}`],
    ]

    const csvContent = csvData.map((row) => row.join(",")).join("\n")
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "admin-dashboard-report.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.totalStudents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-primary flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +12% from last month
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.activeVendors}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-primary flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +2 new this month
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Transactions</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.dailyTransactions}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive flex items-center gap-1">
                <TrendingDown className="h-3 w-3" />
                -5% from yesterday
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Debts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{summaryData.outstandingDebts}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Student Spending Trend</CardTitle>
            <CardDescription>Monthly spending overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spendingTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`₦${Number(value).toLocaleString()}`, "Amount"]} />
                <Line type="monotone" dataKey="amount" stroke="#059669" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vendor Sales Performance</CardTitle>
            <CardDescription>Top performing vendors this month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vendorSales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`₦${Number(value).toLocaleString()}`, "Sales"]} />
                <Bar dataKey="sales" fill="#059669" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Analytics */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Spending Categories</CardTitle>
            <CardDescription>Distribution of student spending</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Percentage"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Current system status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Server Uptime</span>
                <span className="text-primary">99.9%</span>
              </div>
              <Progress value={99.9} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Database Performance</span>
                <span className="text-primary">95%</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Payment Gateway</span>
                <span className="text-primary">100%</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Notifications</CardTitle>
              <CardDescription>Latest system alerts</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentNotifications.map((notification) => (
                <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="flex-1 space-y-1">
                    <p className="text-sm">{notification.message}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                  <Badge variant={notification.type === "debt" ? "destructive" : "secondary"} className="text-xs">
                    {notification.type.replace("_", " ")}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button className="h-20 flex-col gap-2">
              <Users className="h-5 w-5" />
              <span>Add Student</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <Store className="h-5 w-5" />
              <span>Register Vendor</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" onClick={handleExportReports}>
              <Download className="h-5 w-5" />
              <span>Export Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <AlertTriangle className="h-5 w-5" />
              <span>Review Debts</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
