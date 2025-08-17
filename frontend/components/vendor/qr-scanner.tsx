"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { QrCode, User, DollarSign, CheckCircle, AlertTriangle, Camera, Keyboard, StopCircle } from "lucide-react"

interface Student {
  id: string
  name: string
  grade: string
  balance: number
  cardId: string
  photo: string
  status: "active" | "low_balance" | "blocked"
}

const mockStudent: Student = {
  id: "1",
  name: "Emma Johnson",
  grade: "8th Grade",
  balance: 6300, // ₦6,300 (15.75 * 400)
  cardId: "SC001",
  photo: "/child-emma.png",
  status: "active",
}

export function QRScanner() {
  const [scanMode, setScanMode] = useState<"camera" | "manual">("camera")
  const [scannedStudent, setScannedStudent] = useState<Student | null>(null)
  const [amount, setAmount] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const startCamera = async () => {
    try {
      console.log("[v0] Starting camera for QR scanning...")
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment", // Use back camera if available
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        videoRef.current.play()
      }

      setStream(mediaStream)
      setIsScanning(true)

      // Start scanning for QR codes
      scanForQRCode()
    } catch (error) {
      console.error("[v0] Camera access denied or not available:", error)
      // Fallback to mock scanning
      handleMockScan()
    }
  }

  const stopCamera = () => {
    console.log("[v0] Stopping camera...")
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
    setIsScanning(false)
  }

  const scanForQRCode = () => {
    // Simple QR detection simulation - in real implementation, use a QR library like jsQR
    const interval = setInterval(() => {
      if (!isScanning) {
        clearInterval(interval)
        return
      }

      // Mock QR detection after 3 seconds
      setTimeout(() => {
        if (isScanning) {
          console.log("[v0] QR Code detected: SC001")
          setScannedStudent(mockStudent)
          stopCamera()
          clearInterval(interval)
        }
      }, 3000)
    }, 100)
  }

  const handleMockScan = () => {
    console.log("[v0] Using mock QR scan...")
    setIsScanning(true)
    setTimeout(() => {
      setScannedStudent(mockStudent)
      setIsScanning(false)
    }, 2000)
  }

  const handleScan = () => {
    if (isScanning) {
      stopCamera()
    } else {
      startCamera()
    }
  }

  const handleManualEntry = (cardId: string) => {
    console.log("[v0] Manual card lookup:", cardId)
    if (cardId === "SC001") {
      setScannedStudent(mockStudent)
    }
  }

  const processPayment = async () => {
    setIsProcessing(true)
    console.log("[v0] Processing payment:", {
      student: scannedStudent?.name,
      amount: `₦${Number(amount).toLocaleString()}`,
    })

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)

    // Reset for next transaction
    setScannedStudent(null)
    setAmount("")
  }

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [stream])

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 font-sans">QR Scanner</h1>
        <p className="text-gray-600 mt-2">Scan student cards for quick payments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Section */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans">Scan Student Card</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={scanMode === "camera" ? "default" : "outline"}
                size="sm"
                onClick={() => setScanMode("camera")}
                className="gap-2"
              >
                <Camera className="w-4 h-4" />
                Camera
              </Button>
              <Button
                variant={scanMode === "manual" ? "default" : "outline"}
                size="sm"
                onClick={() => setScanMode("manual")}
                className="gap-2"
              >
                <Keyboard className="w-4 h-4" />
                Manual
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {scanMode === "camera" ? (
              <div className="space-y-4">
                <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 relative overflow-hidden">
                  {isScanning ? (
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover rounded-lg"
                      autoPlay
                      playsInline
                      muted
                    />
                  ) : (
                    <div className="text-center">
                      <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Position QR code in frame</p>
                    </div>
                  )}
                  {/* Hidden canvas for QR processing */}
                  <canvas ref={canvasRef} className="hidden" />
                </div>
                <Button
                  onClick={handleScan}
                  className={`w-full ${isScanning ? "bg-red-500 hover:bg-red-600" : "bg-orange-500 hover:bg-orange-600"}`}
                  disabled={isProcessing}
                >
                  {isScanning ? (
                    <>
                      <StopCircle className="w-4 h-4 mr-2" />
                      Stop Scanning
                    </>
                  ) : (
                    <>
                      <Camera className="w-4 h-4 mr-2" />
                      Start Scanning
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Enter Card ID</label>
                  <Input
                    placeholder="e.g., SC001"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleManualEntry((e.target as HTMLInputElement).value)
                      }
                    }}
                  />
                </div>
                <Button onClick={() => handleManualEntry("SC001")} className="w-full bg-orange-500 hover:bg-orange-600">
                  Look Up Student
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Student Info & Payment */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans">Student Information</CardTitle>
          </CardHeader>
          <CardContent>
            {scannedStudent ? (
              <div className="space-y-6">
                {/* Student Details */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <img
                    src={scannedStudent.photo || "/placeholder.svg"}
                    alt={scannedStudent.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{scannedStudent.name}</h3>
                    <p className="text-gray-600">{scannedStudent.grade}</p>
                    <p className="text-sm text-gray-500">Card: {scannedStudent.cardId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-emerald-600">₦{scannedStudent.balance.toLocaleString()}</p>
                    <Badge variant={scannedStudent.status === "active" ? "default" : "destructive"}>
                      {scannedStudent.status === "active" ? "Active" : "Low Balance"}
                    </Badge>
                  </div>
                </div>

                {/* Payment Form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Amount</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        type="number"
                        step="100"
                        placeholder="0"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {["2000", "4000", "6000"].map((preset) => (
                      <Button key={preset} variant="outline" size="sm" onClick={() => setAmount(preset)}>
                        ₦{Number(preset).toLocaleString()}
                      </Button>
                    ))}
                  </div>

                  <Button
                    onClick={processPayment}
                    disabled={!amount || isProcessing || Number.parseFloat(amount) > scannedStudent.balance}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 gap-2"
                    size="lg"
                  >
                    {isProcessing ? (
                      <>Processing...</>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        Process Payment
                      </>
                    )}
                  </Button>

                  {Number.parseFloat(amount) > scannedStudent.balance && (
                    <div className="flex items-center gap-2 text-orange-600 text-sm">
                      <AlertTriangle className="w-4 h-4" />
                      Insufficient balance
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Scan a student card to get started</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
