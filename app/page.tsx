import Link from "next/link";

export default function HomePage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/doctor image.jpg"
          alt="Dr. Takunda John Makasi"
          className="absolute inset-0 w-full h-full object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 bg-[#0A66C2]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-5 py-2 rounded-full backdrop-blur-sm">
                <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
                Accepting New Patients
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-tight mt-6">
                Your Trusted
                <br />
                <span className="text-[#2DD4BF]">Family Doctor</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl mt-6 max-w-lg leading-relaxed">
                Compassionate, patient-centered care for the whole family – with same-day appointments and 12+ years of experience in Pretoria.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/appointment" className="bg-white text-[#0A66C2] px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition shadow-xl text-base">
                  📅 Book Now
                </Link>
                <Link href="/about" className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition text-base">
                  About Dr. Makasi
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-6 mt-8 text-sm text-white/60">
                <span className="flex items-center gap-2">✅ HPCSA Registered</span>
                <span className="w-px h-4 bg-white/20"></span>
                <span className="flex items-center gap-2">🏥 12+ Years</span>
                <span className="w-px h-4 bg-white/20"></span>
                <span className="flex items-center gap-2">📋 Same-Day Care</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-5 max-w-sm mx-auto lg:mx-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
                <p className="text-3xl md:text-4xl font-bold text-[#2DD4BF]">12+</p>
                <p className="text-white/60 text-sm mt-1">Years Experience</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
                <p className="text-3xl md:text-4xl font-bold text-[#2DD4BF]">5000+</p>
                <p className="text-white/60 text-sm mt-1">Patients Treated</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
                <p className="text-3xl md:text-4xl font-bold text-[#2DD4BF]">4.9</p>
                <p className="text-white/60 text-sm mt-1">⭐ Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <span className="text-[#0A66C2] font-semibold text-sm tracking-widest uppercase">Services</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A2A3A] mt-2">
              Comprehensive Family Care
            </h2>
            <div className="w-16 h-0.5 bg-[#0A66C2] mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-lg">
              From prevention to treatment – we provide evidence-based care for every stage of life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "🩺", name: "Check-ups & Screenings", desc: "Annual physicals, blood work & lifestyle advice" },
              { icon: "💉", name: "Vaccinations", desc: "Flu shots, travel vaccines & childhood immunisations" },
              { icon: "❤️", name: "Chronic Disease Care", desc: "Diabetes, hypertension, asthma & more" },
              { icon: "🏥", name: "Acute Care", desc: "Same-day care for colds, flu & minor injuries" },
              { icon: "👩‍⚕️", name: "Women's & Men's Health", desc: "Pap smears, prostate checks & contraception" },
              { icon: "🔬", name: "Minor Procedures", desc: "ECG, wound care, joint injections & more" },
            ].map((service) => (
              <div
                key={service.name}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-[#0A66C2]/30 hover:shadow-lg transition group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-[#1A2A3A]">{service.name}</h3>
                <p className="text-gray-500 mt-2">{service.desc}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-[#0A66C2] font-medium text-sm mt-4 opacity-0 group-hover:opacity-100 transition"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="text-[#0A66C2] font-semibold hover:underline inline-flex items-center gap-1 text-lg"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US – FIXED IMAGE POSITION ===== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#0A66C2] font-semibold text-sm tracking-widest uppercase">Why Choose Us</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A2A3A] mt-2">
                Care You Can Trust,
                <br />
                <span className="text-[#0A66C2]">Right in Your Neighbourhood</span>
              </h2>
              <div className="space-y-6 mt-8">
                <div className="flex gap-5">
                  <div className="w-8 h-8 bg-[#0A66C2]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#0A66C2] text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#1A2A3A]">12+ Years of Experience</h4>
                    <p className="text-gray-500">Trusted by thousands of families in Pretoria.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-8 h-8 bg-[#0A66C2]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#0A66C2] text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#1A2A3A]">Same-Day Appointments</h4>
                    <p className="text-gray-500">We prioritise your health – no long waits.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-8 h-8 bg-[#0A66C2]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#0A66C2] text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#1A2A3A]">Compassionate, Personalised Care</h4>
                    <p className="text-gray-500">We listen, explain clearly, and tailor plans to you.</p>
                  </div>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#0A66C2] font-semibold hover:underline mt-8 text-lg"
              >
                Meet Dr. Makasi →
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/doctor image.jpg"
                  alt="Dr. Makasi"
                  className="w-full h-full object-cover object-[center_30%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="bg-[#0A66C2] rounded-3xl p-12 md:p-16 text-center text-white">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Ready to Take the First Step?
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto mt-4 mb-8 text-lg">
              Book your appointment today and experience compassionate, professional care from a trusted family doctor in Pretoria.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/appointment"
                className="bg-white text-[#0A66C2] px-10 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition shadow-xl text-lg"
              >
                📅 Book Now
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white/30 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-white/10 transition text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}