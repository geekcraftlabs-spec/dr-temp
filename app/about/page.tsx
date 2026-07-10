import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-blue-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
          <span className="text-[#0A66C2] font-semibold tracking-wider uppercase">Meet Your Doctor</span>
          <h1 className="heading-serif text-4xl md:text-5xl font-bold text-[#1A2A3A] mt-4">
            Dr. Takunda John Makasi
          </h1>
          <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
            Compassionate General Practitioner with over 12 years of dedicated service to families in Pretoria.
          </p>
        </div>
      </section>

      {/* Bio */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src="/images/doctor image.jpg"
              alt="Dr. Takunda John Makasi"
              width={500}
              height={500}
              className="rounded-3xl shadow-2xl w-full object-cover object-[center_30%]"
            />
            <div className="absolute -bottom-4 -right-4 bg-[#10B981] text-white px-6 py-3 rounded-xl font-semibold shadow-lg">
              12+ Years Experience
            </div>
          </div>
          <div>
            <h2 className="heading-serif text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-6">
              Caring for Families with Expertise &amp; Heart
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Dr. Takunda John Makasi is a dedicated General Practitioner committed to providing high-quality, patient-centered care to individuals and families across all ages. With more than 12 years of clinical experience in Pretoria, he focuses on <strong>preventive family medicine</strong> and <strong>chronic disease management</strong>.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Dr. Makasi believes in building long-term relationships with his patients, listening attentively, and creating personalized care plans that consider physical, emotional, and social well-being.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="border-l-4 border-[#0A66C2] pl-6">
                <div className="font-semibold text-xl">MBChB</div>
                <div className="text-gray-600 text-sm">University of Zimbabwe / SA accredited</div>
              </div>
              <div className="border-l-4 border-[#0A66C2] pl-6">
                <div className="font-semibold text-xl">HPCSA Registered</div>
                <div className="text-gray-600 text-sm">MP [Reg Number]</div>
              </div>
              <div className="border-l-4 border-[#0A66C2] pl-6">
                <div className="font-semibold text-xl">FCFP(SA)</div>
                <div className="text-gray-600 text-sm">Family Physicians of SA</div>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#0A66C2] text-white px-8 py-3.5 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Book an Appointment Today →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Dr. Makasi? – NEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="bg-white rounded-3xl p-8 shadow-md border border-blue-100/30">
          <h2 className="heading-serif text-3xl font-bold text-[#1A2A3A] text-center mb-8">
            Why Dr. Makasi?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold text-[#1A2A3A] mb-2">Trusted by Families</h3>
              <p className="text-gray-600 text-sm">Thousands of families in Pretoria have chosen Dr. Makasi for his compassionate, evidence-based care.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-semibold text-[#1A2A3A] mb-2">Same-Day Appointments</h3>
              <p className="text-gray-600 text-sm">We prioritise your health – no more waiting weeks to see a doctor. Same-day care available.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-semibold text-[#1A2A3A] mb-2">Comprehensive Care</h3>
              <p className="text-gray-600 text-sm">From prevention to chronic conditions, we provide lifelong care for your whole family.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values – unchanged */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-12">
            Our Philosophy of Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-md border border-blue-100/30 text-center">
              <div className="text-5xl mb-4 text-[#10B981]">❤️</div>
              <h3 className="text-2xl font-semibold mb-3">Patient-Centered</h3>
              <p className="text-gray-600">Your needs, values, and preferences guide every decision we make together.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-md border border-blue-100/30 text-center">
              <div className="text-5xl mb-4 text-[#0A66C2]">🛡️</div>
              <h3 className="text-2xl font-semibold mb-3">Preventive Focus</h3>
              <p className="text-gray-600">We emphasize early detection, healthy lifestyles, and vaccinations to keep illness at bay.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-md border border-blue-100/30 text-center">
              <div className="text-5xl mb-4 text-[#10B981]">📈</div>
              <h3 className="text-2xl font-semibold mb-3">Chronic Care Excellence</h3>
              <p className="text-gray-600">Ongoing support for diabetes, hypertension, asthma, and other long-term conditions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial – NEW */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="bg-[#0A66C2] rounded-3xl p-8 md:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <p className="text-2xl italic text-white/90">
              &ldquo;Dr. Makasi is an exceptional doctor. He takes the time to listen, explains everything clearly, and genuinely cares about his patients. I&apos;ve been with him for 8 years and wouldn&apos;t trust anyone else with my family&apos;s health.&rdquo;
            </p>
            <div className="mt-6">
              <p className="font-semibold text-lg">— Tshidi M.</p>
              <p className="text-white/60 text-sm">Patient since 2018</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 md:pb-16">
        <div className="bg-white rounded-3xl p-8 md:p-12 text-center border border-blue-100/30">
          <h2 className="heading-serif text-2xl md:text-3xl font-bold text-[#1A2A3A] mb-4">
            Ready to Experience Personalized Care?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Join the many families in Pretoria who trust Dr. Takunda John Makasi with their health.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#0A66C2] text-white px-8 py-3.5 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            📅 Book Your Visit Now
          </Link>
        </div>
      </section>
    </div>
  );
}