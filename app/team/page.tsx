import Link from "next/link";
import Image from "next/image";

export default function TeamPage() {
  const team = [
    {
      name: "Dr. Takunda John Makasi",
      role: "General Practitioner & Owner",
      image: "doctor image.jpg",
      bio: "With 12+ years of experience, Dr. Makasi is passionate about preventive family medicine and chronic disease management.",
      qualifications: "MBChB, HPCSA Registered, FCFP(SA)",
      languages: "English, Setswana, basic Afrikaans",
    },
    {
      name: "Sr. Lerato Mokoena",
      role: "Registered Nurse",
      image: "nurse.jpg",
      bio: "Sr. Lerato brings 8 years of clinical experience, specializing in patient education, wound care, vaccinations, and assisting with procedures.",
      qualifications: "Diploma in Nursing, SANC Registered",
      languages: "English, Zulu, Sesotho",
    },
    {
      name: "Ms. Nomsa Dlamini",
      role: "Practice Manager & Reception",
      image: "reception.jpg",
      bio: "Nomsa ensures smooth daily operations, friendly patient reception, appointment scheduling, and billing.",
      qualifications: "10+ years in medical administration",
      languages: "English, Zulu, Swati",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-blue-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
          <span className="text-[#0A66C2] font-semibold tracking-wider uppercase">Dedicated Team</span>
          <h1 className="heading-serif text-4xl md:text-5xl font-bold text-[#1A2A3A] mt-4">
            Meet Our Team
          </h1>
          <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
            Compassionate professionals committed to your health and well-being in Pretoria.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-blue-100/30 hover:border-[#0A66C2]/50 hover:shadow-xl transition hover:-translate-y-1"
            >
              <div className="relative w-full aspect-3/4">
                <Image
                  src={`/images/${member.image}`}
                  alt={member.name}
                  fill
                  className="object-cover object-[center_25%]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent py-6 px-4">
                  <h3 className="text-white text-xl font-bold">{member.name}</h3>
                  <p className="text-white/80 text-sm">{member.role}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-700 text-sm mb-4">{member.bio}</p>
                <ul className="text-gray-500 text-xs space-y-1">
                  <li><strong className="text-gray-700">Qualifications:</strong> {member.qualifications}</li>
                  <li><strong className="text-gray-700">Languages:</strong> {member.languages}</li>
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Divider + CTA */}
        <div className="text-center mt-12">
          <div className="w-24 h-0.5 bg-[#0A66C2] mx-auto rounded-full mb-8" />
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#0A66C2] text-white px-8 py-3.5 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            Book Your Visit 📅
          </Link>
        </div>
      </section>
    </div>
  );
}