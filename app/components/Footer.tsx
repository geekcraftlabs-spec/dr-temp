import Link from "next/link";

export default function Footer() {
  const socials = [
    { name: "WhatsApp", img: "whatsapp.png", url: "https://wa.me/27684858415" },
    { name: "Instagram", img: "instagram.png", url: "https://www.instagram.com/anotheronedown__" },
    { name: "TikTok", img: "tiktok.png", url: "https://www.tiktok.com/@geek.craft.labs" },
    { name: "Email", img: "email.png", url: "mailto:info@geekcraftlabs.com" },
    { name: "Phone", img: "phone.png", url: "tel:+27684858415" },
  ];

  // Cross layout positions:
  // Row 1: empty, WhatsApp (index 0), empty
  // Row 2: Instagram (1), TikTok (2), Email (3)
  // Row 3: empty, Phone (4), empty
  const crossIcons = [
    { position: "top", icon: socials[0] },      // WhatsApp
    { position: "left", icon: socials[1] },      // Instagram
    { position: "center", icon: socials[2] },    // TikTok
    { position: "right", icon: socials[3] },     // Email
    { position: "bottom", icon: socials[4] },    // Phone
  ];

  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl text-white mb-4">Dr. T.J Makasi</h3>
            <p className="text-white/50 text-sm max-w-md leading-relaxed">
              Compassionate family medicine with 12+ years of experience in Pretoria. 
              We&apos;re here to provide trusted, patient-centered care for your whole family.
            </p>
            {/* ===== CROSS LAYOUT ===== */}
            <div className="flex justify-center md:justify-start mt-6">
              <div className="grid grid-cols-3 gap-2 w-38">
                {/* Row 1: Empty, Top, Empty */}
                <div className="w-11 h-11"></div>
                <a
                  href={crossIcons[0].icon.url}
                  target="_blank"
                  rel="noopener"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0A66C2] hover:scale-110 transition"
                  aria-label={crossIcons[0].icon.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/${crossIcons[0].icon.img}`}
                    alt={crossIcons[0].icon.name}
                    width={22}
                    height={22}
                    className="w-5.5 h-5.5 object-contain"
                  />
                </a>
                <div className="w-11 h-11"></div>

                {/* Row 2: Left, Center, Right */}
                <a
                  href={crossIcons[1].icon.url}
                  target="_blank"
                  rel="noopener"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0A66C2] hover:scale-110 transition"
                  aria-label={crossIcons[1].icon.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/${crossIcons[1].icon.img}`}
                    alt={crossIcons[1].icon.name}
                    width={22}
                    height={22}
                    className="w-5.5 h-5.5 object-contain"
                  />
                </a>
                <a
                  href={crossIcons[2].icon.url}
                  target="_blank"
                  rel="noopener"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0A66C2] hover:scale-110 transition"
                  aria-label={crossIcons[2].icon.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/${crossIcons[2].icon.img}`}
                    alt={crossIcons[2].icon.name}
                    width={22}
                    height={22}
                    className="w-5.5 h-5.5 object-contain"
                  />
                </a>
                <a
                  href={crossIcons[3].icon.url}
                  target="_blank"
                  rel="noopener"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0A66C2] hover:scale-110 transition"
                  aria-label={crossIcons[3].icon.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/${crossIcons[3].icon.img}`}
                    alt={crossIcons[3].icon.name}
                    width={22}
                    height={22}
                    className="w-5.5 h-5.5 object-contain"
                  />
                </a>

                {/* Row 3: Empty, Bottom, Empty */}
                <div className="w-11 h-11"></div>
                <a
                  href={crossIcons[4].icon.url}
                  target="_blank"
                  rel="noopener"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0A66C2] hover:scale-110 transition"
                  aria-label={crossIcons[4].icon.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/${crossIcons[4].icon.img}`}
                    alt={crossIcons[4].icon.name}
                    width={22}
                    height={22}
                    className="w-5.5 h-5.5 object-contain"
                  />
                </a>
                <div className="w-11 h-11"></div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white/80 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link href="/team" className="hover:text-white transition">Our Team</Link></li>
              <li><Link href="/blog" className="hover:text-white transition">Health Insights</Link></li>
              <li><Link href="/staff" className="hover:text-white transition">Staff Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white/80 font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li><a href="tel:+27684858415" className="hover:text-white transition">+27 68 485 8415</a></li>
              <li><a href="mailto:info@geekcraftlabs.com" className="hover:text-white transition">info@geekcraftlabs.com</a></li>
              <li className="text-white/40">68 Villa St, Sunnyside, Pretoria</li>
              <li className="text-white/40 text-xs mt-2">Mon–Fri: 08:00 – 17:30</li>
              <li className="text-white/40 text-xs">Sat: 08:00 – 13:00</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} Dr. T.J Makasi Practice. Built by <span className="text-white/50">Geekcraft Labs</span></p>
          <p className="mt-1 text-white/20">Compassionate care starts here.</p>
        </div>
      </div>
    </footer>
  );
}