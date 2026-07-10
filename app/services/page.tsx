import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  const services = [
    {
      title: "Preventive Check-ups & Screenings",
      icon: "🩺",
      desc: "Annual physicals, blood pressure, cholesterol, diabetes screening, cancer checks, and lifestyle advice.",
      image: "Check Ups.jpg",
      link: "/contact",
    },
    {
      title: "Vaccinations & Immunizations",
      icon: "💉",
      desc: "Routine childhood vaccines, flu shots, travel vaccines, boosters, and yellow fever certification.",
      image: "Vaccination.jpg",
      link: "/contact",
    },
    {
      title: "Chronic Disease Management",
      icon: "❤️",
      desc: "Ongoing care for diabetes, hypertension, asthma, arthritis, thyroid issues, and more.",
      image: "Chronic.jpg",
      link: "/contact",
    },
    {
      title: "Acute Illness & Minor Injuries",
      icon: "🏥",
      desc: "Same-day care for colds, flu, infections, sprains, cuts, rashes, and other sudden health concerns.",
      image: "accute.jpg", // Reverted – you can replace this file
      link: "/contact",
    },
    {
      title: "Women's & Men's Health",
      icon: "👩‍⚕️",
      desc: "Pap smears, contraception, menopause, prostate checks, erectile dysfunction, and family planning.",
      image: "Gyna.jpg",
      link: "/contact",
    },
    {
      title: "Minor Procedures & Tests",
      icon: "🔬",
      desc: "ECG, spirometry, wound suturing, joint injections, mole removal, ear syringing, and in-room testing.",
      image: "surgey.jpg",
      link: "/contact",
    },
  ];

  return (
    <div className="pt-20">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-blue-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
          <span className="text-[#0A66C2] font-semibold tracking-wider uppercase">Comprehensive Family Care</span>
          <h1 className="heading-serif text-4xl md:text-5xl font-bold text-[#1A2A3A] mt-4">
            Our Medical Services
          </h1>
          <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
            Evidence-based, patient-centered care for every stage of life — from prevention to treatment and ongoing support.
          </p>
        </div>
      </section>

      {/* ===== SERVICES LIST – ALTERNATING LAYOUT ===== */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-16">
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Decorative corner accent */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#0A66C2]/10 rounded-tl-3xl pointer-events-none hidden md:block" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#0A66C2]/10 rounded-br-3xl pointer-events-none hidden md:block" />

            <div className="order-2 md:order-1">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h2 className="heading-serif text-2xl md:text-3xl font-bold text-[#1A2A3A] mb-4">
                {service.title}
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">{service.desc}</p>
              <Link
                href={service.link}
                className="inline-flex items-center gap-3 bg-[#0A66C2] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg"
              >
                Book Now →
              </Link>
            </div>
            <div
              className={`order-1 md:order-2 relative w-full aspect-4/3 rounded-3xl overflow-hidden shadow-2xl ${
                index % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              <Image
                src={`/images/${service.image}`}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        ))}

        {/* ===== FINAL CTA ===== */}
        <div className="text-center pt-8 border-t border-gray-200">
          <h3 className="heading-serif text-2xl md:text-3xl font-bold text-[#1A2A3A] mb-4">
            Ready to Take Care of Your Health?
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            From routine prevention to specialised care — we&apos;re here for you and your family.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#0A66C2] text-white px-8 py-3.5 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            Book Your Appointment Now 📅
          </Link>
        </div>
      </section>
    </div>
  );
}