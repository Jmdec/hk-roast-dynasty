"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FormData {
  name: string
  email: string
  userId?: number
  eventType: string
  guests: number
  preferredDate: string
  preferredTime: string
  venueArea: string
}

interface User {
  id: number
  name: string
  email: string
}

interface EventBookingFormProps {
  onSuccess?: () => void
  user?: User | null
}

export default function EventBookingForm({ onSuccess, user: initialUser }: EventBookingFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    userId: undefined,
    eventType: "",
    guests: 0,
    preferredDate: "",
    preferredTime: "",
    venueArea: "",
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [user, setUser] = useState<User | null>(initialUser || null)

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser)
      return
    }

    const userData = localStorage.getItem("user_data")
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
      } catch (error) {
        console.error("Error parsing user data:", error)
      }
    }
  }, [initialUser])

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        userId: user.id,
      }))
    }
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? Number.parseInt(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage("")
    setLoading(true)

    try {
      const token = localStorage.getItem("auth_token")
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      }

      if (token) {
        headers["Authorization"] = `Bearer ${token}`
      }

      const response = await fetch("/api/events", {
        method: "POST",
        headers,
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to book event")
      }

      setMessage("Event booked successfully!")

      setFormData({
        name: user?.name || "",
        email: user?.email || "",
        userId: user?.id,
        eventType: "",
        guests: 0,
        preferredDate: "",
        preferredTime: "",
        venueArea: "",
      })

      setTimeout(() => {
        onSuccess?.()
      }, 1500)
    } catch (error) {
      setMessage("Error booking event. Please try again.")
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const isLoggedIn = !!user

  return (
    <div className="w-full max-h-[90vh] overflow-y-auto">
      <Card className="bg-white border-2 border-[#000000]/20 shadow-lg">
        <div className="p-4 md:p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border-b border-[#000000]/20 pb-2">
              <h2 className="text-lg font-bold text-white">Contact Information</h2>
              {isLoggedIn && (
                <p className="text-xs text-white mt-1">
                  Booking as: <span className="font-semibold text-[#000000]">{user.name}</span>
                </p>
              )}
              {!isLoggedIn && <p className="text-xs text-white mt-1">Not logged in - booking as guest</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white font-semibold text-sm">
                  Full Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  disabled={isLoggedIn}
                  className={`border-2 border-[#000000]/30 focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] py-2 px-3 font-semibold text-sm rounded-lg hover:border-[#000000]/50 transition-all ${
                    isLoggedIn ? "bg-neutral-100 cursor-not-allowed" : "bg-white"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white font-semibold text-sm">
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                  disabled={isLoggedIn}
                  className={`border-2 border-[#000000]/30 focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] py-2 px-3 font-semibold text-sm rounded-lg hover:border-[#000000]/50 transition-all ${
                    isLoggedIn ? "bg-neutral-100 cursor-not-allowed" : "bg-white"
                  }`}
                />
              </div>
            </div>

            <div className="border-b border-[#000000]/20 pb-2 pt-2">
              <h2 className="text-lg font-bold text-white">Event Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eventType" className="text-white font-semibold text-sm">
                  Event Type
                </Label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border-2 border-[#000000]/30 rounded-lg bg-white text-neutral-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] transition-all hover:border-[#000000]/50"
                >
                  <option value="">Select an event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="conference">Conference</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="guests" className="text-white font-semibold text-sm">
                  Number of Guests
                </Label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border-2 border-[#000000]/30 rounded-lg bg-white text-neutral-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] transition-all hover:border-[#000000]/50"
                >
                  <option value="">Select number of guests</option>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border-b border-[#000000]/20 pb-2 pt-2">
              <h2 className="text-lg font-bold text-white">Date & Time</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="preferredDate" className="text-white font-semibold text-sm">
                  Preferred Date
                </Label>
                <Input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="border-2 border-[#000000]/30 focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] py-2 px-3 font-semibold text-sm rounded-lg hover:border-[#000000]/50 transition-all bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredTime" className="text-white font-semibold text-sm">
                  Preferred Time
                </Label>
                <Input
                  id="preferredTime"
                  name="preferredTime"
                  type="time"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  required
                  style={{ position: "relative", zIndex: 9999 }}
                  className="border-2 border-[#000000]/30 focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] py-2 px-3 font-semibold text-sm rounded-lg hover:border-[#000000]/50 transition-all bg-white"
                />
              </div>
            </div>

            <div className="border-b border-[#000000]/20 pb-2 pt-2">
              <h2 className="text-lg font-bold text-white">Venue</h2>
            </div>

            <div className="space-y-2">
              <Label htmlFor="venueArea" className="text-white font-semibold text-sm">
                Venue Area (Inside Restaurant)
              </Label>
              <select
                id="venueArea"
                name="venueArea"
                value={formData.venueArea}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border-2 border-[#000000]/30 rounded-lg bg-white text-neutral-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#000000]/30 focus:border-[#000000] transition-all hover:border-[#000000]/50"
              >
                <option value="">Select a venue area</option>
                <option value="vip_area">VIP AREA</option>
                <option value="main_hall">Main Hall</option>
                <option value="private_room">Private Room</option>
              </select>
            </div>

            {message && (
              <div
                className={`p-3 rounded-lg text-center font-bold text-sm border-2 ${
                  message.includes("successfully")
                    ? "bg-green-100 text-green-800 border-green-300"
                    : "bg-neutral-200 text-neutral-700 border-neutral-300"
                }`}
              >
                {message}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#000000] to-[#292929] hover:from-[#6b6b6b] hover:to-[#343434] text-white font-bold py-2 px-4 rounded-lg text-sm transition-all shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Booking..." : "Book Event"}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
