"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { User, Store, Lock, Bell, Save } from "lucide-react"

export function VendorProfile() {
  const [profile, setProfile] = useState({
    name: "Maria Rodriguez",
    email: "maria@schoolcafeteria.edu",
    phone: "+1 (555) 123-4567",
    storeName: "Main Cafeteria",
    storeLocation: "Building A, Ground Floor",
    notifications: {
      lowBalance: true,
      dailyReport: true,
      systemUpdates: false,
    },
  })

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  })

  const handleSaveProfile = () => {
    // Save profile logic
    console.log("[v0] Saving profile:", profile)
  }

  const handleChangePassword = () => {
    // Change password logic
    console.log("[v0] Changing password")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-sans">Profile Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
            <Button onClick={handleSaveProfile} className="w-full bg-orange-500 hover:bg-orange-600 gap-2">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Store Information */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center gap-2">
              <Store className="w-5 h-5" />
              Store Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={profile.storeName}
                onChange={(e) => setProfile({ ...profile, storeName: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="storeLocation">Location</Label>
              <Input
                id="storeLocation"
                value={profile.storeLocation}
                onChange={(e) => setProfile({ ...profile, storeLocation: e.target.value })}
              />
            </div>
            <div className="pt-4">
              <div className="flex items-center justify-center p-6 bg-orange-50 rounded-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-xl">M</span>
                  </div>
                  <p className="font-medium text-gray-900">{profile.name}</p>
                  <p className="text-sm text-gray-600">{profile.storeName}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              />
            </div>
            <Button
              onClick={handleChangePassword}
              variant="outline"
              className="w-full bg-transparent"
              disabled={!passwords.current || !passwords.new || passwords.new !== passwords.confirm}
            >
              Update Password
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Low Balance Alerts</p>
                <p className="text-sm text-gray-600">Get notified when students have low balances</p>
              </div>
              <Switch
                checked={profile.notifications.lowBalance}
                onCheckedChange={(checked) =>
                  setProfile({
                    ...profile,
                    notifications: { ...profile.notifications, lowBalance: checked },
                  })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Daily Reports</p>
                <p className="text-sm text-gray-600">Receive daily sales and transaction summaries</p>
              </div>
              <Switch
                checked={profile.notifications.dailyReport}
                onCheckedChange={(checked) =>
                  setProfile({
                    ...profile,
                    notifications: { ...profile.notifications, dailyReport: checked },
                  })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">System Updates</p>
                <p className="text-sm text-gray-600">Get notified about system maintenance and updates</p>
              </div>
              <Switch
                checked={profile.notifications.systemUpdates}
                onCheckedChange={(checked) =>
                  setProfile({
                    ...profile,
                    notifications: { ...profile.notifications, systemUpdates: checked },
                  })
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
