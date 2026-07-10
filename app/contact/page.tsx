"use client";
import { useState } from "react";

// Define TimeSlot type
interface TimeSlot {
  id: string;
  time: string;
  hour: number;
  available: boolean;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  // Generate time slots directly in state initializer
  const [timeSlots] = useState<TimeSlot[]>(() => {
    const slots: TimeSlot[] = [];
    for (let hour = 8; hour <= 21; hour++) {
      const ampm = hour >= 12 ? "PM" : "AM";
      const displayHour = hour > 12 ? hour - 12 : hour;
      slots.push({
        id: `slot-${hour}`,
        time: `${displayHour}:00 ${ampm}`,
        hour: hour,
        available: true,
      });
    }
    return slots;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = [
      `*New Appointment Request*`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Preferred Date: ${date || "Not specified"}`,
      `Preferred Time: ${time || "Any time"}`,
      `Reason: ${reason || "Not specified"}`,
    ].join("%0a");

    const waNumber = "27744366329";
    const waUrl = `https://wa.me/${waNumber}?text=${message}`;

    window.open(waUrl, "_blank");
    alert("Opening WhatsApp with your request. Please review and send the message!");

    setName("");
    setPhone("");
    setEmail("");
    setDate("");
    setTime("");
    setReason("");
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-blue-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
          <span className="text-[#0A66C2] font-semibold tracking-wider uppercase">Get in Touch</span>
          <h1 className="heading-serif text-4xl md:text-5xl font-bold text-[#1A2A3A] mt-4">
            Book an Appointment or Contact Us
          </h1>
          <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
            We&apos;re here to help. Same-day appointments often available. Reach us via phone, WhatsApp, email or visit us in Sunnyside, Pretoria.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-gray-50 rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100">
            <h2 className="heading-serif text-2xl md:text-3xl font-bold text-[#1A2A3A] mb-6 text-center lg:text-left">
              Request an Appointment
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4" suppressHydrationWarning>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30"
                    suppressHydrationWarning
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone / Mobile *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="068 285 2438"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30"
                    suppressHydrationWarning
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="yourname@example.com"
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30"
                  suppressHydrationWarning
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Select Date</label>
                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30"
                  suppressHydrationWarning
                />
              </div>

              {date && (
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Select Time Slot</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => slot.available && setTime(slot.time)}
                        disabled={!slot.available}
                        className={`py-2 px-2 rounded-xl text-xs font-medium transition ${
                          time === slot.time
                            ? "bg-[#0A66C2] text-white"
                            : slot.available
                            ? "bg-green-100 text-gray-700 hover:bg-green-200 hover:scale-105"
                            : "bg-red-100 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-green-100 border border-green-200 rounded inline-block"></span>
                      Available
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-red-100 border border-red-200 rounded inline-block"></span>
                      Booked
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-[#0A66C2] rounded inline-block"></span>
                      Selected
                    </span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-gray-700 font-medium mb-2">Reason for Visit (optional)</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  placeholder="e.g. Annual check-up, flu symptoms, diabetes follow-up, vaccination..."
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A66C2]/30"
                  suppressHydrationWarning
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-bold hover:bg-[#1ebe5c] transition shadow-lg flex items-center justify-center gap-3"
              >
                <i className="fa-brands fa-whatsapp text-xl"></i>
                Send Request via WhatsApp
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-4">
              You&apos;ll be taken to WhatsApp to review &amp; send the message. We&apos;ll reply as soon as possible.
            </p>
          </div>

          {/* Right side – with Font Awesome icons */}
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <a
                href="https://wa.me/27744366329?text=Hi%20Dr.%20Makasi%20Practice%2C%20I'd%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener"
                className="bg-green-50 hover:bg-green-100 border border-green-200 rounded-2xl p-4 text-center transition shadow-md flex flex-col items-center gap-2"
              >
                <i className="fa-brands fa-whatsapp text-3xl text-[#25D366]"></i>
                <div>
                  <div className="font-semibold text-sm">WhatsApp</div>
                  <div className="text-xs text-gray-600">074 436 6329</div>
                </div>
              </a>

              <a
                href="tel:+27682852438"
                className="bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-2xl p-4 text-center transition shadow-md flex flex-col items-center gap-2"
              >
                <i className="fa-solid fa-phone-volume text-3xl text-[#0A66C2]"></i>
                <div>
                  <div className="font-semibold text-sm">Call Us</div>
                  <div className="text-xs text-gray-600">068 285 2438</div>
                </div>
              </a>

              <a
                href="mailto:info@geekcraftlabs.com"
                className="bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-2xl p-4 text-center transition shadow-md flex flex-col items-center gap-2"
              >
                <i className="fa-solid fa-envelope text-3xl text-purple-600"></i>
                <div>
                  <div className="font-semibold text-sm">Email</div>
                  <div className="text-xs text-gray-600 break-all">info@...</div>
                </div>
              </a>
            </div>

            <div className="bg-gray-50 rounded-3xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                <i className="fa-solid fa-location-dot text-2xl text-[#10B981]"></i>
                Our Location
              </h3>
              <p className="text-gray-700 mb-2">68 Villa Street</p>
              <p className="text-gray-700 mb-4">Sunnyside, Pretoria, 0002</p>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Hours:</strong></p>
                <p>Mon–Fri: 08:00 – 17:30</p>
                <p>Saturday: 08:00 – 13:00</p>
                <p>Sunday &amp; Public holidays: Closed</p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.485927458857!2d28.2179704!3d-25.754508599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9561920c7bbd3f%3A0x7b2db937435a6201!2s68%20Villa%20St%2C%20Sunnyside%2C%20Pretoria%2C%200002!5e0!3m2!1sen!2sza!4v1774174509636!5m2!1sen!2sza"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                suppressHydrationWarning
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}