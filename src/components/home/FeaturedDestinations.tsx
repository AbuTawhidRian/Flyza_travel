import Link from "next/link";
import { ArrowUpRight, Plane } from "lucide-react";
import TiltCard3D from "@/components/ui/TiltCard3D";
import ScrollReveal from "@/components/ui/ScrollReveal";

const curatedDestinations = [
  {
    title: "India — Heritage, Care & Himalayas",
    country: "India",
    airport: "DEL",
    flightTime: "2h 45m",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=85",
    tag: "CULTURAL & MEDICAL HUB",
    badge: "Delhi, Agra & Chennai",
    tours: "14 Curated Programs",
    span: "lg:col-span-2 lg:row-span-2 min-h-[420px] lg:min-h-[540px]",
  },
  {
    title: "Thailand — Bangkok & Phuket",
    country: "Thailand",
    airport: "BKK",
    flightTime: "2h 30m",
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=1200&q=85",
    tag: "TROPICAL & WELLNESS",
    badge: "Island & Medical Care",
    tours: "12 Curated Programs",
    span: "lg:col-span-1 min-h-[260px]",
  },
  {
    title: "China — Beijing, Shanghai & Canton",
    country: "China",
    airport: "CAN",
    flightTime: "4h 20m",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200&q=85",
    tag: "BUSINESS & HERITAGE",
    badge: "Trade, Study & Tours",
    tours: "10 Curated Programs",
    span: "lg:col-span-1 min-h-[260px]",
  },
  {
    title: "Malaysia — Kuala Lumpur & Langkawi",
    country: "Malaysia",
    airport: "KUL",
    flightTime: "3h 55m",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&q=85",
    tag: "EDUCATION & ESCAPES",
    badge: "Study, Work & Leisure",
    tours: "15 Curated Programs",
    span: "lg:col-span-2 min-h-[300px]",
  },
  {
    title: "Singapore — Marina Bay & Medical",
    country: "Singapore",
    airport: "SIN",
    flightTime: "4h 15m",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200&q=85",
    tag: "PREMIER ASIAN HUB",
    badge: "Skyline & Healthcare",
    tours: "11 Curated Programs",
    span: "lg:col-span-1 min-h-[300px]",
  },
  {
    title: "UAE — Dubai & Abu Dhabi",
    country: "UAE",
    airport: "DXB",
    flightTime: "5h 10m",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=85",
    tag: "GULF GATEWAY",
    badge: "Visas, Transit & Luxury",
    tours: "18 Curated Programs",
    span: "lg:col-span-1 min-h-[300px]",
  },
];

export default function FeaturedDestinations() {
  return (
    <section className="py-24 sm:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#9E7D3B] font-bold text-xs uppercase tracking-[0.28em] block mb-3">
                ✦ Exclusive Travel Portfolios
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif-luxury font-normal text-[#040812] tracking-tight">
                Featured Destinations
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 font-light leading-relaxed">
                Handpicked havens where dramatic landscapes meet bespoke comfort. Each destination is personally vetted by Flyza travel specialists.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#040812] hover:text-[#9E7D3B] transition-colors pb-1.5 border-b-2 border-[#040812] hover:border-[#9E7D3B] self-start md:self-auto"
            >
              <span>View All Destinations</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Modern 3D Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {curatedDestinations.map((dest, i) => (
            <div key={i} className={dest.span}>
              <TiltCard3D
                maxTilt={6}
                glareOpacity={0.18}
                scale={1.015}
                className="h-full rounded-3xl overflow-hidden bg-slate-900 shadow-[0_14px_40px_rgba(4,8,18,0.12)]"
              >
                <Link href="/destinations" className="group block relative h-full w-full preserve-3d">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.88]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040812]/95 via-[#040812]/35 to-transparent" />

                  {/* Floating 3D Top Pills */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 translate-z-md">
                    <span className="bg-white/95 backdrop-blur-md text-[#040812] text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full shadow-lg">
                      {dest.tag}
                    </span>
                    <span className="glass-obsidian text-[#E8C987] text-[10px] font-mono font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full shadow-lg inline-flex items-center gap-1.5">
                      <Plane className="w-3 h-3 text-[#E8C987]" />
                      <span>CGP ✈ {dest.airport}</span>
                    </span>
                  </div>

                  {/* Floating 3D Bottom Copy */}
                  <div className="absolute bottom-6 left-6 right-6 text-white translate-z-sm">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[#E8C987] text-xs font-bold uppercase tracking-widest">
                        {dest.country} · {dest.badge}
                      </span>
                      <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider">
                        {dest.flightTime} flight
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif-luxury font-medium text-white mb-2 group-hover:text-[#FFF2CC] transition-colors">
                      {dest.title}
                    </h3>
                    <div className="text-xs text-slate-300 font-light flex items-center justify-between pt-3 border-t border-white/20">
                      <span>{dest.tours}</span>
                      <span className="text-[#E8C987] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
