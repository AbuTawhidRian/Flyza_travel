import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  HeartPulse,
  Plane,
  Sparkles,
  ShieldCheck,
  Globe2,
  Briefcase,
  GraduationCap,
  FileCheck2,
} from "lucide-react";
import TiltCard3D from "@/components/ui/TiltCard3D";
import ScrollReveal from "@/components/ui/ScrollReveal";

const ourServices = [
  {
    num: "01",
    title: "Medical Tourism",
    subtitle: "Accredited Global Hospitals",
    description:
      "End-to-end hospital appointments, second opinions, medical visas, and patient concierge across India, Thailand, Singapore, UAE, and 20+ countries.",
    badge: "HEALTHCARE NETWORK",
    code: "SVC · MED",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=85",
    href: "/channel-partner",
    cta: "Explore Healthcare Network",
    icon: HeartPulse,
  },
  {
    num: "02",
    title: "Air Ticketing",
    subtitle: "International & Domestic",
    description:
      "Competitive Economy, Business, and First Class fares on leading global carriers with instant itinerary changes and priority airport support.",
    badge: "GLOBAL AVIATION",
    code: "SVC · AIR",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000&q=85",
    href: "/contact",
    cta: "Book Air Ticket",
    icon: Plane,
  },
  {
    num: "03",
    title: "Umrah",
    subtitle: "Makkah & Madinah",
    description:
      "Year-round bespoke Umrah packages featuring Haram-facing 5-star hotels, high-speed Haramain rail transfers, visa processing, and guided Ziyarah.",
    badge: "SACRED PILGRIMAGE",
    code: "SVC · UMR",
    image: "https://images.pexels.com/photos/32290182/pexels-photo-32290182.jpeg",
    href: "/tours",
    cta: "View Umrah Options",
    icon: Sparkles,
  },
  {
    num: "04",
    title: "Hajj",
    subtitle: "Guided Spiritual Journey",
    description:
      "Comprehensive Hajj facilitation with dedicated spiritual scholars, comfortable Mina & Arafat arrangements, flights, and round-the-clock care.",
    badge: "PILGRIMAGE SERVICES",
    code: "SVC · HJJ",
    image: "https://images.unsplash.com/photo-1592326871020-04f58c1a52f3?w=1000&q=85",
    href: "/contact",
    cta: "Inquire About Hajj",
    icon: ShieldCheck,
  },
  {
    num: "05",
    title: "Tour Packages",
    subtitle: "India, Thailand, China, Malaysia, Singapore & UAE",
    description:
      "Handcrafted family holidays, honeymoon escapes, and group tours with verified luxury resorts, private transfers, and curated local experiences.",
    badge: "CURATED HOLIDAYS",
    code: "SVC · TUR",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1000&q=85",
    href: "/tours",
    cta: "Browse Tour Packages",
    icon: Globe2,
  },
  {
    num: "06",
    title: "Employment Visa",
    subtitle: "Verified International Careers",
    description:
      "Transparent guidance and documentation support for overseas employment visas across the Gulf, Asia, and international job markets.",
    badge: "OVERSEAS EMPLOYMENT",
    code: "SVC · EMP",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1000&q=85",
    href: "/contact",
    cta: "Apply Employment Visa",
    icon: Briefcase,
  },
  {
    num: "07",
    title: "Student Visa / Education Consultancy",
    subtitle: "Global University Admissions",
    description:
      "Expert university selection, offer-letter guidance, SOP preparation, and student visa filing for China, Malaysia, UK, Europe, and beyond.",
    badge: "EDUCATION ADVISORY",
    code: "SVC · EDU",
    image: "https://images.unsplash.com/photo-1627556704353-016baeb12c79?w=1000&q=85",
    href: "/contact",
    cta: "Book Education Session",
    icon: GraduationCap,
  },
  {
    num: "08",
    title: "All Country Visa Processing",
    subtitle: "Tourist, Business & Visit Visas",
    description:
      "Hassle-free visa file preparation, embassy appointment scheduling, and documentation review for India, Thailand, China, Malaysia, Singapore, UAE, Schengen & more.",
    badge: "GLOBAL VISA DESK",
    code: "SVC · VSA",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&q=85",
    href: "/contact",
    cta: "Start Visa Processing",
    icon: FileCheck2,
  },
];

export default function PopularTours() {
  return (
    <section className="py-24 sm:py-28 bg-white border-t border-slate-200/70">
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#9E7D3B] font-bold text-xs uppercase tracking-[0.25em] block mb-3">
                ✦ End-to-End Aviation &amp; Visa Expertise
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif-luxury font-normal text-[#040812] tracking-tight">
                Our Services
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 font-light leading-relaxed">
                From medical tourism and air ticketing to Umrah, Hajj, tour packages, employment &amp; student visas, and all-country visa processing—every journey managed under one roof.
              </p>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#040812] hover:text-[#9E7D3B] transition-colors pb-1.5 border-b-2 border-[#040812] hover:border-[#9E7D3B] self-start md:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* 8 Services Grid with 3D Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ourServices.map((service) => {
            const Icon = service.icon;
            const waText = `Hello Flyza, I would like to inquire about "${service.title}" (${service.subtitle}).`;
            return (
              <TiltCard3D
                key={service.num}
                maxTilt={6}
                glareOpacity={0.14}
                scale={1.02}
                className="bg-[#FAF9F6] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(4,8,18,0.06)] border border-slate-200/80 flex flex-col justify-between group"
              >
                <div className="preserve-3d">
                  {/* Photo with Floating 3D Badge */}
                  <div className="relative h-52 w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040812]/70 via-[#040812]/20 to-transparent" />
                    <div className="absolute top-4 left-4 translate-z-md">
                      <span className="bg-[#040812]/90 backdrop-blur-md text-[#E8C987] text-[9.5px] font-bold tracking-[0.16em] uppercase px-3 py-1.5 rounded-full border border-[#C5A059]/35 shadow-md">
                        {service.badge}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 translate-z-md w-9 h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#040812] shadow-md">
                      <Icon className="w-4 h-4 text-[#9E7D3B]" />
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono font-bold text-[#E8C987] translate-z-sm">
                      <span>{service.code}</span>
                      <span className="bg-[#040812]/80 px-2 py-0.5 rounded-full border border-[#C5A059]/30">
                        #{service.num}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 pb-4">
                    <span className="text-[11px] text-[#9E7D3B] font-bold uppercase tracking-wider block mb-1.5">
                      {service.subtitle}
                    </span>

                    <h3 className="font-serif-luxury font-medium text-xl text-[#040812] leading-snug mb-3 group-hover:text-[#9E7D3B] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs text-slate-600 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Boarding-Pass Stub Actions */}
                <div className="relative px-6 pb-6 pt-4 mt-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-2.5 top-0 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-slate-200/80"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-2.5 top-0 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-slate-200/80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-4 right-4 h-px border-t border-dashed border-[#C5A059]/45"
                  />

                  <div className="space-y-2.5 pt-1">
                    <a
                      href={`https://wa.me/8801334225588?text=${encodeURIComponent(waText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.14em] py-3 rounded-2xl transition-all duration-300 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Inquire on WhatsApp</span>
                    </a>

                    <Link
                      href={service.href}
                      className="w-full flex items-center justify-center gap-2 bg-[#040812] hover:bg-[#C5A059] text-white hover:text-[#040812] text-xs font-bold uppercase tracking-[0.16em] py-3 rounded-2xl transition-all duration-300 shadow-sm"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
