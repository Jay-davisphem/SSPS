"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  CreditCard,
  ShoppingCart,
  Coffee,
  Book,
} from "lucide-react"

// Mock children data
const mockChildren = [
  {
    id: "1",
    name: "Emma Johnson",
    grade: "10th",
    balance: 10200, // ₦10,200 (25.5 * 400)
    weeklySpending: 7500, // ₦7,500 (18.75 * 400)
    status: "active",
    avatar: "/child-emma.png",
    lastTransaction: "Cafeteria - ₦1,800", // ₦1,800 (4.50 * 400)
    lastTransactionTime: "2 hours ago",
    weeklyLimit: 12000, // ₦12,000 (30.0 * 400)
  },
  {
    id: "2",
    name: "Liam Johnson",
    grade: "8th",
    balance: 3300, // ₦3,300 (8.25 * 400)
    weeklySpending: 9000, // ₦9,000 (22.5 * 400)
    status: "low_balance",
    avatar: "/child-liam.png",
    lastTransaction: "Bookstore - ₦5,196", // ₦5,196 (12.99 * 400)
    lastTransactionTime: "1 day ago",
    weeklyLimit: 10000, // ₦10,000 (25.0 * 400)
  },
  {
    id: "3",
    name: "Sophia Johnson",
    grade: "12th",
    balance: 17100, // ₦17,100 (42.75 * 400)
    weeklySpending: 6100, // ₦6,100 (15.25 * 400)
    status: "active",
    avatar: "/child-sophia.png",
    lastTransaction: "Snack Bar - ₦1,300", // ₦1,300 (3.25 * 400)
    lastTransactionTime: "3 hours ago",
    weeklyLimit: 14000, // ₦14,000 (35.0 * 400)
  },
]

// Mock recent activity
const recentActivity = [
  {
    id: "1",
    childName: "Emma",
    vendor: "School Cafeteria",
    amount: -1800, // ₦-1,800 (-4.5 * 400)
    time: "2 hours ago",
    icon: Coffee,
    type: "purchase",
  },
  {
    id: "2",
    childName: "Sophia",
    vendor: "Snack Bar",
    amount: -1300, // ₦-1,300 (-3.25 * 400)
    time: "3 hours ago",
    icon: ShoppingCart,
    type: "purchase",
  },
  {
    id: "3",
    childName: "Liam",
    vendor: "Campus Bookstore",
    amount: -5196, // ₦-5,196 (-12.99 * 400)
    time: "1 day ago",
    icon: Book,
    type: "purchase",
  },
  {
    id: "4",
    childName: "Emma",
    vendor: "Account Top-up",
    amount: +8000, // ₦+8,000 (+20.0 * 400)
    time: "2 days ago",
    icon: CreditCard,
    type: "topup",
  },
]

export function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState("")
  const [topupAmount, setTopupAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")

  const totalBalance = mockChildren.reduce((sum, child) => sum + child.balance, 0)
  const lowBalanceCount = mockChildren.filter((child) => child.balance < 4000).length // ₦4,000 (10 * 400)

  const handleQuickTopup = (childId: string, amount: number) => {
    // Mock topup functionality
    console.log(`[v0] Topping up ₦${amount.toLocaleString()} for child ${childId}`)
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold">Family Dashboard</h1>
          <p className="text-muted-foreground">Monitor your children's spending and manage their accounts</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Funds
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Funds to Account</DialogTitle>
              <DialogDescription>Top up your child's account balance</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="child">Select Child</Label>
                <Select value={selectedChild} onValueChange={setSelectedChild}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a child" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockChildren.map((child) => (
                      <SelectItem key={child.id} value={child.id}>
                        {child.name} - Current Balance: ₦{child.balance.toLocaleString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0"
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="payment">Payment Method</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full">Add Funds</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₦{totalBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all children</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Children</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockChildren.length}</div>
            <p className="text-xs text-muted-foreground">Active accounts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Balance Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{lowBalanceCount}</div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week's Spending</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₦{mockChildren.reduce((sum, child) => sum + child.weeklySpending, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-primary">+5% from last week</span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Children Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockChildren.map((child) => (
          <Card key={child.id} className="relative overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={child.avatar || "/placeholder.svg"} alt={child.name} />
                    <AvatarFallback>
                      {child.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{child.name}</CardTitle>
                    <CardDescription>{child.grade} Grade</CardDescription>
                  </div>
                </div>
                <Badge variant={child.status === "active" ? "default" : "destructive"}>
                  {child.status === "low_balance" ? "Low Balance" : "Active"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Current Balance</span>
                <span className={`text-lg font-bold ${child.balance < 4000 ? "text-orange-600" : "text-primary"}`}>
                  ₦{child.balance.toLocaleString()}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Weekly Spending</span>
                  <span>
                    ₦{child.weeklySpending.toLocaleString()} / ₦{child.weeklyLimit.toLocaleString()}
                  </span>
                </div>
                <Progress value={(child.weeklySpending / child.weeklyLimit) * 100} className="h-2" />
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{child.lastTransaction}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{child.lastTransactionTime}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1" onClick={() => handleQuickTopup(child.id, 4000)}>
                  +₦4,000
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => handleQuickTopup(child.id, 8000)}
                >
                  +₦8,000
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => handleQuickTopup(child.id, 20000)}
                >
                  +₦20,000
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest transactions across all children</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
                  <activity.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">
                      {activity.childName} - {activity.vendor}
                    </p>
                    <span className={`font-bold ${activity.amount > 0 ? "text-primary" : "text-foreground"}`}>
                      {activity.amount > 0 ? "+" : ""}₦{Math.abs(activity.amount).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
                <Badge variant={activity.type === "topup" ? "default" : "outline"}>
                  {activity.type === "topup" ? "Top-up" : "Purchase"}
                </Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button variant="outline">View All Transactions</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
