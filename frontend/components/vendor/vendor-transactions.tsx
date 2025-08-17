"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Download, CheckCircle, Clock, AlertCircle } from "lucide-react"

const transactions = [
  {
    id: "TXN001",
    student: "Emma Johnson",
    cardId: "SC001",
    amount: 8.5,
    timestamp: "2024-01-15 12:34:56",
    status: "completed",
    items: ["Lunch Combo", "Apple Juice"],
  },
  {
    id: "TXN002",
    student: "Alex Chen",
    cardId: "SC002",
    amount: 12.25,
    timestamp: "2024-01-15 12:30:22",
    status: "completed",
    items: ["Pizza Slice", "Salad", "Water"],
  },
  {
    id: "TXN003",
    student: "Sarah Wilson",
    cardId: "SC003",
    amount: 6.75,
    timestamp: "2024-01-15 12:28:15",
    status: "completed",
    items: ["Sandwich", "Chips"],
  },
  {
    id: "TXN004",
    student: "Mike Davis",
    cardId: "SC004",
    amount: 15.0,
    timestamp: "2024-01-15 12:25:43",
    status: "pending",
    items: ["Daily Special", "Dessert", "Drink"],
  },
  {
    id: "TXN005",
    student: "Lisa Brown",
    cardId: "SC005",
    amount: 4.5,
    timestamp: "2024-01-15 12:22:18",
    status: "failed",
    items: ["Snack Pack"],
  },
]

export function VendorTransactions() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "completed" | "pending" | "failed">("all")

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.cardId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-orange-500" />
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="default" className="bg-emerald-100 text-emerald-800">
            Completed
          </Badge>
        )
      case "pending":
        return (
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            Pending
          </Badge>
        )
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-sans">Transaction History</h1>
          <p className="text-gray-600 mt-2">View and manage all payment transactions</p>
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by student name, card ID, or transaction ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={statusFilter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("all")}
              >
                All
              </Button>
              <Button
                variant={statusFilter === "completed" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("completed")}
              >
                Completed
              </Button>
              <Button
                variant={statusFilter === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("pending")}
              >
                Pending
              </Button>
              <Button
                variant={statusFilter === "failed" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("failed")}
              >
                Failed
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions List */}
      <Card>
        <CardHeader>
          <CardTitle className="font-sans">Recent Transactions ({filteredTransactions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(transaction.status)}
                    <div>
                      <h3 className="font-semibold text-gray-900">{transaction.student}</h3>
                      <p className="text-sm text-gray-500">
                        {transaction.id} • Card: {transaction.cardId}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">${transaction.amount}</p>
                    {getStatusBadge(transaction.status)}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-gray-600">Items: {transaction.items.join(", ")}</p>
                  </div>
                  <p className="text-gray-500">{transaction.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
