import Image from "next/image";

export default function BlogPage() {
  const posts = [
    {
      title: "New Hypertension Guidelines in South Africa – What Changed in 2026?",
      image: "hypertension.jpg",
      category: "Heart Health",
      date: "March 10, 2026",
      source: "SA Heart",
      url: "https://www.saheart.org/guidelines/",
      excerpt: "The latest SA Heart guidelines emphasize home monitoring and combination therapy.",
    },
    {
      title: "Which Vaccinations Should Adults in South Africa Get in 2026?",
      image: "flu.jpg",
      category: "Immunisation",
      date: "March 5, 2026",
      source: "NICD",
      url: "https://www.nicd.ac.za/vaccines/",
      excerpt: "From flu and pneumonia to shingles and HPV — official guidance.",
    },
    {
      title: "Managing Menopause Symptoms – A South African Perspective",
      image: "menopause.jpg",
      category: "Women's Health",
      date: "February 28, 2026",
      source: "WHO",
      url: "https://www.who.int/news-room/fact-sheets/detail/menopause",
      excerpt: "Hot flashes, mood changes, bone health — practical tips from WHO.",
    },
    {
      title: "2026 South African Childhood Immunisation Schedule",
      image: "child injection.jpg",
      category: "Children's Health",
      date: "February 20, 2026",
      source: "DoH",
      url: "https://www.health.gov.za/epi/",
      excerpt: "Updated EPI schedule, catch-up vaccinations, and common myths debunked.",
    },
    {
      title: "Prostate Health After 40 – Screening and Prevention in South Africa",
      image: "prostate.jpg",
      category: "Men's Health",
      date: "February 15, 2026",
      source: "CANSA",
      url: "https://www.cansa.org.za/prostate-cancer/",
      excerpt: "PSA testing, symptoms to watch, and lifestyle changes that make a difference.",
    },
    {
      title: "Flu Season 2026 – Who Should Get Vaccinated and Why?",
      image: "flusafe.jpg",
      category: "Flu Season",
      date: "February 10, 2026",
      source: "NICD",
      url: "https://www.nicd.ac.za/influenza/",
      excerpt: "High-risk groups, vaccine effectiveness, and tips to protect your family this winter.",
    },
  ];

  return (
    <div className="pt-20" suppressHydrationWarning>
      {/* ===== FEATURED POST ===== */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-blue-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block bg-[#10B981] text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
                Featured • Diabetes Awareness
              </span>
              <h1 className="heading-serif text-3xl md:text-4xl font-bold text-[#1A2A3A] leading-tight mb-4">
                Understanding the Diabetes Epidemic in South Africa – 2026 Update
              </h1>
              <p className="text-gray-600 text-lg mb-4">
                With over 4.2 million South Africans living with diabetes, early screening and lifestyle changes remain the most powerful tools we have.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span>📅 March 15, 2026</span>
                <span>📌 NICD</span>
              </div>
              <a
                href="https://www.nicd.ac.za/diseases-a-z-index/diabetes/"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-3 bg-[#0A66C2] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition shadow-lg"
              >
                Read Full Article →
              </a>
            </div>
            <div className="relative w-full aspect-4/3 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/diabetes.jpg"
                alt="Diabetes in South Africa"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== POST GRID ===== */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h2 className="heading-serif text-3xl md:text-4xl font-bold text-[#1A2A3A] text-center mb-12">
          Latest Health Insights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.title}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-blue-100/30 hover:border-[#0A66C2]/50 hover:shadow-xl transition hover:-translate-y-1"
            >
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={`/images/${post.image}`}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
                />
                <span className="absolute top-4 left-4 bg-[#0A66C2] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span>📅 {post.date}</span>
                  <span>📌 {post.source}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1A2A3A] mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener"
                  className="text-[#0A66C2] font-semibold hover:underline text-sm"
                >
                  Read Full Article →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ===== LOAD MORE + DIVIDER ===== */}
        <div className="text-center mt-8">
          <div className="w-24 h-0.5 bg-[#0A66C2] mx-auto rounded-full mb-8" />
          <button className="inline-flex items-center gap-3 bg-gray-200 text-gray-700 px-8 py-3.5 rounded-2xl font-semibold hover:bg-gray-300 transition shadow-md">
            Load More Articles ↓
          </button>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        <div className="bg-[#0A66C2] rounded-3xl p-8 md:p-12 text-center text-white max-w-2xl mx-auto">
          <h3 className="heading-serif text-2xl md:text-3xl font-bold text-white mb-4">
            Stay Healthy – Join Our Newsletter
          </h3>
          <p className="text-white/80 mb-6">
            Get monthly health tips, seasonal alerts, and exclusive practice updates directly to your inbox.
          </p>
          <form className="space-y-4" suppressHydrationWarning>
            <input
              type="email"
              placeholder="Your email address"
              className="w-full px-4 py-3 rounded-2xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/30"
              required
              suppressHydrationWarning
            />
            <button
              type="submit"
              className="w-full bg-white text-[#0A66C2] py-3 rounded-2xl font-bold hover:bg-gray-100 transition"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}