import EventBookingForm from "@/components/event-booking-form"

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-neutral-800">
      <div className="bg-neutral-900 text-white py-12 border-b-4 border-neutral-700">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-2">Book Your Event</h1>
          <p className="text-neutral-300 text-lg">Reserve your perfect venue at our restaurant</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <EventBookingForm />
      </div>
    </main>
  )
}
