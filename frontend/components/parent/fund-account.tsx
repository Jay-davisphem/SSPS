"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { CreditCard, Banknote, Smartphone, Shield, DollarSign, Clock, CheckCircle, AlertCircle } from "lucide-react"

// Mock children data
const mockChildren = [
  {
    id: "1",
    name: "Emma Johnson",
    grade: "10th",
    balance: 10200, // ₦10,200 (25.5 * 400)
    avatar: "/child-emma.png",
  },
  {
    id: "2",
    name: "Liam Johnson",
    grade: "8th",
    balance: 3300, // ₦3,300 (8.25 * 400)
    avatar: "/child-liam.png",
  },
  {
    id: "3",
    name: "Sophia Johnson",
    grade: "12th",
    balance: 17100, // ₦17,100 (42.75 * 400)
    avatar: "/child-sophia.png",
  },
]

const quickAmounts = [4000, 8000, 20000, 40000] // ₦4,000, ₦8,000, ₦20,000, ₦40,000

const paymentMethods = [
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: CreditCard,
    description: "Instant transfer",
    fee: "Free",
  },
  {
    id: "bank",
    name: "Bank Transfer",
    icon: Banknote,
    description: "1-2 business days",
    fee: "Free",
  },
  {
    id: "paypal",
    name: "PayPal",
    icon: Smartphone,
    description: "Instant transfer",
    fee: "₦120 + 2.9%",
  },
]

export function FundAccount() {
  const [selectedChild, setSelectedChild] = useState("")
  const [amount, setAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [autoTopup, setAutoTopup] = useState(false)
  const [autoAmount, setAutoAmount] = useState("")
  const [autoThreshold, setAutoThreshold] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const { toast } = useToast()

  const selectedChildData = mockChildren.find((child) => child.id === selectedChild)

  const handleQuickAmount = (quickAmount: number) => {
    setAmount(quickAmount.toString())
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedChild || !amount || !paymentMethod) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)

    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false)
      toast({
        title: "Payment Successful",
        description: `₦${Number(amount).toLocaleString()} has been added to ${selectedChildData?.name}'s account`,
      })

      // Reset form
      setAmount("")
      setPaymentMethod("")
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">Fund Account</h1>
        <p className="text-muted-foreground">Add money to your children's accounts</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Funding Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add Funds</CardTitle>
              <CardDescription>Select a child and amount to add to their account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Child Selection */}
                <div className="space-y-3">
                  <Label>Select Child</Label>
                  <div className="grid gap-3">
                    {mockChildren.map((child) => (
                      <div
                        key={child.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedChild === child.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
                        }`}
                        onClick={() => setSelectedChild(child.id)}
                      >
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={child.avatar || "/placeholder.svg"} alt={child.name} />
                          <AvatarFallback>
                            {child.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="font-medium">{child.name}</div>
                          <div className="text-sm text-muted-foreground">{child.grade} Grade</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-primary">₦{child.balance.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">Current Balance</div>
                        </div>
                        {child.balance < 4000 && (
                          <Badge variant="destructive" className="ml-2">
                            Low Balance
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amount Selection */}
                <div className="space-y-3">
                  <Label htmlFor="amount">Amount to Add</Label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {quickAmounts.map((quickAmount) => (
                      <Button
                        key={quickAmount}
                        type="button"
                        variant={amount === quickAmount.toString() ? "default" : "outline"}
                        onClick={() => handleQuickAmount(quickAmount)}
                        className="h-12"
                      >
                        ₦{quickAmount.toLocaleString()}
                      </Button>
                    ))}
                  </div>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-10"
                      min="400"
                      max="200000"
                      step="100"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">Minimum: ₦400 • Maximum: ₦200,000</p>
                </div>

                {/* Payment Method */}
                <div className="space-y-3">
                  <Label>Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                        <RadioGroupItem value={method.id} id={method.id} />
                        <div className="flex items-center gap-3 flex-1">
                          <method.icon className="h-5 w-5 text-muted-foreground" />
                          <div className="flex-1">
                            <Label htmlFor={method.id} className="font-medium cursor-pointer">
                              {method.name}
                            </Label>
                            <p className="text-sm text-muted-foreground">{method.description}</p>
                          </div>
                          <Badge variant="outline">{method.fee}</Badge>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Auto Top-up Settings */}
                <div className="space-y-4 p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="auto-topup" checked={autoTopup} onCheckedChange={(checked) => setAutoTopup(checked === true)} />
                    <Label htmlFor="auto-topup" className="font-medium">
                      Enable Auto Top-up
                    </Label>
                  </div>
                  {autoTopup && (
                    <div className="grid grid-cols-2 gap-4 ml-6">
                      <div className="space-y-2">
                        <Label htmlFor="auto-threshold">When balance falls below</Label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="auto-threshold"
                            type="number"
                            placeholder="4000"
                            value={autoThreshold}
                            onChange={(e) => setAutoThreshold(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="auto-amount">Add this amount</Label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="auto-amount"
                            type="number"
                            placeholder="8000"
                            value={autoAmount}
                            onChange={(e) => setAutoAmount(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full h-12" disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Clock className="mr-2 h-4 w-4 animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Add ₦{amount ? Number(amount).toLocaleString() : "0"} to Account
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedChildData ? (
                <>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={selectedChildData.avatar || "/placeholder.svg"} alt={selectedChildData.name} />
                      <AvatarFallback>
                        {selectedChildData.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{selectedChildData.name}</div>
                      <div className="text-sm text-muted-foreground">{selectedChildData.grade} Grade</div>
                    </div>
                  </div>
                  <div className="space-y-2 pt-2 border-t">
                    <div className="flex justify-between">
                      <span>Current Balance:</span>
                      <span className="font-medium">₦{selectedChildData.balance.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Amount to Add:</span>
                      <span className="font-medium text-primary">
                        ₦{amount ? Number(amount).toLocaleString() : "0"}
                      </span>
                    </div>
                    <div className="flex justify-between font-medium pt-2 border-t">
                      <span>New Balance:</span>
                      <span className="text-primary">
                        ₦{(selectedChildData.balance + Number.parseFloat(amount || "0")).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground text-center py-4">Select a child to see summary</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Security & Safety
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium">Secure Payments</div>
                  <div className="text-muted-foreground">256-bit SSL encryption</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium">Spending Limits</div>
                  <div className="text-muted-foreground">Set daily/weekly limits</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium">Real-time Alerts</div>
                  <div className="text-muted-foreground">Instant notifications</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">Having trouble with payments or need assistance?</p>
              <Button variant="outline" className="w-full bg-transparent">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
